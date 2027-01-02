import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type CloudSyncIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function CloudSyncIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6.8 18.6h10.6a4.4 4.4 0 0 0 .9-8.7A6.2 6.2 0 0 0 6.2 8.4 4.8 4.8 0 0 0 6.8 18.6Z" />
      <path d="M8.8 12.4h5.6M12.6 10.6l1.9 1.8-1.9 1.8M15.2 16.2H9.6M11.4 14.4l-1.9 1.8 1.9 1.8" />
    </svg>
  );
}
export default CloudSyncIcon;
