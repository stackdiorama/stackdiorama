import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyEscIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <text x="12" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor" stroke="none">Esc</text>
    </svg>
  );
}
export default KeyEscIcon;
