import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function RadarSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="9" opacity=".3" />
      <circle cx="12" cy="12" r="5.5" opacity=".3" />
      <path d="M12 12 12 3a9 9 0 0 1 6.4 2.6Z" fill="currentColor" stroke="none" opacity=".55">
        {motion && (<animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1.8s" repeatCount="indefinite" />)}
      </path>
      <circle cx="16.5" cy="8.5" r="1.6" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="opacity" values=".15;1;.15" dur="1.8s" begin="-.35s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
export default RadarSpinnerIcon;
