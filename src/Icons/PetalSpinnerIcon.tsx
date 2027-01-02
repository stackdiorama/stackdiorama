import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function PetalSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <g>
      <ellipse cx="12" cy="6.2" rx="2.7" ry="4.4" transform="rotate(0 12 12)" opacity=".65">
        {motion && (<animate attributeName="opacity" values=".2;.95;.2" dur="1.5s" begin="-0.00s" repeatCount="indefinite" />)}
      </ellipse>
      <ellipse cx="12" cy="6.2" rx="2.7" ry="4.4" transform="rotate(60 12 12)" opacity=".65">
        {motion && (<animate attributeName="opacity" values=".2;.95;.2" dur="1.5s" begin="-0.25s" repeatCount="indefinite" />)}
      </ellipse>
      <ellipse cx="12" cy="6.2" rx="2.7" ry="4.4" transform="rotate(120 12 12)" opacity=".65">
        {motion && (<animate attributeName="opacity" values=".2;.95;.2" dur="1.5s" begin="-0.50s" repeatCount="indefinite" />)}
      </ellipse>
      <ellipse cx="12" cy="6.2" rx="2.7" ry="4.4" transform="rotate(180 12 12)" opacity=".65">
        {motion && (<animate attributeName="opacity" values=".2;.95;.2" dur="1.5s" begin="-0.75s" repeatCount="indefinite" />)}
      </ellipse>
      <ellipse cx="12" cy="6.2" rx="2.7" ry="4.4" transform="rotate(240 12 12)" opacity=".65">
        {motion && (<animate attributeName="opacity" values=".2;.95;.2" dur="1.5s" begin="-1.00s" repeatCount="indefinite" />)}
      </ellipse>
      <ellipse cx="12" cy="6.2" rx="2.7" ry="4.4" transform="rotate(300 12 12)" opacity=".65">
        {motion && (<animate attributeName="opacity" values=".2;.95;.2" dur="1.5s" begin="-1.25s" repeatCount="indefinite" />)}
      </ellipse>
        {motion && (<animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="6s" repeatCount="indefinite" />)}
      </g>
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
export default PetalSpinnerIcon;
