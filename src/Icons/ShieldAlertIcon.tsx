import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ShieldAlertIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 3 5 5.5v6c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5v-6Z"/><path d="M12 8v4.5"/><path d="M12 15.8h.01"/>
    </svg>
  );
}
export default ShieldAlertIcon;
