import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function RippleSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="4.0" opacity="0.7">
        {motion && (<><animate attributeName="r" values="2.5;10" dur="1.8s" begin="-0.0s" repeatCount="indefinite" /><animate attributeName="opacity" values=".85;0" dur="1.8s" begin="-0.0s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="12" cy="12" r="6.2" opacity="0.5">
        {motion && (<><animate attributeName="r" values="2.5;10" dur="1.8s" begin="-0.6s" repeatCount="indefinite" /><animate attributeName="opacity" values=".85;0" dur="1.8s" begin="-0.6s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="12" cy="12" r="8.4" opacity="0.3">
        {motion && (<><animate attributeName="r" values="2.5;10" dur="1.8s" begin="-1.2s" repeatCount="indefinite" /><animate attributeName="opacity" values=".85;0" dur="1.8s" begin="-1.2s" repeatCount="indefinite" /></>)}
      </circle>
    </svg>
  );
}
export default RippleSpinnerIcon;
