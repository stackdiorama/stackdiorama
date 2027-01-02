import { useMemo, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { ChevronRightIcon } from "./Icons/ChevronRightIcon";
import { FileIcon } from "./Icons/FileIcon";
import { FolderIcon } from "./Icons/FolderIcon";
import { customStyle, optionalColor, safeBackground } from "./customize";

export interface TreeNode {
  /** Stable id; when omitted, a path id is derived from the position. */
  id?: string;
  label: ReactNode;
  children?: TreeNode[];
  icon?: ReactNode;
  disabled?: boolean;
}

export interface TreeViewProps {
  nodes: TreeNode[];
  /** Selected node id (controlled). */
  selectedId?: string | null;
  /** Initially selected node id (uncontrolled). */
  defaultSelectedId?: string | null;
  /** Expanded folder ids (controlled). */
  expandedIds?: string[];
  /** Initially expanded folder ids (uncontrolled). */
  defaultExpandedIds?: string[];
  /** Fires when a node is selected by click, Enter, or Space. */
  onSelect?: (node: TreeNode) => void;
  /** Fires only when a folder expands, with the resulting expanded ids. */
  onExpand?: (node: TreeNode, expandedIds: string[]) => void;
  /** Fires when a folder expands or collapses. */
  onToggle?: (node: TreeNode, expanded: boolean, expandedIds: string[]) => void;
  /**
   * Fires once per interaction when the selection, the expanded ids, or
   * both change, with the resulting state and the node that caused it.
   * Re-selecting the current leaf fires onSelect only.
   */
  onChange?: (selectedId: string | null, expandedIds: string[], node: TreeNode) => void;
  /** Fires when the expanded ids change, with the resulting expanded ids. */
  onExpandedChange?: (expandedIds: string[]) => void;
  /** Show folder and file icons. Enabled by default. */
  showIcons?: boolean;
  /**
   * Default icon for nodes without their own `icon`, replacing the folder
   * and file icons. Hidden when `showIcons` is false.
   */
  icon?: ReactNode;
  /** "plain" is borderless, "outline" adds a border, "card" adds border and surface. */
  variant?: "plain" | "outline" | "card";
  size?: "sm" | "md" | "lg";
  ariaLabel?: string;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

interface FlatNode {
  node: TreeNode;
  /** node.id, or the derived path id when the node has none. */
  id: string;
  depth: number;
  parentId: string | null;
}

function nodeId(node: TreeNode, path: string): string {
  return node.id ?? path;
}

const sizeMetrics = {
  sm: { fontSize: "12px", paddingY: 4, paddingX: 6, indent: 16, chevron: 16, gap: 4 },
  md: { fontSize: "var(--stackdiorama-font-size-sm)", paddingY: 6, paddingX: 8, indent: 20, chevron: 18, gap: 6 },
  lg: { fontSize: "var(--stackdiorama-font-size-md)", paddingY: 8, paddingX: 10, indent: 24, chevron: 20, gap: 8 },
};

function flatten(
  nodes: TreeNode[],
  expanded: Set<string>,
  depth = 0,
  parentId: string | null = null,
  parentPath = "",
): FlatNode[] {
  const out: FlatNode[] = [];
  nodes.forEach((node, index) => {
    const path = parentPath ? `${parentPath}.${index}` : String(index);
    const id = nodeId(node, path);
    out.push({ node, id, depth, parentId });
    if (node.children?.length && expanded.has(id)) {
      out.push(...flatten(node.children, expanded, depth + 1, id, path));
    }
  });
  return out;
}

export function TreeView(props: TreeViewProps) {
  const {
    nodes, selectedId, defaultSelectedId = null, expandedIds, defaultExpandedIds = [],
    onSelect, onExpand, onToggle, onChange, onExpandedChange,
    showIcons = true, icon, variant = "plain", size = "md", ariaLabel,
    color, background, gradient, gradientFrom, gradientTo, radius,
    children, className = "", style, attributes,
  } = props;
  const [innerSelected, setInnerSelected] = useState<string | null>(defaultSelectedId);
  const [innerExpanded, setInnerExpanded] = useState<string[]>(defaultExpandedIds);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const itemRefs = useRef(new Map<string, HTMLDivElement>());
  const metrics = sizeMetrics[size];
  const { className: attributesClassName, style: attributesStyle, ...restAttributes } = attributes ?? {};

  const selected = selectedId !== undefined ? selectedId : innerSelected;
  const expanded = useMemo(
    () => new Set(expandedIds !== undefined ? expandedIds : innerExpanded),
    [expandedIds, innerExpanded],
  );
  const visible = useMemo(() => flatten(nodes, expanded), [nodes, expanded]);
  const tabbableId = focusedId && visible.some((item) => item.id === focusedId)
    ? focusedId
    : (selected && visible.some((item) => item.id === selected) ? selected : visible[0]?.id);

  // One interaction can select and toggle at once; commit both together so
  // onChange reports the final state a single time.
  const activate = (node: TreeNode, id: string, selectNode: boolean, toggleNode: boolean) => {
    if (node.disabled) return;
    const hasChildren = Boolean(node.children?.length);
    const nextSelected = selectNode ? id : selected;
    let nextExpanded = expanded;
    let nowExpanded = expanded.has(id);
    if (toggleNode && hasChildren) {
      nextExpanded = new Set(expanded);
      nowExpanded = !nowExpanded;
      if (nowExpanded) nextExpanded.add(id);
      else nextExpanded.delete(id);
    }
    const expandedChanged = nextExpanded !== expanded;
    const nextExpandedIds = [...nextExpanded];
    if (selectNode && selectedId === undefined) setInnerSelected(nextSelected);
    if (expandedChanged && expandedIds === undefined) setInnerExpanded(nextExpandedIds);
    if (selectNode) onSelect?.(node);
    if (expandedChanged) {
      onToggle?.(node, nowExpanded, nextExpandedIds);
      if (nowExpanded) onExpand?.(node, nextExpandedIds);
      onExpandedChange?.(nextExpandedIds);
    }
    if (nextSelected !== selected || expandedChanged) {
      onChange?.(nextSelected, nextExpandedIds, node);
    }
  };

  const focusItem = (id: string | undefined) => {
    if (!id) return;
    setFocusedId(id);
    itemRefs.current.get(id)?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>, item: FlatNode, index: number) => {
    const { node, id } = item;
    const hasChildren = Boolean(node.children?.length);
    const isOpen = expanded.has(id);
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusItem(visible[index + 1]?.id);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusItem(visible[index - 1]?.id);
        break;
      case "ArrowRight":
        event.preventDefault();
        if (hasChildren && !isOpen) activate(node, id, false, true);
        else if (hasChildren) focusItem(visible[index + 1]?.id);
        break;
      case "ArrowLeft":
        event.preventDefault();
        if (hasChildren && isOpen) activate(node, id, false, true);
        else if (item.parentId) focusItem(item.parentId);
        break;
      case "Home":
        event.preventDefault();
        focusItem(visible[0]?.id);
        break;
      case "End":
        event.preventDefault();
        focusItem(visible[visible.length - 1]?.id);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        activate(node, id, true, hasChildren);
        break;
      default:
        break;
    }
  };

  const variantStyle: CSSProperties = variant === "plain"
    ? {}
    : {
        border: "1px solid var(--stackdiorama-border)",
        borderRadius: 8,
        padding: 6,
        ...(variant === "card" ? { background: "var(--stackdiorama-surface)" } : null),
      };

  return (
    <div
      {...restAttributes}
      role="tree"
      aria-label={ariaLabel ?? restAttributes["aria-label"] ?? "Tree"}
      className={`stackdiorama-tree-view stackdiorama-tree-view--${variant} stackdiorama-tree-view--${size} [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${className} ${attributesClassName ?? ""}`.trim()}
      style={customStyle(
        { ...variantStyle, background: safeBackground(background ?? variantStyle.background), color: optionalColor(color), ...attributesStyle },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      {visible.map((item, index) => {
        const { node, depth, id } = item;
        const hasChildren = Boolean(node.children?.length);
        const isOpen = expanded.has(id);
        const isSelected = id === selected;
        return (
          <div
            key={id}
            ref={(element) => {
              if (element) itemRefs.current.set(id, element);
              else itemRefs.current.delete(id);
            }}
            role="treeitem"
            aria-level={depth + 1}
            aria-selected={isSelected}
            aria-expanded={hasChildren ? isOpen : undefined}
            aria-disabled={node.disabled || undefined}
            tabIndex={id === tabbableId ? 0 : -1}
            className={`stackdiorama-tree-view__item flex items-center rounded-[8px] outline-none focus-visible:[box-shadow:0_0_0_2px_var(--stackdiorama-coral)] ${node.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
            style={{
              gap: metrics.gap,
              fontSize: metrics.fontSize,
              paddingTop: metrics.paddingY,
              paddingBottom: metrics.paddingY,
              paddingRight: metrics.paddingX,
              paddingLeft: metrics.paddingX + depth * metrics.indent,
              background: safeBackground(isSelected ? "var(--stackdiorama-surface-2, var(--stackdiorama-surface2))" : "transparent"),
              color: optionalColor(isSelected ? (color ?? "var(--stackdiorama-coral-text, var(--stackdiorama-coral))") : undefined),
              fontWeight: isSelected ? 600 : undefined,
            }}
            onClick={() => {
              if (node.disabled) return;
              setFocusedId(id);
              activate(node, id, true, hasChildren);
            }}
            onFocus={() => setFocusedId(id)}
            onKeyDown={(event) => onKeyDown(event, item, index)}
          >
            <span
              aria-hidden="true"
              className="inline-flex flex-none items-center justify-center [color:var(--stackdiorama-muted)]"
              style={{
                width: metrics.chevron,
                height: metrics.chevron,
                transform: hasChildren && isOpen ? "rotate(90deg)" : undefined,
                transition: "transform .15s ease",
                visibility: hasChildren ? "visible" : "hidden",
              }}
            >
              <ChevronRightIcon />
            </span>
            {showIcons ? (
              <span aria-hidden="true" className="inline-flex flex-none [color:var(--stackdiorama-muted)]">
                {node.icon ?? icon ?? (hasChildren ? <FolderIcon /> : <FileIcon />)}
              </span>
            ) : null}
            <span className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">{node.label}</span>
          </div>
        );
      })}
      {children}
    </div>
  );
}

export default TreeView;
