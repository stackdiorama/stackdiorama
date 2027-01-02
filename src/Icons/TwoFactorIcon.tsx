import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function TwoFactorIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="7" y="3" width="10" height="18" rx="2"/><path d="M12 7.5 15 8.7v2.3c0 1.9-1.2 3.2-3 4-1.8-.8-3-2.1-3-4V8.7Z"/><path d="m10.8 11.5 1 1 1.6-1.8"/><path d="M10.5 18.5h3"/>
    </svg>
  );
}
export default TwoFactorIcon;
