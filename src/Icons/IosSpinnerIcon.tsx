import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

// iOS style spokes: twelve rounded spokes fading one after another.

export function IosSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <line x1="17.20" y1="12.00" x2="20.80" y2="12.00" strokeWidth="2.4" opacity="0.15">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.000s" repeatCount="indefinite" />)}
      </line>
      <line x1="16.50" y1="14.60" x2="19.62" y2="16.40" strokeWidth="2.4" opacity="0.23">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.083s" repeatCount="indefinite" />)}
      </line>
      <line x1="14.60" y1="16.50" x2="16.40" y2="19.62" strokeWidth="2.4" opacity="0.30">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.167s" repeatCount="indefinite" />)}
      </line>
      <line x1="12.00" y1="17.20" x2="12.00" y2="20.80" strokeWidth="2.4" opacity="0.38">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.250s" repeatCount="indefinite" />)}
      </line>
      <line x1="9.40" y1="16.50" x2="7.60" y2="19.62" strokeWidth="2.4" opacity="0.46">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.333s" repeatCount="indefinite" />)}
      </line>
      <line x1="7.50" y1="14.60" x2="4.38" y2="16.40" strokeWidth="2.4" opacity="0.54">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.417s" repeatCount="indefinite" />)}
      </line>
      <line x1="6.80" y1="12.00" x2="3.20" y2="12.00" strokeWidth="2.4" opacity="0.61">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.500s" repeatCount="indefinite" />)}
      </line>
      <line x1="7.50" y1="9.40" x2="4.38" y2="7.60" strokeWidth="2.4" opacity="0.69">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.583s" repeatCount="indefinite" />)}
      </line>
      <line x1="9.40" y1="7.50" x2="7.60" y2="4.38" strokeWidth="2.4" opacity="0.77">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.667s" repeatCount="indefinite" />)}
      </line>
      <line x1="12.00" y1="6.80" x2="12.00" y2="3.20" strokeWidth="2.4" opacity="0.85">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.750s" repeatCount="indefinite" />)}
      </line>
      <line x1="14.60" y1="7.50" x2="16.40" y2="4.38" strokeWidth="2.4" opacity="0.92">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.833s" repeatCount="indefinite" />)}
      </line>
      <line x1="16.50" y1="9.40" x2="19.62" y2="7.60" strokeWidth="2.4" opacity="1.00">
        {motion && (<animate attributeName="opacity" values="1;.12" dur="1s" begin="-0.917s" repeatCount="indefinite" />)}
      </line>
    </svg>
  );
}
export default IosSpinnerIcon;
