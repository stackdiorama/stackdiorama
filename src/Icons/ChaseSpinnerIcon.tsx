import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function ChaseSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="4" y="4" width="16" height="16" rx="5" opacity=".18" />
      <circle cx="12" cy="4" r="2.2" fill="currentColor" stroke="none" opacity="1.0">
        {motion && (<animateMotion dur="1.6s" begin="-0.00s" repeatCount="indefinite" path="M0 0h3a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z" />)}
      </circle>
      <circle cx="12" cy="4" r="1.7000000000000002" fill="currentColor" stroke="none" opacity="0.7">
        {motion && (<animateMotion dur="1.6s" begin="-0.14s" repeatCount="indefinite" path="M0 0h3a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z" />)}
      </circle>
      <circle cx="12" cy="4" r="1.2000000000000002" fill="currentColor" stroke="none" opacity="0.4">
        {motion && (<animateMotion dur="1.6s" begin="-0.28s" repeatCount="indefinite" path="M0 0h3a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z" />)}
      </circle>
    </svg>
  );
}
export default ChaseSpinnerIcon;
