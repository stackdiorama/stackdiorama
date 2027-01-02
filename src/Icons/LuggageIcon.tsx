import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function LuggageIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="5" y="7" width="14" height="14" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/><path d="M9 21v-9M15 21v-9"/>
    </svg>
  );
}
export default LuggageIcon;
