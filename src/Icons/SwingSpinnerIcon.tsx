import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function SwingSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="4" r="1.4" fill="currentColor" stroke="none" />
      <g>
        <line x1="12" y1="4" x2="12" y2="16" opacity=".55" />
        <circle cx="12" cy="18" r="2.8" fill="currentColor" stroke="none" />
        {motion && (<animateTransform attributeName="transform" type="rotate" values="-48 12 4;48 12 4;-48 12 4" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="1.5s" repeatCount="indefinite" />)}
      </g>
    </svg>
  );
}
export default SwingSpinnerIcon;
