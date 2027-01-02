import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function BankIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="m12 3 9 5H3Z"/><path d="M5 21h14M6 11v7M10 11v7M14 11v7M18 11v7M3.5 21h17"/>
    </svg>
  );
}
export default BankIcon;
