import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

// Android Material circular progress: a thick arc whose sweep
// expands and contracts as it rotates.

export function AndroidMaterialSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="8" strokeWidth="2.8" strokeDasharray="20 30.3" transform="rotate(-90 12 12)">
        {motion && (<><animateTransform attributeName="transform" type="rotate" from="-90 12 12" to="270 12 12" dur="1.4s" repeatCount="indefinite" /><animate attributeName="stroke-dasharray" values="2 48.3;38 12.3;2 48.3" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .2 1;.4 0 .2 1" dur="1.4s" repeatCount="indefinite" /><animate attributeName="stroke-dashoffset" values="0;-18;-50.3" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .2 1;.4 0 .2 1" dur="1.4s" repeatCount="indefinite" /></>)}
      </circle>
    </svg>
  );
}
export default AndroidMaterialSpinnerIcon;
