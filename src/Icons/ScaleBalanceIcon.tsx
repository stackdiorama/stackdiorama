import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ScaleBalanceIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 4v16M8 20h8M5 7h14M12 4.5h.01"/><path d="m5 7-2.5 6a3.6 3.6 0 0 0 5 0Z"/><path d="m19 7-2.5 6a3.6 3.6 0 0 0 5 0Z"/>
    </svg>
  );
}
export default ScaleBalanceIcon;
