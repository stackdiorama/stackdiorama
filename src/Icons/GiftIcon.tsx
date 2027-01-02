import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function GiftIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="3.5" y="8" width="17" height="4"/><path d="M5.5 12v9h13v-9M12 8v13M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3ZM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3Z"/>
    </svg>
  );
}
export default GiftIcon;
