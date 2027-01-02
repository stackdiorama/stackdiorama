import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function DiamondSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 3 21 12 12 21 3 12Z">
        {motion && (<animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="2s" repeatCount="indefinite" />)}
      </path>
      <path d="M12 7.5 16.5 12 12 16.5 7.5 12Z" fill="currentColor" stroke="none">
        {motion && (<animateTransform attributeName="transform" type="rotate" from="360 12 12" to="0 12 12" dur="2s" repeatCount="indefinite" />)}
      </path>
    </svg>
  );
}
export default DiamondSpinnerIcon;
