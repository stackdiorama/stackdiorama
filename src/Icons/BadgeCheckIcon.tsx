import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function BadgeCheckIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12.00 2.80L14.44 4.49L17.41 4.56L18.39 7.36L20.75 9.16L19.90 12.00L20.75 14.84L18.39 16.64L17.41 19.44L14.44 19.51L12.00 21.20L9.56 19.51L6.59 19.44L5.61 16.64L3.25 14.84L4.10 12.00L3.25 9.16L5.61 7.36L6.59 4.56L9.56 4.49Z"/><path d="m8.6 12.3 2.3 2.3 4.5-5"/>
    </svg>
  );
}
export default BadgeCheckIcon;
