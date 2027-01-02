import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function BounceSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <ellipse cx="12" cy="20.5" rx="4.5" ry="1.2" fill="currentColor" stroke="none" opacity=".25">
        {motion && (<animate attributeName="rx" values="2.6;5.4;2.6" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" dur=".9s" repeatCount="indefinite" />)}
      </ellipse>
      <circle cx="12" cy="9" r="4" fill="currentColor" stroke="none">
        {motion && (<><animate attributeName="cy" values="7;15.8;7" keyTimes="0;.5;1" calcMode="spline" keySplines=".55 0 .85 .4;.15 .6 .45 1" dur=".9s" repeatCount="indefinite" /><animate attributeName="r" values="4;4;3.4;4" keyTimes="0;.42;.55;1" dur=".9s" repeatCount="indefinite" /></>)}
      </circle>
    </svg>
  );
}
export default BounceSpinnerIcon;
