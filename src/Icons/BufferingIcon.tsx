import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function BufferingIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="9" strokeDasharray="42 15">
        {motion && (<animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur=".85s" repeatCount="indefinite" />)}
      </circle>
      <path d="M10 8.6v6.8l5.6-3.4Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
export default BufferingIcon;
