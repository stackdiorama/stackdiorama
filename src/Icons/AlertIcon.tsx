import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function AlertIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 3.5 22 20H2Z"/><path d="M12 10v4.5M12 17.5h.01"/>
    </svg>
  );
}
export default AlertIcon;
