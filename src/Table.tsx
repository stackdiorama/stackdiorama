import { useState } from "react";
import type {
  ChangeEvent,
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";

export type TableVariant = "default" | "striped" | "bordered" | "plain";
export type TableSize = "sm" | "md" | "lg";
export type TableSortDirection = "asc" | "desc";

export interface TableProps {
  columns: string[];
  rows: Array<Array<ReactNode>>;
  caption?: ReactNode;
  /** Icon shown before the caption text. */
  icon?: ReactNode;
  variant?: TableVariant;
  size?: TableSize;
  density?: "comfortable" | "compact";
  /** Empty state content. Ignored when emptyPlaceholder is set. */
  emptyLabel?: ReactNode;
  /** Icon shown above the empty label. */
  emptyIcon?: ReactNode;
  /** Rich empty state rendered in place of the rows. */
  emptyPlaceholder?: ReactNode;
  /** Show a checkbox column for row selection. Defaults to true when onSelect or onSelectionChange is set. */
  selectable?: boolean;
  /** Controlled selected row indexes. */
  selectedRows?: number[];
  defaultSelectedRows?: number[];
  /** Fired for a single row checkbox toggle. Select-all only fires onSelectionChange. */
  onSelect?: (
    row: Array<ReactNode>,
    rowIndex: number,
    selected: boolean,
    event: ChangeEvent<HTMLInputElement>,
  ) => void;
  onSelectionChange?: (selectedRows: number[], rows: Array<Array<ReactNode>>) => void;
  /**
   * Allow sorting by clicking a header. On by default, as in the
   * catalog; pass sortable={false} for a static table.
   * Without onSort the table reorders string and number cells itself
   * (stable, numeric-aware); with onSort the parent owns the row order.
   * Row indexes in callbacks and selection always refer to the original
   * rows order, even while an internal sort is displayed.
   */
  sortable?: boolean;
  /** Controlled sorted column index. */
  sortColumn?: number;
  sortDirection?: TableSortDirection;
  defaultSortColumn?: number;
  defaultSortDirection?: TableSortDirection;
  onSort?: (
    column: string,
    columnIndex: number,
    direction: TableSortDirection,
    event: MouseEvent<HTMLTableCellElement>,
  ) => void;
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  onRowClick?: (
    row: Array<ReactNode>,
    rowIndex: number,
    event: MouseEvent<HTMLTableRowElement> | KeyboardEvent<HTMLTableRowElement>,
  ) => void;
  onCellClick?: (
    cell: ReactNode,
    rowIndex: number,
    columnIndex: number,
    event: MouseEvent<HTMLTableCellElement>,
  ) => void;
  onHeaderClick?: (
    column: string,
    columnIndex: number,
    event: MouseEvent<HTMLTableCellElement>,
  ) => void;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  /** Extra content rendered after the table, inside the scroll wrapper. */
  children?: ReactNode;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

// The "default" variant, "md" size and "comfortable" density reproduce the
// original stylesheet rendering; other values are applied inline so they
// work without extra CSS and never cover a custom background or gradient.
const SIZE_STYLE: Record<TableSize, { fontSize: string; head: string; cell: string }> = {
  sm: { fontSize: "0.78125rem", head: "0.4375rem 0.625rem", cell: "0.5rem 0.625rem" },
  md: { fontSize: "0.84375rem", head: "0.625rem 0.75rem", cell: "0.75rem" },
  lg: { fontSize: "0.9375rem", head: "0.75rem 0.875rem", cell: "1rem 0.875rem" },
};

export function Table({
  columns,
  rows,
  caption,
  icon,
  variant = "default",
  size = "md",
  density = "comfortable",
  emptyLabel = "No rows",
  emptyIcon,
  emptyPlaceholder,
  selectable,
  selectedRows,
  defaultSelectedRows = [],
  onSelect,
  onSelectionChange,
  sortable,
  sortColumn,
  sortDirection,
  defaultSortColumn,
  defaultSortDirection = "asc",
  onSort,
  onClick,
  onRowClick,
  onCellClick,
  onHeaderClick,
  radius,
  className = "",
  style,
  children,
  attributes,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
}: TableProps) {
  const [internalSelected, setInternalSelected] = useState<number[]>(defaultSelectedRows);
  const selected = selectedRows ?? internalSelected;
  const [internalSort, setInternalSort] = useState<{
    column: number | undefined;
    direction: TableSortDirection;
  }>({ column: defaultSortColumn, direction: defaultSortDirection });
  const activeSortColumn = sortColumn ?? internalSort.column;
  const activeSortDirection = sortDirection ?? internalSort.direction;
  const isSortable = sortable ?? true;
  const isSelectable = selectable ?? Boolean(onSelect || onSelectionChange);
  // An explicit style color wins over the color prop everywhere, including
  // the caption, header and empty state that paint their own color.
  const textColor = style?.color ?? color;
  const headerInteractive = isSortable || Boolean(onHeaderClick);
  const columnCount = Math.max(1, columns.length) + (isSelectable ? 1 : 0);
  const sized = size !== "md" || density === "compact";
  const sizeStyle = SIZE_STYLE[size];
  const headPadding = density === "compact" ? "0.4375rem 0.625rem" : sizeStyle.head;
  const cellPadding = density === "compact" ? "0.4375rem 0.625rem" : sizeStyle.cell;
  const border = "1px solid var(--stackdiorama-border, #e4e7ec)";

  const applySelection = (next: number[]) => {
    // Keep indexes unique, in range and ascending so the index list and
    // the row list handed to onSelectionChange always line up.
    const clean = [...new Set(next)]
      .filter((index) => Number.isInteger(index) && index >= 0 && index < rows.length)
      .sort((a, b) => a - b);
    if (selectedRows === undefined) setInternalSelected(clean);
    onSelectionChange?.(clean, clean.map((index) => rows[index]));
  };

  const toggleRow = (row: Array<ReactNode>, index: number, event: ChangeEvent<HTMLInputElement>) => {
    const isSelected = selected.includes(index);
    applySelection(isSelected ? selected.filter((entry) => entry !== index) : [...selected, index]);
    onSelect?.(row, index, !isSelected, event);
  };

  const allSelected = rows.length > 0 && rows.every((_, index) => selected.includes(index));
  const someSelected = rows.some((_, index) => selected.includes(index));

  const handleHeaderClick = (column: string, index: number, event: MouseEvent<HTMLTableCellElement>) => {
    if (isSortable) {
      const direction: TableSortDirection =
        activeSortColumn === index && activeSortDirection === "asc" ? "desc" : "asc";
      // Only the uncontrolled half of the sort state is stored locally;
      // a controlled column or direction stays owned by the parent.
      setInternalSort((current) => ({
        column: sortColumn === undefined ? index : current.column,
        direction: sortDirection === undefined ? direction : current.direction,
      }));
      onSort?.(column, index, direction, event);
    }
    onHeaderClick?.(column, index, event);
  };

  // Internal sorting only when the parent did not take over via onSort.
  // Entries keep their original index for selection and callbacks.
  const displayedRows = rows.map((row, index) => ({ row, index }));
  if (isSortable && !onSort && activeSortColumn !== undefined) {
    const column = activeSortColumn;
    const sign = activeSortDirection === "desc" ? -1 : 1;
    const value = (row: Array<ReactNode>) => {
      const cell = row[column];
      return typeof cell === "string" || typeof cell === "number" ? cell : undefined;
    };
    displayedRows.sort((a, b) => {
      const left = value(a.row);
      const right = value(b.row);
      // Non-text cells and blanks stay last in both directions.
      if (left === undefined || left === "") return right === undefined || right === "" ? a.index - b.index : 1;
      if (right === undefined || right === "") return -1;
      const compared =
        typeof left === "number" && typeof right === "number"
          ? left - right
          : String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: "base" });
      return compared === 0 ? a.index - b.index : compared * sign;
    });
  }

  const cellStyle = (
    cellIndex: number,
    total: number,
    rowBackground?: string,
  ): CSSProperties | undefined => {
    const next: CSSProperties = {};
    if (rowBackground) next.background = safeBackground(rowBackground);
    if (sized) next.padding = cellPadding;
    if (variant === "bordered" && cellIndex < total - 1) next.borderRight = safeStyleValue(border);
    if (variant === "plain") next.borderBottom = 0;
    return Object.keys(next).length ? next : undefined;
  };

  return (
    <div
      {...attributes}
      className={`[overflow-x:auto] [font-family:var(--stackdiorama-font)] stackdiorama-table-wrap stackdiorama-table-wrap--${density} stackdiorama-table-wrap--${variant} stackdiorama-table-wrap--${size} ${onClick ? "cursor-pointer" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        { ...attributes?.style, ...(variant === "bordered" ? { border } : null) },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
      onClick={(event) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }}
    >
      <table
        className={`stackdiorama-table stackdiorama-table--${variant} stackdiorama-table--${size} w-full [border-collapse:collapse] [color:inherit]`}
        style={size !== "md" ? { fontSize: sizeStyle.fontSize } : undefined}
      >
        {caption || icon ? (
          <caption
            className="stackdiorama-table__caption text-left [padding:0.6875rem_0.875rem]"
            style={{ color: optionalColor(textColor ?? "var(--stackdiorama-muted)") }}
          >
            {icon ? (
              <span
                aria-hidden="true"
                className="stackdiorama-table__icon"
                style={{ display: "inline-flex", verticalAlign: "middle", marginRight: caption ? "0.5rem" : 0 }}
              >
                {icon}
              </span>
            ) : null}
            {caption}
          </caption>
        ) : null}
        <thead>
          <tr>
            {isSelectable ? (
              <th
                scope="col"
                style={{
                  width: "2.25rem",
                  ...(sized ? { padding: headPadding } : null),
                  ...(variant === "bordered" && columns.length > 0 ? { borderRight: safeStyleValue(border) } : null),
                  ...(variant === "plain" ? { borderBottom: 0 } : null),
                }}
              >
                <input
                  type="checkbox"
                  aria-label="Select all rows"
                  disabled={rows.length === 0}
                  checked={allSelected}
                  ref={(element) => {
                    if (element) element.indeterminate = someSelected && !allSelected;
                  }}
                  onChange={() => applySelection(allSelected ? [] : rows.map((_, index) => index))}
                />
              </th>
            ) : null}
            {columns.map((column, index) => {
              const isActiveSort = isSortable && activeSortColumn === index;
              return (
                <th
                  key={`${column}-${index}`}
                  scope="col"
                  aria-sort={
                    isSortable
                      ? isActiveSort
                        ? activeSortDirection === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                      : undefined
                  }
                  className={`stackdiorama-table__head-cell${headerInteractive ? " cursor-pointer" : ""}`}
                  style={{
                    ...(sized ? { padding: headPadding } : null),
                    ...(textColor ? { color: optionalColor(textColor) } : null),
                    ...(variant === "bordered" && index < columns.length - 1
                      ? { borderRight: safeStyleValue(border) }
                      : null),
                    ...(variant === "plain" ? { borderBottom: 0 } : null),
                  }}
                  onClick={
                    headerInteractive ? (event) => handleHeaderClick(column, index, event) : undefined
                  }
                >
                  {headerInteractive ? (
                    <button
                      type="button"
                      className="stackdiorama-table__sort"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.25rem",
                        padding: 0,
                        border: 0,
                        background: "transparent",
                        color: "inherit",
                        font: "inherit",
                        textTransform: "inherit",
                        letterSpacing: "inherit",
                        cursor: "pointer",
                      }}
                    >
                      {column}
                      {isSortable ? (
                        <svg
                          aria-hidden="true"
                          width="10"
                          height="10"
                          viewBox="0 0 10 10"
                          style={{
                            flex: "none",
                            opacity: isActiveSort ? 1 : 0.35,
                            transform:
                              isActiveSort && activeSortDirection === "desc" ? "rotate(180deg)" : undefined,
                          }}
                        >
                          <path
                            d="M2 6.5 5 3.5 8 6.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : null}
                    </button>
                  ) : (
                    column
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            displayedRows.map(({ row, index }, displayIndex) => {
              const isSelected = isSelectable && selected.includes(index);
              const total = Math.max(columns.length, row.length);
              const rowBackground = isSelected
                ? `color-mix(in srgb, ${typeof textColor === "string" ? textColor : "var(--stackdiorama-coral, #ff5a5f)"} 10%, transparent)`
                : variant === "striped" && displayIndex % 2 === 1
                  ? "color-mix(in srgb, currentColor 4%, transparent)"
                  : undefined;
              return (
                <tr
                  key={index}
                  className={`stackdiorama-table__row${onRowClick ? " cursor-pointer" : ""}${isSelected ? " is-selected" : ""}`}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? (event) => onRowClick(row, index, event) : undefined}
                  onKeyDown={
                    onRowClick
                      ? (event) => {
                          // Keys from controls inside the row belong to them.
                          if (event.target !== event.currentTarget) return;
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            onRowClick(row, index, event);
                          }
                        }
                      : undefined
                  }
                >
                  {isSelectable ? (
                    <td
                      style={{
                        width: "2.25rem",
                        ...(rowBackground ? { background: safeBackground(rowBackground) } : null),
                        ...(sized ? { padding: cellPadding } : null),
                        ...(variant === "bordered" && total > 0 ? { borderRight: safeStyleValue(border) } : null),
                        ...(variant === "plain" ? { borderBottom: 0 } : null),
                      }}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        aria-label={`Select row ${index + 1}`}
                        checked={isSelected}
                        onChange={(event) => toggleRow(row, index, event)}
                      />
                    </td>
                  ) : null}
                  {Array.from({ length: total }, (_, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={`stackdiorama-table__cell${onCellClick ? " cursor-pointer" : ""}`}
                      style={cellStyle(cellIndex, total, rowBackground)}
                      onClick={
                        onCellClick
                          ? (event) => onCellClick(row[cellIndex] ?? null, index, cellIndex, event)
                          : undefined
                      }
                    >
                      {row[cellIndex] ?? null}
                    </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan={columnCount}
                className="stackdiorama-table__empty text-center"
                style={{
                  color: optionalColor(textColor ?? "var(--stackdiorama-muted)"),
                  ...(sized ? { padding: cellPadding } : null),
                  ...(variant === "plain" ? { borderBottom: 0 } : null),
                }}
              >
                {emptyPlaceholder ??
                  (emptyIcon ? (
                    <span className="flex flex-col items-center [gap:0.5rem] [padding:0.75rem_0]">
                      <span className="inline-flex [&_svg]:w-[1.5rem] [&_svg]:h-[1.5rem]" aria-hidden="true">
                        {emptyIcon}
                      </span>
                      <span>{emptyLabel}</span>
                    </span>
                  ) : (
                    emptyLabel
                  ))}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {children}
    </div>
  );
}

/** Space name for Table. */
export const DataTable = Table;
export type DataTableProps = TableProps;

export default Table;
