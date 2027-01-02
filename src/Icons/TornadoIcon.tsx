import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type TornadoIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function TornadoIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3.4 4.6h17.2" strokeWidth="2" />
      <path d="M5.6 8.6h12.8M7.8 12.4h8.8M10 16h5.4M11.4 19.6h2.6" />
      <path d="M18.4 8.6c-1.8 2.6-4.4 4-7.4 4.4" />
    </svg>
  );
}
export default TornadoIcon;
