import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

// Chasing dots in a circle, each dot swelling and fading in turn.

export function MultiDotSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12.00" cy="4.00" r="1.7" fill="currentColor" stroke="none" opacity="0.25">
        {motion && (<><animate attributeName="r" values="1.1;2.3;1.1" dur="1s" begin="-0.000s" repeatCount="indefinite" /><animate attributeName="opacity" values=".15;1;.15" dur="1s" begin="-0.000s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="17.66" cy="6.34" r="1.7" fill="currentColor" stroke="none" opacity="0.36">
        {motion && (<><animate attributeName="r" values="1.1;2.3;1.1" dur="1s" begin="-0.125s" repeatCount="indefinite" /><animate attributeName="opacity" values=".15;1;.15" dur="1s" begin="-0.125s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="20.00" cy="12.00" r="1.7" fill="currentColor" stroke="none" opacity="0.46">
        {motion && (<><animate attributeName="r" values="1.1;2.3;1.1" dur="1s" begin="-0.250s" repeatCount="indefinite" /><animate attributeName="opacity" values=".15;1;.15" dur="1s" begin="-0.250s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="17.66" cy="17.66" r="1.7" fill="currentColor" stroke="none" opacity="0.57">
        {motion && (<><animate attributeName="r" values="1.1;2.3;1.1" dur="1s" begin="-0.375s" repeatCount="indefinite" /><animate attributeName="opacity" values=".15;1;.15" dur="1s" begin="-0.375s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="12.00" cy="20.00" r="1.7" fill="currentColor" stroke="none" opacity="0.68">
        {motion && (<><animate attributeName="r" values="1.1;2.3;1.1" dur="1s" begin="-0.500s" repeatCount="indefinite" /><animate attributeName="opacity" values=".15;1;.15" dur="1s" begin="-0.500s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="6.34" cy="17.66" r="1.7" fill="currentColor" stroke="none" opacity="0.79">
        {motion && (<><animate attributeName="r" values="1.1;2.3;1.1" dur="1s" begin="-0.625s" repeatCount="indefinite" /><animate attributeName="opacity" values=".15;1;.15" dur="1s" begin="-0.625s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="4.00" cy="12.00" r="1.7" fill="currentColor" stroke="none" opacity="0.89">
        {motion && (<><animate attributeName="r" values="1.1;2.3;1.1" dur="1s" begin="-0.750s" repeatCount="indefinite" /><animate attributeName="opacity" values=".15;1;.15" dur="1s" begin="-0.750s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="6.34" cy="6.34" r="1.7" fill="currentColor" stroke="none" opacity="1.00">
        {motion && (<><animate attributeName="r" values="1.1;2.3;1.1" dur="1s" begin="-0.875s" repeatCount="indefinite" /><animate attributeName="opacity" values=".15;1;.15" dur="1s" begin="-0.875s" repeatCount="indefinite" /></>)}
      </circle>
    </svg>
  );
}
export default MultiDotSpinnerIcon;
