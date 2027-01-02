import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function HeartSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <g transform="translate(12 12)">
        <path d="M0 6.8C-1.2 5-7.5 1.6-7.5-2.4A4.1 4.1 0 0 1 0-5a4.1 4.1 0 0 1 7.5 2.6C7.5 1.6 1.2 5 0 6.8Z" fill="currentColor" stroke="none">
          {motion && (<animateTransform attributeName="transform" type="scale" values="1;1.16;1;1.1;1" keyTimes="0;.18;.36;.54;1" dur="1.1s" repeatCount="indefinite" />)}
        </path>
      </g>
    </svg>
  );
}
export default HeartSpinnerIcon;
