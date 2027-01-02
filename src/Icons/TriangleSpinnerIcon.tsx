import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function TriangleSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 4.5 20 19H4Z" opacity=".2" />
      <circle cx="12" cy="4.5" r="2.2" fill="currentColor" stroke="none" opacity="1.0">
        {motion && (<><animate attributeName="r" values="2.6;1.4;2.6" dur="1.05s" begin="-0.00s" repeatCount="indefinite" /><animate attributeName="opacity" values="1;.3;1" dur="1.05s" begin="-0.00s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="20" cy="19" r="2.2" fill="currentColor" stroke="none" opacity="0.7">
        {motion && (<><animate attributeName="r" values="2.6;1.4;2.6" dur="1.05s" begin="-0.35s" repeatCount="indefinite" /><animate attributeName="opacity" values="1;.3;1" dur="1.05s" begin="-0.35s" repeatCount="indefinite" /></>)}
      </circle>
      <circle cx="4" cy="19" r="2.2" fill="currentColor" stroke="none" opacity="0.4">
        {motion && (<><animate attributeName="r" values="2.6;1.4;2.6" dur="1.05s" begin="-0.70s" repeatCount="indefinite" /><animate attributeName="opacity" values="1;.3;1" dur="1.05s" begin="-0.70s" repeatCount="indefinite" /></>)}
      </circle>
    </svg>
  );
}
export default TriangleSpinnerIcon;
