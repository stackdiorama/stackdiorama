import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function DotsIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="5" cy="12" r="2.2" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="opacity" values=".2;1;.2" dur="1s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="opacity" values=".2;1;.2" dur="1s" begin="0.15s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="19" cy="12" r="2.2" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="opacity" values=".2;1;.2" dur="1s" begin="0.30s" repeatCount="indefinite" />)}
      </circle>
    </svg>
  );
}
export default DotsIcon;
