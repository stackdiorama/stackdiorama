import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function OrbitIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="8.5" opacity=".25" />
      <g>
        <circle cx="12" cy="3.5" r="2.3" fill="currentColor" stroke="none" />
        {motion && (<animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1.4s" repeatCount="indefinite" />)}
      </g>
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}
export default OrbitIcon;
