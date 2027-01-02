import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function PulseIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="5.5">
        {motion && (<><animate attributeName="r" values="3;8.5" dur="1.6s" repeatCount="indefinite" /><animate attributeName="opacity" values=".9;0" dur="1.6s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="12" cy="12" r="5.5" opacity=".35">
        {motion && (<><animate attributeName="r" values="3;8.5" dur="1.6s" begin="-.8s" repeatCount="indefinite" /><animate attributeName="opacity" values=".9;0" dur="1.6s" begin="-.8s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
export default PulseIcon;
