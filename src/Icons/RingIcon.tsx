import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function RingIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="8.5" strokeDasharray="3.2 4.6">
        {motion && (<animateTransform attributeName="transform" type="rotate" from="360 12 12" to="0 12 12" dur="1.6s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}
export default RingIcon;
