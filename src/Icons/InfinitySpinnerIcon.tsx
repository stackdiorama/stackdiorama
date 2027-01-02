import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function InfinitySpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M7 8.5a3.5 3.5 0 1 0 0 7c2.8 0 7.2-7 10-7a3.5 3.5 0 1 1 0 7c-2.8 0-7.2-7-10-7Z" opacity=".2" />
      <path d="M7 8.5a3.5 3.5 0 1 0 0 7c2.8 0 7.2-7 10-7a3.5 3.5 0 1 1 0 7c-2.8 0-7.2-7-10-7Z" strokeDasharray="12 44">
        {motion && (<animate attributeName="stroke-dashoffset" values="56;0" dur="1.6s" repeatCount="indefinite" />)}
      </path>
    </svg>
  );
}
export default InfinitySpinnerIcon;
