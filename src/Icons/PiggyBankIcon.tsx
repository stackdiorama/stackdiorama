import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function PiggyBankIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M19.5 10.5a7.5 6.5 0 1 0 .8 4.2L21.5 17h-2.4"/><path d="M9 17.5V20M15.5 17.5V20M9.5 4.8c.8-.9 2.2-1.2 3.4-.8"/><circle cx="15.5" cy="10" r=".6" fill="currentColor" stroke="none"/><path d="M11 7.5h4"/>
    </svg>
  );
}
export default PiggyBankIcon;
