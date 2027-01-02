import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

// Windows 11 style arc: the stroke grows long, then shrinks short,
// while the whole arc keeps rotating.

export function WindowsLoadingIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="8.5" strokeWidth="2.2" strokeDasharray="14 40" transform="rotate(-90 12 12)">
        {motion && (<><animateTransform attributeName="transform" type="rotate" values="-90 12 12;200 12 12;630 12 12" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .2 1;.4 0 .2 1" dur="1.6s" repeatCount="indefinite" /><animate attributeName="stroke-dasharray" values="3 50.4;42 11.4;3 50.4" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .2 1;.4 0 .2 1" dur="1.6s" repeatCount="indefinite" /></>)}
      </circle>
    </svg>
  );
}
export default WindowsLoadingIcon;
