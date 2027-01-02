import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function WaveIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="4" cy="12" r="1.9" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="cy" values="14.5;9.5;14.5" dur="1.1s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="8" cy="12" r="1.9" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="cy" values="14.5;9.5;14.5" dur="1.1s" begin="-0.12s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="cy" values="14.5;9.5;14.5" dur="1.1s" begin="-0.24s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="16" cy="12" r="1.9" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="cy" values="14.5;9.5;14.5" dur="1.1s" begin="-0.36s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="20" cy="12" r="1.9" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="cy" values="14.5;9.5;14.5" dur="1.1s" begin="-0.48s" repeatCount="indefinite" />)}
      </circle>
    </svg>
  );
}
export default WaveIcon;
