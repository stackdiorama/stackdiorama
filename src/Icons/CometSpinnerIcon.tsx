import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function CometSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <g>
        <circle cx="12" cy="12" r="8.5" strokeDasharray="26 27.4" strokeDashoffset="26" opacity=".22" />
        <circle cx="12" cy="12" r="8.5" strokeDasharray="15 38.4" strokeDashoffset="15" opacity=".5" />
        <circle cx="20.5" cy="12" r="2.4" fill="currentColor" stroke="none" />
        {motion && (<animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite" />)}
      </g>
    </svg>
  );
}
export default CometSpinnerIcon;
