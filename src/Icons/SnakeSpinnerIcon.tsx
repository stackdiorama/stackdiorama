import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function SnakeSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4 17c4-8 6-8 8 0s4 8 8 0" opacity=".18" strokeWidth="2.6" />
      <path d="M4 17c4-8 6-8 8 0s4 8 8 0" strokeWidth="2.6" strokeDasharray="9 17">
        {motion && (<animate attributeName="stroke-dashoffset" values="26;0" dur="1.1s" repeatCount="indefinite" />)}
      </path>
    </svg>
  );
}
export default SnakeSpinnerIcon;
