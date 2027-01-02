import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function GridSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="5.5" cy="5.5" r="2" fill="currentColor" stroke="none" opacity=".6">
        {motion && (<><animate attributeName="r" values="1.2;2.5;1.2" dur="1.2s" begin="-0.00s" repeatCount="indefinite" /><animate attributeName="opacity" values=".25;1;.25" dur="1.2s" begin="-0.00s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="12.0" cy="5.5" r="2" fill="currentColor" stroke="none" opacity=".6">
        {motion && (<><animate attributeName="r" values="1.2;2.5;1.2" dur="1.2s" begin="-0.12s" repeatCount="indefinite" /><animate attributeName="opacity" values=".25;1;.25" dur="1.2s" begin="-0.12s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="18.5" cy="5.5" r="2" fill="currentColor" stroke="none" opacity=".6">
        {motion && (<><animate attributeName="r" values="1.2;2.5;1.2" dur="1.2s" begin="-0.24s" repeatCount="indefinite" /><animate attributeName="opacity" values=".25;1;.25" dur="1.2s" begin="-0.24s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="5.5" cy="12.0" r="2" fill="currentColor" stroke="none" opacity=".6">
        {motion && (<><animate attributeName="r" values="1.2;2.5;1.2" dur="1.2s" begin="-0.12s" repeatCount="indefinite" /><animate attributeName="opacity" values=".25;1;.25" dur="1.2s" begin="-0.12s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="12.0" cy="12.0" r="2" fill="currentColor" stroke="none" opacity=".6">
        {motion && (<><animate attributeName="r" values="1.2;2.5;1.2" dur="1.2s" begin="-0.24s" repeatCount="indefinite" /><animate attributeName="opacity" values=".25;1;.25" dur="1.2s" begin="-0.24s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="18.5" cy="12.0" r="2" fill="currentColor" stroke="none" opacity=".6">
        {motion && (<><animate attributeName="r" values="1.2;2.5;1.2" dur="1.2s" begin="-0.36s" repeatCount="indefinite" /><animate attributeName="opacity" values=".25;1;.25" dur="1.2s" begin="-0.36s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="5.5" cy="18.5" r="2" fill="currentColor" stroke="none" opacity=".6">
        {motion && (<><animate attributeName="r" values="1.2;2.5;1.2" dur="1.2s" begin="-0.24s" repeatCount="indefinite" /><animate attributeName="opacity" values=".25;1;.25" dur="1.2s" begin="-0.24s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="12.0" cy="18.5" r="2" fill="currentColor" stroke="none" opacity=".6">
        {motion && (<><animate attributeName="r" values="1.2;2.5;1.2" dur="1.2s" begin="-0.36s" repeatCount="indefinite" /><animate attributeName="opacity" values=".25;1;.25" dur="1.2s" begin="-0.36s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="18.5" cy="18.5" r="2" fill="currentColor" stroke="none" opacity=".6">
        {motion && (<><animate attributeName="r" values="1.2;2.5;1.2" dur="1.2s" begin="-0.48s" repeatCount="indefinite" /><animate attributeName="opacity" values=".25;1;.25" dur="1.2s" begin="-0.48s" repeatCount="indefinite" /></>)}
      </circle>
    </svg>
  );
}
export default GridSpinnerIcon;
