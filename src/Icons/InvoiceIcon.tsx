import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function InvoiceIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6 2.5h9L19 6v15.5H6Z"/><path d="M14.5 2.5V6.5H19M9 11h6M9 14.5h6M9 18h3.5"/>
    </svg>
  );
}
export default InvoiceIcon;
