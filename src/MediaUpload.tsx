import { useId, useRef } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { CheckIcon } from "./Icons/CheckIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { FileIcon } from "./Icons/FileIcon";
import { ImageIcon } from "./Icons/ImageIcon";
import { MusicIcon } from "./Icons/MusicIcon";
import { TrashIcon } from "./Icons/TrashIcon";
import { VideoIcon } from "./Icons/VideoIcon";
import { PlusIcon } from "./Icons/PlusIcon";
import { ReloadIcon } from "./Icons/ReloadIcon";
import { UploadIcon } from "./Icons/UploadIcon";
import { formatFileSize, useUploadQueue } from "./FileUpload";
import type { UploadFileItem, UploadQueueOptions } from "./FileUpload";

import { customStyle, remRadius, optionalColor, safeBackground } from "./customize";

export type { UploadFileItem, UploadStatus, UploadHandler, RejectedFile } from "./FileUpload";

export interface MediaUploadProps extends UploadQueueOptions {
  label?: string;
  hint?: string;
  buttonLabel?: string;
  buttonIcon?: ReactNode;
  secondaryLabel?: string;
  secondaryIcon?: ReactNode;
  onSecondaryClick?: () => void;
  addLabel?: string;
  removeLabel?: string;
  retryLabel?: string;
  icon?: ReactNode;
  emptyState?: ReactNode;
  footer?: ReactNode;
  /** Extra content rendered before the footer. */
  children?: ReactNode;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  /** Space list rows by default; grid keeps preview tiles. */
  layout?: "list" | "grid";
  /** Grid columns for the preview tiles. */
  columns?: number;
  /** CSS aspect-ratio for preview tiles, for example "1 / 1" or "16 / 9". */
  aspectRatio?: string;
  showFileName?: boolean;
  renderItem?: (
    item: UploadFileItem,
    actions: { remove: () => void; retry: () => void },
  ) => ReactNode;
  color?: string;
  background?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

function clampProgress(progress: number): number {
  return Number.isFinite(progress) ? Math.min(100, Math.max(0, progress)) : 0;
}

function isVideo(item: UploadFileItem): boolean {
  return item.type?.startsWith("video/") ?? /\.(mp4|webm|mov|m4v)$/i.test(item.name);
}

function isImage(item: UploadFileItem): boolean {
  return item.type?.startsWith("image/") ?? /\.(png|jpe?g|gif|webp|avif|svg)$/i.test(item.name);
}

export function MediaUpload({
  label = "Drop audio, cover art, or video here",
  hint = "OGG / WAV / MP3 up to 200MB \u00b7 JPG/PNG/WebP thumbnail at least 1400x1400 \u00b7 MP4 for visualizers",
  buttonLabel = "Choose files",
  buttonIcon,
  secondaryLabel,
  secondaryIcon,
  onSecondaryClick,
  addLabel = "Add media",
  removeLabel = "Remove",
  retryLabel = "Retry",
  icon,
  emptyState,
  footer,
  children,
  attributes,
  layout = "list",
  columns = 4,
  aspectRatio = "1 / 1",
  showFileName = true,
  renderItem,
  color,
  background,
  radius,
  className = "",
  style,
  accept = "audio/*,image/*,video/*",
  multiple = true,
  disabled = false,
  gradient, gradientFrom, gradientTo, ...queueOptions
}: MediaUploadProps) {
  const queue = useUploadQueue({ ...queueOptions, accept, multiple, disabled });
  const inputRef = useRef<HTMLInputElement>(null);
  const hintId = useId();

  function openPicker() {
    if (!disabled) inputRef.current?.click();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPicker();
    }
  }

  return (
    <div
      {...attributes}
      className={`[font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle({ ...style, ...attributes?.style }, { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}
    >
      <div
        className={`text-center [padding:1.875rem_1.25rem] [border:0.125rem_dashed_var(--stackdiorama-border-2)] rounded-[0.75rem] [background:color-mix(in_srgb,var(--stackdiorama-surface)_35%,transparent)] cursor-pointer [transition:all_.2s_ease] [outline:none] hover:[border-color:color-mix(in_srgb,var(--stackdiorama-coral)_65%,transparent)] hover:[background:color-mix(in_srgb,var(--stackdiorama-coral)_6%,transparent)] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-orange)] focus-visible:[outline-offset:0.125rem]${queue.dragging ? " [border-color:color-mix(in_srgb,var(--stackdiorama-coral)_65%,transparent)] [background:color-mix(in_srgb,var(--stackdiorama-coral)_6%,transparent)]" : ""}${disabled ? " opacity-50 cursor-not-allowed" : ""}`}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-describedby={hint ? hintId : undefined}
        aria-disabled={disabled || undefined}
        onClick={openPicker}
        onKeyDown={onKeyDown}
        style={{ borderRadius: remRadius(radius), borderColor: optionalColor(queue.dragging ? color : undefined) }}
        {...queue.dropHandlers}
      >
        <span className="w-[3.625rem] h-[3.625rem] rounded-[0.75rem] inline-flex items-center justify-center [margin-bottom:0.75rem] [color:var(--stackdiorama-coral-text)] [background:color-mix(in_srgb,var(--stackdiorama-coral)_10%,transparent)] [border:0.0625rem_solid_color-mix(in_srgb,var(--stackdiorama-coral)_30%,transparent)]" aria-hidden="true" style={{ color: optionalColor(color), borderRadius: remRadius(radius) }}>
          {icon ?? <UploadIcon size={24} />}
        </span>
        <span className="block text-[0.96875rem] font-bold">{label}</span>
        {hint ? (
          <span className="block [color:var(--stackdiorama-muted)] text-[0.8125rem] [margin:0.375rem_0_1rem]" id={hintId}>{hint}</span>
        ) : null}
        <span className="flex flex-wrap items-center justify-center gap-[0.625rem]">
          <span className="inline-flex items-center justify-center gap-[0.5rem] h-[2.75rem] [padding:0_1.125rem] rounded-[0.5625rem] [border:0.0625rem_solid_transparent] [background:var(--stackdiorama-coral)] text-white font-bold text-[0.90625rem]" style={{ background: safeBackground(color), borderRadius: remRadius(radius) }}>
            {buttonIcon ?? <PlusIcon size={16} />} {buttonLabel}
          </span>
          {secondaryLabel && onSecondaryClick ? (
            <button type="button" disabled={disabled} className="inline-flex items-center justify-center gap-[0.5rem] h-[2.75rem] [padding:0_1.125rem] rounded-[0.5625rem] [border:0.0625rem_solid_var(--stackdiorama-border-2)] bg-transparent [color:var(--stackdiorama-text)] font-bold text-[0.90625rem] [font-family:inherit] cursor-pointer disabled:cursor-not-allowed hover:[border-color:var(--stackdiorama-coral)] hover:[color:var(--stackdiorama-coral-text)]" style={{ borderRadius: remRadius(radius) }} onClick={(event) => { event.stopPropagation(); onSecondaryClick?.(); }}>
              {secondaryIcon} {secondaryLabel}
            </button>
          ) : null}
        </span>
      </div>
      <input
        ref={inputRef}
        className="hidden"
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        hidden
        onChange={(event) => {
          if (event.target.files) queue.addFiles(event.target.files);
          event.target.value = "";
        }}
      />
      {queue.rejected.length > 0 ? (
        <ul className="list-none m-0 mt-[var(--stackdiorama-space-2)] p-0 grid gap-[0.25rem] [color:var(--stackdiorama-danger,#d92d20)] text-[0.8125rem]" role="alert">
          {queue.rejected.map((entry, index) => (
            <li key={`${entry.name}-${index}`}>{entry.name}: {entry.reason}</li>
          ))}
        </ul>
      ) : null}
      {queue.items.length === 0 && emptyState ? (
        <div className="mt-[var(--stackdiorama-space-3)] [color:var(--stackdiorama-muted)] text-center">{emptyState}</div>
      ) : null}
      {queue.items.length > 0 && layout === "list" ? (
        <ul className="list-none m-0 p-0">
          {queue.items.map((item) => {
            const source = item.previewUrl ?? item.url;
            return (
              <li key={item.id} className="flex items-center gap-[0.75rem] [padding:0.6875rem_0.875rem] [margin-top:0.625rem] [border:0.0625rem_solid_var(--stackdiorama-border)] rounded-[0.625rem] [background:var(--stackdiorama-surface)]" style={{ borderRadius: remRadius(radius) }}>
                {renderItem ? renderItem(item, { remove: () => queue.remove(item), retry: () => queue.retry(item) }) : (<>
                  {source && isImage(item) ? <img className="w-[2.75rem] h-[2.75rem] rounded-[0.5rem] object-cover flex-none" src={source} alt={`Preview ${item.name}`} /> : (
                    <span className="w-[2.75rem] h-[2.75rem] rounded-[0.5rem] flex-none inline-flex items-center justify-center [background:var(--stackdiorama-surface-2)] [color:var(--stackdiorama-orange)]" aria-hidden="true">
                      {isImage(item) ? <ImageIcon size={20} /> : isVideo(item) ? <VideoIcon size={20} /> : item.type?.startsWith("audio/") || /\.(ogg|mp3|wav|flac|m4a)$/i.test(item.name) ? <MusicIcon size={20} /> : <FileIcon size={20} />}
                    </span>
                  )}
                  <span className="flex-1 min-w-[0]">
                    {showFileName ? <span className="block text-[0.84375rem] font-bold [word-break:break-all]">{item.name}</span> : null}
                    <span className="text-[0.75rem] [color:var(--stackdiorama-muted)]">
                      {formatFileSize(item.size)}{" \u00b7 "}
                      {item.status === "queued" ? "Ready" : null}
                      {item.status === "uploading" ? `Uploading ${clampProgress(item.progress)}%` : null}
                      {item.status === "done" ? <span className="[color:var(--stackdiorama-teal)]">Upload complete</span> : null}
                      {item.status === "error" ? (item.error ?? "Upload failed.") : null}
                    </span>
                    {item.status !== "error" ? (
                      <span className="block h-[0.4375rem] [margin-top:0.4375rem] rounded-[6.1875rem] [background:var(--stackdiorama-surface-2)] overflow-hidden" role="progressbar" aria-label={`Uploading ${item.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={clampProgress(item.progress)}>
                        <span className="block h-full rounded-[6.1875rem] [background:var(--stackdiorama-coral)] [transition:width_.3s_ease]" style={{ width: `${clampProgress(item.progress)}%`, background: safeBackground(color) }} />
                      </span>
                    ) : null}
                  </span>
                  {item.status === "error" ? <button type="button" className="inline-flex items-center gap-[0.375rem] h-[2.75rem] [padding:0_0.75rem] rounded-[0.5625rem] [border:0.0625rem_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [color:inherit] [font:inherit] text-[0.8125rem] font-semibold cursor-pointer flex-none" onClick={() => queue.retry(item)} aria-label={`${retryLabel} ${item.name}`} disabled={disabled}><ReloadIcon size={16} /> {retryLabel}</button> : null}
                  <button type="button" className="inline-flex items-center justify-center w-[2.75rem] h-[2.75rem] rounded-[0.5625rem] [border:0.0625rem_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] cursor-pointer flex-none disabled:opacity-55" onClick={() => queue.remove(item)} aria-label={`${removeLabel} ${item.name}`} disabled={disabled}><TrashIcon size={16} /></button>
                </>)}
              </li>
            );
          })}
        </ul>
      ) : null}
      {queue.items.length > 0 && layout === "grid" ? (
        <ul
          className="list-none [margin:var(--stackdiorama-space-3)_0_0] p-0 grid [gap:var(--stackdiorama-space-2)] [grid-template-columns:repeat(auto-fill,minmax(6rem,1fr))]"
          style={{ gridTemplateColumns: `repeat(${Number.isFinite(columns) ? Math.max(1, Math.floor(columns)) : 1}, minmax(0, 1fr))` }}
        >
          {queue.items.map((item) => {
            const source = item.previewUrl ?? item.url;
            return (
              <li
                key={item.id}
                className={`relative overflow-hidden rounded-[var(--stackdiorama-radius-lg)] [border:0.0625rem_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]${item.status === "error" ? " [border-color:var(--stackdiorama-danger,#d92d20)]" : ""}`}
                style={{ borderRadius: remRadius(radius), aspectRatio }}
              >
                {renderItem ? (
                  renderItem(item, {
                    remove: () => queue.remove(item),
                    retry: () => queue.retry(item),
                  })
                ) : (
                  <>
                    {source && isVideo(item) ? (
                      <video
                        className="absolute inset-0 w-full h-full object-cover"
                        src={source}
                        muted
                        playsInline
                        preload="metadata"
                        controls
                        aria-label={item.name}
                      />
                    ) : source && isImage(item) ? (
                      <img className="absolute inset-0 w-full h-full object-cover" src={source} alt={item.name} />
                    ) : (
                      <span className="absolute inset-0 grid place-items-center [background:color-mix(in_srgb,var(--stackdiorama-muted)_14%,transparent)] [color:var(--stackdiorama-muted)] font-bold" aria-hidden="true">
                        {(item.name.split(".").pop() ?? "file").slice(0, 4).toUpperCase()}
                      </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 grid gap-[0.125rem] p-[0.5rem] text-white text-[0.75rem] [background:linear-gradient(transparent,rgba(0,0,0,.65))]">
                      {showFileName ? (
                        <span className="overflow-hidden text-ellipsis whitespace-nowrap font-semibold" title={item.name}>
                          {item.name}
                        </span>
                      ) : null}
                      <span className="opacity-85">
                        {formatFileSize(item.size)}
                        {item.status === "queued" ? " - Ready" : null}
                        {item.status === "done" ? " - Uploaded" : null}
                        {item.status === "error" ? ` - ${item.error ?? "Upload failed."}` : null}
                      </span>
                      {item.status === "uploading" ? (
                        <span
                          className="block h-[0.25rem] rounded-full bg-white/30 overflow-hidden"
                          role="progressbar"
                          aria-label={`Uploading ${item.name}`}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={clampProgress(item.progress)}
                        >
                          <span
                            className="block h-full rounded-full [background:var(--stackdiorama-coral)]"
                            style={{ width: `${clampProgress(item.progress)}%`, background: safeBackground(color) }}
                          />
                        </span>
                      ) : null}
                    </span>
                    {item.status === "done" ? (
                      <span className="absolute top-[0.375rem] left-[0.375rem] grid place-items-center w-[1.5rem] h-[1.5rem] rounded-full bg-black/55 text-white" aria-hidden="true" style={{ color: optionalColor(color) }}>
                        <CheckIcon size={16} />
                      </span>
                    ) : null}
                    {item.status === "error" ? (
                      <button
                        type="button"
                        className="absolute top-[0.375rem] right-[2.375rem] inline-flex items-center gap-[0.25rem] min-h-[1.75rem] px-[0.5rem] border-0 rounded-[0.5rem] bg-black/60 text-white text-[0.75rem] cursor-pointer"
                        onClick={() => queue.retry(item)}
                        aria-label={`${retryLabel} ${item.name}`}
                        disabled={disabled}
                      >
                        <ReloadIcon size={14} /> {retryLabel}
                      </button>
                    ) : null}
                    <button
                      type="button"
                      className="absolute top-[0.375rem] right-[0.375rem] grid place-items-center w-[1.75rem] h-[1.75rem] border-0 rounded-[0.5rem] bg-black/60 text-white cursor-pointer disabled:opacity-50"
                      onClick={() => queue.remove(item)}
                      aria-label={`${removeLabel} ${item.name}`}
                      disabled={disabled}
                    >
                      <CloseIcon size={14} />
                    </button>
                  </>
                )}
              </li>
            );
          })}
          {multiple && !disabled ? (
            <li className="overflow-hidden rounded-[var(--stackdiorama-radius-lg)]" style={{ borderRadius: remRadius(radius), aspectRatio }}>
              <button
                type="button"
                className="grid place-items-center content-center gap-[0.375rem] w-full h-full min-h-[6rem] [border:0.0625rem_dashed_var(--stackdiorama-border)] rounded-[var(--stackdiorama-radius-lg)] bg-transparent [color:var(--stackdiorama-muted)] [font:inherit] cursor-pointer"
                onClick={openPicker}
                aria-label={addLabel}
                style={{ color: optionalColor(color), borderRadius: remRadius(radius) }}
              >
                <PlusIcon size={22} />
                <span>{addLabel}</span>
              </button>
            </li>
          ) : null}
        </ul>
      ) : null}
      {children}
      {footer ? <div className="mt-[var(--stackdiorama-space-3)]">{footer}</div> : null}
    </div>
  );
}

/** Space name for MediaUpload. */
export const Dropzone = MediaUpload;
export type DropzoneProps = MediaUploadProps;

export default MediaUpload;
