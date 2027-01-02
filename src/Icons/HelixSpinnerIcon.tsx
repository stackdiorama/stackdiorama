import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function HelixSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="6.5" cy="4.5" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.00s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.00s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="17.5" cy="4.5" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.35s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.35s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="6.5" cy="8.25" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.14s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.14s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="17.5" cy="8.25" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.49s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.49s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="6.5" cy="12.0" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.28s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.28s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="17.5" cy="12.0" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.63s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.63s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="6.5" cy="15.75" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.42s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.42s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="17.5" cy="15.75" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.77s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.77s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="6.5" cy="19.5" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.56s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.56s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="17.5" cy="19.5" r="1.7" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<><animate attributeName="cx" values="6.5;17.5;6.5" dur="1.4s" begin="-0.91s" repeatCount="indefinite" /><animate attributeName="r" values="1.2;2.1;1.2" dur="1.4s" begin="-0.91s" repeatCount="indefinite" /></>)}
      </circle>
    </svg>
  );
}
export default HelixSpinnerIcon;
