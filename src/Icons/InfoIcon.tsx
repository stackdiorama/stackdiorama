import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function InfoIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>
    </svg>
  );
}
export default InfoIcon;
