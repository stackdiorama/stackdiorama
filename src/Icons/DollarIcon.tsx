import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function DollarIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 2.5v19M16.8 6.2c-.7-1.3-2.5-2-4.8-2-3 0-5 1.5-5 3.6 0 5 10.2 2.7 10.2 7.3 0 2.2-2.2 3.7-5.2 3.7-2.4 0-4.3-.9-5-2.4"/>
    </svg>
  );
}
export default DollarIcon;
