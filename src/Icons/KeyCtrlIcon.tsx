import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyCtrlIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <text x="12" y="15.8" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="-.2" fill="currentColor" stroke="none">Ctrl</text>
    </svg>
  );
}
export default KeyCtrlIcon;
