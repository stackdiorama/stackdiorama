import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function BarsIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="4.5" y="8.0" width="2.6" height="8" rx="1.3" fill="currentColor" stroke="none">
        {motion && (<><animate attributeName="height" values="8;4;8" dur=".9s" repeatCount="indefinite" /><animate attributeName="y" values="8.0;10.0;8.0" dur=".9s" repeatCount="indefinite" /></>)}
      </rect>
      <rect x="9" y="5.0" width="2.6" height="14" rx="1.3" fill="currentColor" stroke="none">
        {motion && (<><animate attributeName="height" values="14;7;14" dur=".9s" begin="-0.15s" repeatCount="indefinite" /><animate attributeName="y" values="5.0;8.5;5.0" dur=".9s" begin="-0.15s" repeatCount="indefinite" /></>)}
      </rect>
      <rect x="13.5" y="7.0" width="2.6" height="10" rx="1.3" fill="currentColor" stroke="none">
        {motion && (<><animate attributeName="height" values="10;4;10" dur=".9s" begin="-0.30s" repeatCount="indefinite" /><animate attributeName="y" values="7.0;10.0;7.0" dur=".9s" begin="-0.30s" repeatCount="indefinite" /></>)}
      </rect>
      <rect x="18" y="4.0" width="2.6" height="16" rx="1.3" fill="currentColor" stroke="none">
        {motion && (<><animate attributeName="height" values="16;9;16" dur=".9s" begin="-0.45s" repeatCount="indefinite" /><animate attributeName="y" values="4.0;7.5;4.0" dur=".9s" begin="-0.45s" repeatCount="indefinite" /></>)}
      </rect>
    </svg>
  );
}
export default BarsIcon;
