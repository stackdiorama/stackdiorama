import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function AtmIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="5" y="2.5" width="14" height="19" rx="2"/><rect x="8" y="5.5" width="8" height="5" rx="1"/><path d="M8 14h8M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01"/>
    </svg>
  );
}
export default AtmIcon;
