import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties, DragEvent, FocusEvent, HTMLAttributes, InputHTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { FileIcon } from "./Icons/FileIcon";
import { ImageIcon } from "./Icons/ImageIcon";
import { MusicIcon } from "./Icons/MusicIcon";
import { PlusIcon } from "./Icons/PlusIcon";
import { TrashIcon } from "./Icons/TrashIcon";
import { VideoIcon } from "./Icons/VideoIcon";
import { ReloadIcon } from "./Icons/ReloadIcon";
import { UploadIcon } from "./Icons/UploadIcon";

import { customStyle, remRadius, optionalColor, safeBackground, safeGradient } from "./customize";

export type UploadStatus = "queued" | "uploading" | "done" | "error";

export interface UploadFileItem {
  id: string;
  file?: File;
  name: string;
  size: number;
  type?: string;
  status: UploadStatus;
  /** Upload progress from 0 to 100. */
  progress: number;
  error?: string;
  previewUrl?: string;
  /** Remote URL returned by onUpload, when it resolves with one. */
  url?: string;
}

export interface RejectedFile {
  name: string;
  reason: string;
  /** Why the file was refused: wrong type, wrong size, or over the count limit. */
  code?: "type" | "size" | "count";
  file?: File;
}

/**
 * Upload handler. Report real progress through onProgress; without a
 * report the item stays at 0% while uploading, never faked.
 * Resolve with a string to store it as the item url.
 */
export type UploadHandler = (
  file: File,
  onProgress: (progress: number) => void,
) => Promise<string | void>;

export interface UploadQueueOptions {
  files?: UploadFileItem[];
  defaultFiles?: UploadFileItem[];
  onFilesChange?: (files: UploadFileItem[]) => void;
  onUpload?: UploadHandler;
  onRetry?: (item: UploadFileItem) => void;
  onRemove?: (item: UploadFileItem) => void;
  onReject?: (rejected: RejectedFile[]) => void;
  /** Same payload as onReject: files refused for type, size, or count. */
  onError?: (rejected: RejectedFile[]) => void;
  /** Accepted files only, with the queue items created for them. */
  onFiles?: (files: File[], items: UploadFileItem[]) => void;
  /** Every file the user picked or dropped, before validation. */
  onSelect?: (files: File[], items: UploadFileItem[]) => void;
  onUploadError?: (item: UploadFileItem, error: unknown) => void;
  onClear?: (items: UploadFileItem[]) => void;
  accept?: string;
  multiple?: boolean;
  /** Minimum size per file, in bytes. */
  minSize?: number;
  /** Maximum size per file, in bytes. */
  maxSize?: number;
  maxFiles?: number;
  disabled?: boolean;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let unit = units[0];
  for (let index = 1; index < units.length && value >= 1024; index += 1) {
    value /= 1024;
    unit = units[index];
  }
  return `${value >= 100 ? Math.round(value) : value.toFixed(1)} ${unit}`;
}

export function matchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true;
  const rules = accept
    .split(",")
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;
  return rules.some((rule) => {
    if (rule === "*" || rule === "*/*") return true;
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith("/*")) return file.type.toLowerCase().startsWith(rule.slice(0, -1));
    return file.type.toLowerCase() === rule;
  });
}

/**
 * Shared queue behind FileUpload and MediaUpload: validation, drag and
 * drop state, progress, retry, and controlled or uncontrolled file lists.
 * Without onUpload, files are only listed and can be removed or retried;
 * no progress is faked.
 */
export function useUploadQueue(options: UploadQueueOptions) {
  const {
    files, defaultFiles = [], onFilesChange, onUpload, onRetry, onRemove,
    onReject, onError, onFiles, onSelect, onUploadError, onClear,
    accept, multiple = true, minSize, maxSize, maxFiles, disabled = false,
  } = options;
  const [items, setItems] = useState<UploadFileItem[]>(files ?? defaultFiles);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const [rejected, setRejected] = useState<RejectedFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);
  const counter = useRef(0);
  const ownedUrls = useRef<Set<string>>(new Set());
  const lastNotified = useRef<UploadFileItem[] | undefined>(undefined);
  const handlers = useRef({ onFilesChange, onUpload, onRetry, onRemove, onReject, onError, onFiles, onSelect, onUploadError, onClear });
  handlers.current = { onFilesChange, onUpload, onRetry, onRemove, onReject, onError, onFiles, onSelect, onUploadError, onClear };

  useEffect(() => {
    if (files !== undefined) {
      lastNotified.current = files;
      setItems(files);
    }
  }, [files]);

  useEffect(() => {
    if (lastNotified.current === undefined) {
      lastNotified.current = items;
      return;
    }
    if (items !== lastNotified.current) {
      lastNotified.current = items;
      handlers.current.onFilesChange?.(items);
    }
  }, [items]);

  useEffect(() => {
    const urls = ownedUrls.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function updateItem(id: string, patch: Partial<UploadFileItem>) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }

  async function runUpload(item: UploadFileItem) {
    const upload = handlers.current.onUpload;
    if (!upload || !item.file) {
      updateItem(item.id, { status: "queued", progress: 0, error: undefined });
      return;
    }
    updateItem(item.id, { status: "uploading", progress: 0, error: undefined });
    const stillQueued = () => itemsRef.current.some((entry) => entry.id === item.id);
    try {
      const url = await upload(item.file, (progress) => {
        if (!stillQueued()) return;
        updateItem(item.id, {
          status: "uploading",
          progress: Math.max(0, Math.min(100, Math.round(progress))),
        });
      });
      if (!stillQueued()) return;
      updateItem(item.id, {
        status: "done",
        progress: 100,
        error: undefined,
        url: typeof url === "string" ? url : item.url,
      });
    } catch (error) {
      if (!stillQueued()) return;
      const message = error instanceof Error ? error.message : "Upload failed. Try again.";
      updateItem(item.id, { status: "error", error: message });
      handlers.current.onUploadError?.({ ...item, status: "error", error: message }, error);
    }
  }

  function addFiles(list: FileList | File[]) {
    if (disabled) return;
    const incoming = Array.from(list);
    const accepted: UploadFileItem[] = [];
    const refused: RejectedFile[] = [];
    const limit =
      maxFiles !== undefined && Number.isFinite(maxFiles)
        ? Math.max(0, Math.floor(maxFiles))
        : Number.POSITIVE_INFINITY;
    const room = multiple
      ? Math.max(0, limit - itemsRef.current.length)
      : 1;
    const sizeFloor =
      minSize !== undefined && Number.isFinite(minSize) && minSize > 0
        ? minSize
        : undefined;
    const sizeCeiling =
      maxSize !== undefined && Number.isFinite(maxSize) && maxSize >= 0
        ? maxSize
        : undefined;
    for (const file of incoming) {
      if (accepted.length >= room) {
        refused.push({
          name: file.name,
          code: "count",
          file,
          reason: multiple ? `Only ${maxFiles} files are allowed.` : "Only one file is allowed.",
        });
      } else if (!matchesAccept(file, accept)) {
        refused.push({ name: file.name, code: "type", file, reason: "This file type is not accepted." });
      } else if (sizeCeiling !== undefined && file.size > sizeCeiling) {
        refused.push({ name: file.name, code: "size", file, reason: `Larger than ${formatFileSize(sizeCeiling)}.` });
      } else if (sizeFloor !== undefined && file.size < sizeFloor) {
        refused.push({ name: file.name, code: "size", file, reason: `Smaller than ${formatFileSize(sizeFloor)}.` });
      } else {
        counter.current += 1;
        let previewUrl: string | undefined;
        if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
          previewUrl = URL.createObjectURL(file);
          ownedUrls.current.add(previewUrl);
        }
        accepted.push({
          id: `upload-${Date.now()}-${counter.current}`,
          file,
          name: file.name,
          size: file.size,
          type: file.type,
          status: "queued",
          progress: 0,
          previewUrl,
        });
      }
    }
    if (incoming.length > 0) handlers.current.onSelect?.(incoming, accepted);
    if (refused.length > 0) {
      setRejected(refused);
      handlers.current.onReject?.(refused);
      handlers.current.onError?.(refused);
    } else {
      setRejected([]);
    }
    if (accepted.length === 0) return;
    handlers.current.onFiles?.(accepted.map((item) => item.file as File), accepted);
    if (!multiple) {
      itemsRef.current.forEach((item) => {
        if (item.previewUrl && ownedUrls.current.has(item.previewUrl)) {
          URL.revokeObjectURL(item.previewUrl);
          ownedUrls.current.delete(item.previewUrl);
        }
      });
      itemsRef.current = accepted;
      setItems(accepted);
    } else {
      itemsRef.current = [...itemsRef.current, ...accepted];
      setItems((current) => [...current, ...accepted]);
    }
    accepted.forEach((item) => void runUpload(item));
  }

  function remove(item: UploadFileItem) {
    if (item.previewUrl && ownedUrls.current.has(item.previewUrl)) {
      URL.revokeObjectURL(item.previewUrl);
      ownedUrls.current.delete(item.previewUrl);
    }
    itemsRef.current = itemsRef.current.filter((entry) => entry.id !== item.id);
    setItems((current) => current.filter((entry) => entry.id !== item.id));
    handlers.current.onRemove?.(item);
  }

  function retry(item: UploadFileItem) {
    const current = itemsRef.current.find((entry) => entry.id === item.id);
    if (current?.status === "uploading") return;
    handlers.current.onRetry?.(item);
    void runUpload(item);
  }

  function clear() {
    const cleared = itemsRef.current;
    cleared.forEach((item) => {
      if (item.previewUrl && ownedUrls.current.has(item.previewUrl)) {
        URL.revokeObjectURL(item.previewUrl);
        ownedUrls.current.delete(item.previewUrl);
      }
    });
    itemsRef.current = [];
    setItems([]);
    setRejected([]);
    handlers.current.onClear?.(cleared);
  }

  const dropHandlers = {
    onDragEnter: (event: DragEvent) => {
      event.preventDefault();
      dragDepth.current += 1;
      if (!disabled) setDragging(true);
    },
    onDragOver: (event: DragEvent) => event.preventDefault(),
    onDragLeave: (event: DragEvent) => {
      event.preventDefault();
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (dragDepth.current === 0) setDragging(false);
    },
    onDrop: (event: DragEvent) => {
      event.preventDefault();
      dragDepth.current = 0;
      setDragging(false);
      if (event.dataTransfer.files.length > 0) addFiles(event.dataTransfer.files);
    },
  };

  return {
    items, rejected, dragging, addFiles, remove, retry, clear,
    clearRejected: () => setRejected([]), dropHandlers,
  };
}

export type FileUploadVariant = "dashed" | "solid" | "outline" | "ghost";
export type FileUploadSize = "sm" | "md" | "lg";

export interface FileUploadProps extends UploadQueueOptions {
  variant?: FileUploadVariant;
  size?: FileUploadSize;
  label?: ReactNode;
  /** Dropzone prompt used when label is not set. */
  placeholder?: string;
  hint?: ReactNode;
  ariaLabel?: string;
  buttonLabel?: ReactNode;
  /** Pass null to hide the browse icon. */
  buttonIcon?: ReactNode;
  secondaryLabel?: ReactNode;
  secondaryIcon?: ReactNode;
  onSecondaryClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  removeLabel?: string;
  /** Pass null to hide the remove icon. */
  removeIcon?: ReactNode;
  retryLabel?: string;
  /** Pass null to hide the retry icon. */
  retryIcon?: ReactNode;
  readyLabel?: string;
  uploadingLabel?: string;
  completeLabel?: string;
  failedLabel?: string;
  /** Pass null to hide the dropzone icon. */
  icon?: ReactNode;
  emptyState?: ReactNode;
  footer?: ReactNode;
  /** Extra content rendered before the footer. */
  children?: ReactNode;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  /** Extra attributes for the hidden file input, such as id, name, or capture. */
  inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "accept" | "multiple" | "disabled" | "onChange">;
  dropzoneClassName?: string;
  dropzoneStyle?: CSSProperties;
  renderItem?: (
    item: UploadFileItem,
    actions: { remove: () => void; retry: () => void },
  ) => ReactNode;
  /** Native input change, with the picked files copied before the input resets. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, files: File[]) => void;
  /** Called after dropped files are queued. */
  onDrop?: (event: DragEvent<HTMLDivElement>) => void;
  onDragEnter?: (event: DragEvent<HTMLDivElement>) => void;
  onDragOver?: (event: DragEvent<HTMLDivElement>) => void;
  onDragLeave?: (event: DragEvent<HTMLDivElement>) => void;
  /** Dropzone click. Call preventDefault to keep the file picker closed. */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  /** Dropzone key down. Call preventDefault to keep the file picker closed. */
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
  onFocus?: (event: FocusEvent<HTMLDivElement>) => void;
  onBlur?: (event: FocusEvent<HTMLDivElement>) => void;
  /** Accent color for the icon, browse button, progress bar, and drag border. */
  color?: string;
  /** Root text color. */
  textColor?: string;
  background?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
}

const sizeClasses: Record<FileUploadSize, { dropzone: string; icon: string; label: string; button: string }> = {
  sm: {
    dropzone: "[padding:1.125rem_0.875rem]",
    icon: "w-[2.75rem] h-[2.75rem] [margin-bottom:0.5rem]",
    label: "text-[0.875rem]",
    button: "h-[2.375rem] [padding:0_0.875rem] text-[0.84375rem]",
  },
  md: {
    dropzone: "[padding:1.875rem_1.25rem]",
    icon: "w-[3.625rem] h-[3.625rem] [margin-bottom:0.75rem]",
    label: "text-[0.96875rem]",
    button: "h-[2.75rem] [padding:0_1.125rem] text-[0.90625rem]",
  },
  lg: {
    dropzone: "[padding:2.625rem_1.5rem]",
    icon: "w-[4.5rem] h-[4.5rem] [margin-bottom:1rem]",
    label: "text-[1.0625rem]",
    button: "h-[3.25rem] [padding:0_1.5rem] text-[1rem]",
  },
};

const variantClasses: Record<FileUploadVariant, string> = {
  dashed: "[border:0.125rem_dashed_var(--stackdiorama-border-2)] [background:color-mix(in_srgb,var(--stackdiorama-surface)_35%,transparent)]",
  solid: "[border:0.0625rem_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]",
  outline: "[border:0.0625rem_solid_var(--stackdiorama-border-2)] bg-transparent",
  ghost: "[border:0.0625rem_solid_transparent] bg-transparent",
};

export function FileUpload({
  variant = "dashed",
  size = "md",
  label,
  placeholder,
  hint,
  ariaLabel,
  buttonLabel = "Choose files",
  buttonIcon,
  secondaryLabel,
  secondaryIcon,
  onSecondaryClick,
  removeLabel = "Remove",
  removeIcon,
  retryLabel = "Retry",
  retryIcon,
  readyLabel = "Ready",
  uploadingLabel = "Uploading",
  completeLabel = "Upload complete",
  failedLabel = "Upload failed.",
  icon,
  emptyState,
  footer,
  children,
  attributes,
  inputProps,
  dropzoneClassName = "",
  dropzoneStyle,
  renderItem,
  onChange,
  onDrop,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onClick,
  onKeyDown: onKeyDownProp,
  onFocus,
  onBlur,
  color,
  textColor,
  background,
  radius,
  className = "",
  style,
  accept,
  multiple = true,
  disabled = false,
  gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135,
  ...queueOptions
}: FileUploadProps) {
  const queue = useUploadQueue({ ...queueOptions, accept, multiple, disabled });
  const inputRef = useRef<HTMLInputElement>(null);
  const generatedId = useId();
  const inputId = inputProps?.id ?? generatedId;
  const hintId = useId();
  const resolvedLabel = label ?? placeholder ?? "Drop files here";
  const angle = Number.isFinite(gradientAngle) ? gradientAngle : 135;
  const gradientBackground = gradient
    ? safeGradient(`linear-gradient(${angle}deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}${gradientVia ? `, ${gradientVia} 55%` : ""}, ${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`)
    : undefined;
  // gradient={false} also strips a gradient passed through `background`.
  const solidBackground =
    gradient === false &&
    typeof background === "string" &&
    background.includes("linear-gradient")
      ? undefined
      : background;
  const sizes = sizeClasses[size];

  function openPicker() {
    if (!disabled) inputRef.current?.click();
  }

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    onClick?.(event);
    if (!event.defaultPrevented) openPicker();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDownProp?.(event);
    if (event.defaultPrevented) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPicker();
    }
  }

  return (
    <div
      {...attributes}
      data-variant={variant}
      data-size={size}
      className={`stackdiorama-file-upload stackdiorama-file-upload--${variant} [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle(
        gradient === false && solidBackground === undefined
          ? {
              ...attributes?.style,
              background:
                safeBackground(typeof attributes?.style?.background === "string" &&
                attributes.style.background.includes("linear-gradient")
                  ? undefined
                  : attributes?.style?.background),
              backgroundImage:
                safeBackground(typeof attributes?.style?.backgroundImage === "string" &&
                attributes.style.backgroundImage.includes("linear-gradient")
                  ? undefined
                  : attributes?.style?.backgroundImage),
            }
          : attributes?.style,
        { color: optionalColor(textColor), background: safeBackground(gradientBackground ?? solidBackground), radius },
        style,
      )}
    >
      <div
        className={`stackdiorama-file-upload__dropzone text-center ${sizes.dropzone} ${variantClasses[variant]} rounded-[0.75rem] [color:inherit] cursor-pointer [transition:all_.2s_ease] [outline:none] hover:[border-color:color-mix(in_srgb,var(--stackdiorama-coral)_65%,transparent)] hover:[background:color-mix(in_srgb,var(--stackdiorama-coral)_6%,transparent)] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-orange)] focus-visible:[outline-offset:0.125rem]${queue.dragging ? " is-dragging [border-color:color-mix(in_srgb,var(--stackdiorama-coral)_65%,transparent)] [background:color-mix(in_srgb,var(--stackdiorama-coral)_6%,transparent)]" : ""}${disabled ? " is-disabled opacity-55 [cursor:not-allowed]" : ""} ${dropzoneClassName}`.trim()}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={ariaLabel ?? (typeof resolvedLabel === "string" ? resolvedLabel : "Drop files here")}
        aria-describedby={hint ? hintId : undefined}
        aria-disabled={disabled || undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
        onDragEnter={(event) => { queue.dropHandlers.onDragEnter(event); onDragEnter?.(event); }}
        onDragOver={(event) => { queue.dropHandlers.onDragOver(event); onDragOver?.(event); }}
        onDragLeave={(event) => { queue.dropHandlers.onDragLeave(event); onDragLeave?.(event); }}
        onDrop={(event) => { queue.dropHandlers.onDrop(event); onDrop?.(event); }}
        style={{
          borderRadius: remRadius(radius),
          borderColor: optionalColor(queue.dragging ? color : undefined),
          background: safeBackground(queue.dragging || gradient ? undefined : solidBackground),
          ...dropzoneStyle,
        }}
      >
        {icon === null ? null : (
          <span className={`stackdiorama-file-upload__icon ${sizes.icon} rounded-[0.75rem] inline-flex items-center justify-center [color:var(--stackdiorama-coral-text)] [background:color-mix(in_srgb,var(--stackdiorama-coral)_10%,transparent)] [border:0.0625rem_solid_color-mix(in_srgb,var(--stackdiorama-coral)_30%,transparent)]`} aria-hidden="true" style={{ color: optionalColor(color), borderRadius: remRadius(radius) }}>
            {icon ?? <UploadIcon size={size === "sm" ? 20 : size === "lg" ? 28 : 24} />}
          </span>
        )}
        {resolvedLabel ? (
          <span className={`stackdiorama-file-upload__label block ${sizes.label} font-bold`}>{resolvedLabel}</span>
        ) : null}
        {hint ? (
          <span className="stackdiorama-file-upload__hint block text-[0.8125rem] [color:var(--stackdiorama-muted)] [margin:0.375rem_0_1rem]" id={hintId}>{hint}</span>
        ) : null}
        <span className={`flex flex-wrap items-center justify-center gap-[0.625rem]${hint ? "" : " [margin-top:1rem]"}`}>
          <span
            className={`stackdiorama-file-upload__browse inline-flex items-center justify-center gap-[0.5rem] ${sizes.button} rounded-[0.5625rem] [border:0.0625rem_solid_transparent] [background:var(--stackdiorama-coral)] text-white font-bold`}
            style={{ background: safeBackground(gradientBackground ?? color), borderRadius: remRadius(radius) }}
          >
            {buttonIcon === null ? null : buttonIcon ?? <PlusIcon size={16} />} {buttonLabel}
          </span>
          {secondaryLabel && onSecondaryClick ? (
            <button
              type="button"
              className={`stackdiorama-file-upload__secondary inline-flex items-center justify-center gap-[0.5rem] ${sizes.button} rounded-[0.5625rem] [border:0.0625rem_solid_var(--stackdiorama-border-2)] bg-transparent [color:inherit] [font:inherit] font-bold cursor-pointer hover:[border-color:var(--stackdiorama-coral)] hover:[color:var(--stackdiorama-coral-text)] disabled:opacity-55 disabled:[cursor:not-allowed]`}
              style={{ borderRadius: remRadius(radius) }}
              disabled={disabled}
              onClick={(event) => { event.stopPropagation(); onSecondaryClick?.(event); }}
            >
              {secondaryIcon} {secondaryLabel}
            </button>
          ) : null}
        </span>
      </div>
      <input
        {...inputProps}
        ref={inputRef}
        id={inputId}
        className={`stackdiorama-file-upload__input hidden ${inputProps?.className ?? ""}`.trim()}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        hidden
        onChange={(event) => {
          const picked = event.target.files ? Array.from(event.target.files) : [];
          if (picked.length > 0) queue.addFiles(picked);
          onChange?.(event, picked);
          event.target.value = "";
        }}
      />
      {queue.rejected.length > 0 ? (
        <ul className="stackdiorama-file-upload__errors list-none [margin:var(--stackdiorama-space-3)_0_0] p-0 grid [gap:var(--stackdiorama-space-1)] text-[0.8125rem] [color:var(--stackdiorama-danger)]" role="alert">
          {queue.rejected.map((entry, index) => (
            <li key={`${entry.name}-${index}`}>{entry.name}: {entry.reason}</li>
          ))}
        </ul>
      ) : null}
      {queue.items.length === 0 && emptyState ? (
        <div className="stackdiorama-file-upload__empty [margin-top:var(--stackdiorama-space-3)]">{emptyState}</div>
      ) : null}
      {queue.items.length > 0 ? (
        <ul className="list-none m-0 p-0">
          {queue.items.map((item) => (
            <li
              key={item.id}
              onClick={(event) => event.stopPropagation()}
              className={`flex items-center gap-[0.75rem] [padding:0.6875rem_0.875rem] [margin-top:0.625rem] [border:0.0625rem_solid_var(--stackdiorama-border)] rounded-[0.625rem] [background:var(--stackdiorama-surface)] is-${item.status}`}
              style={{ borderRadius: remRadius(radius) }}
            >
              {renderItem ? (
                renderItem(item, {
                  remove: () => queue.remove(item),
                  retry: () => queue.retry(item),
                })
              ) : (
                <>
                  {item.previewUrl && item.type?.startsWith("image/") ? (
                    <img className="stackdiorama-file-upload__thumb w-[2.75rem] h-[2.75rem] rounded-[0.5rem] object-cover flex-none" src={item.previewUrl} alt="" style={{ borderRadius: remRadius(radius) }} />
                  ) : (
                    <span className="stackdiorama-file-upload__thumb stackdiorama-file-upload__thumb--file w-[2.75rem] h-[2.75rem] rounded-[0.5rem] flex-none inline-flex items-center justify-center [background:var(--stackdiorama-surface-2)] [color:var(--stackdiorama-orange)]" aria-hidden="true" style={{ color: optionalColor(color), borderRadius: remRadius(radius) }}>
                      {item.type?.startsWith("image/") ? <ImageIcon size={20} /> : item.type?.startsWith("video/") ? <VideoIcon size={20} /> : item.type?.startsWith("audio/") ? <MusicIcon size={20} /> : <FileIcon size={20} />}
                    </span>
                  )}
                  <span className="flex-1 min-w-[0]">
                    <span className="stackdiorama-file-upload__name block text-[0.84375rem] font-bold [word-break:break-all]" title={item.name}>{item.name}</span>
                    <span className="stackdiorama-file-upload__detail text-[0.75rem] [color:var(--stackdiorama-muted)]">
                      {formatFileSize(item.size)}
                      {" \u00b7 "}
                      {item.status === "queued" ? readyLabel : null}
                      {item.status === "uploading" ? `${uploadingLabel} ${item.progress}%` : null}
                      {item.status === "done" ? <span className="[color:var(--stackdiorama-teal)]">{completeLabel}</span> : null}
                      {item.status === "error" ? (item.error ?? failedLabel) : null}
                    </span>
                    {item.status !== "error" ? (
                      <span
                        className="stackdiorama-file-upload__progress block h-[0.4375rem] [margin-top:0.4375rem] rounded-[6.1875rem] [background:var(--stackdiorama-surface-2)] overflow-hidden"
                        role="progressbar"
                        aria-label={`${uploadingLabel} ${item.name}`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={item.progress}
                      >
                        <span
                          className="stackdiorama-file-upload__progress-bar block h-full rounded-[6.1875rem] [background:var(--stackdiorama-coral)] [transition:width_.3s_ease]"
                          style={{ width: `${item.progress}%`, background: safeBackground(gradientBackground ?? color) }}
                        />
                      </span>
                    ) : null}
                  </span>
                  {item.status === "error" ? (
                    <button
                      type="button"
                      className="stackdiorama-file-upload__retry inline-flex items-center gap-[0.375rem] [padding:0.4375rem_0.75rem] rounded-[0.5625rem] [border:0.0625rem_solid_var(--stackdiorama-border)] [background:transparent] [color:inherit] [font:inherit] text-[0.8125rem] font-semibold cursor-pointer flex-none disabled:opacity-55 disabled:[cursor:not-allowed]"
                      style={{ borderRadius: remRadius(radius) }}
                      onClick={() => queue.retry(item)}
                      aria-label={`${retryLabel} ${item.name}`}
                      disabled={disabled}
                    >
                      {retryIcon === null ? null : retryIcon ?? <ReloadIcon size={16} />} {retryLabel}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="stackdiorama-file-upload__remove inline-flex items-center justify-center w-[2.75rem] h-[2.75rem] rounded-[0.5625rem] [border:0.0625rem_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [color:inherit] cursor-pointer flex-none disabled:opacity-55 disabled:[cursor:not-allowed]"
                    style={{ borderRadius: remRadius(radius) }}
                    onClick={() => queue.remove(item)}
                    aria-label={`${removeLabel} ${item.name}`}
                    disabled={disabled}
                  >
                    {removeIcon === null ? null : removeIcon ?? <TrashIcon size={16} />}
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      ) : null}
      {children}
      {footer ? <div className="stackdiorama-file-upload__footer [margin-top:var(--stackdiorama-space-3)]">{footer}</div> : null}
    </div>
  );
}

export default FileUpload;
