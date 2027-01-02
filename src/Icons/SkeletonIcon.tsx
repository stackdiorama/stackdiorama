import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function SkeletonIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="3" y="5" width="18" height="3.4" rx="1.7" fill="currentColor" stroke="none" opacity=".3">
        {motion && (<animate attributeName="opacity" values=".16;.45;.16" dur="1.4s" repeatCount="indefinite" />)}
      </rect>
      <rect x="3" y="10.6" width="13" height="3.4" rx="1.7" fill="currentColor" stroke="none" opacity=".3">
        {motion && (<animate attributeName="opacity" values=".16;.45;.16" dur="1.4s" begin="-0.15s" repeatCount="indefinite" />)}
      </rect>
      <rect x="3" y="16.2" width="15.5" height="3.4" rx="1.7" fill="currentColor" stroke="none" opacity=".3">
        {motion && (<animate attributeName="opacity" values=".16;.45;.16" dur="1.4s" begin="-0.30s" repeatCount="indefinite" />)}
      </rect>
    </svg>
  );
}
export default SkeletonIcon;
