import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ReceiptIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6 3h12v18l-2-1.6-2 1.6-2-1.6L10 21l-2-1.6L6 21Z"/><path d="M9 8h6M9 12h6"/>
    </svg>
  );
}
export default ReceiptIcon;
