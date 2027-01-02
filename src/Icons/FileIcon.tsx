import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface FileIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* The single generic file fallback. Formats with a real logo use that
   logo instead; see fileTypeIcons for the extension mapping. */
export function FileIcon({ size = 24, width, height, variant = "mono", ...props }: FileIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" fill={original ? "#E2E8F0" : "none"}
      stroke={original ? "#64748B" : "currentColor"} strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6 2.5h8L19 7.5v14H6Z" />
      <path d="M14 2.5v5h5" fill="none" />
    </svg>
  );
}
export default FileIcon;
