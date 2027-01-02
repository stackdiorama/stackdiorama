import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type CloudUploadIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function CloudUploadIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6.4 16.8h11a4.2 4.2 0 0 0 .8-8.3A5.8 5.8 0 0 0 6 6.8a4.5 4.5 0 0 0 .4 10Z" />
      <path d="M12 21v-6.4M9.2 17.2 12 14.4l2.8 2.8" />
    </svg>
  );
}
export default CloudUploadIcon;
