import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function CubeSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 3 20 7.5 12 12 4 7.5Z" fill="currentColor" stroke="none" opacity=".85">
        {motion && (<animate attributeName="opacity" values=".95;.3;.55;.95" keyTimes="0;.33;.66;1" dur="1.5s" repeatCount="indefinite" />)}
      </path>
      <path d="M4 7.5 12 12v9l-8-4.5Z" fill="currentColor" stroke="none" opacity=".5">
        {motion && (<animate attributeName="opacity" values=".3;.95;.3;.3" keyTimes="0;.33;.66;1" dur="1.5s" repeatCount="indefinite" />)}
      </path>
      <path d="M20 7.5 12 12v9l8-4.5Z" fill="currentColor" stroke="none" opacity=".25">
        {motion && (<animate attributeName="opacity" values=".55;.3;.95;.55" keyTimes="0;.33;.66;1" dur="1.5s" repeatCount="indefinite" />)}
      </path>
    </svg>
  );
}
export default CubeSpinnerIcon;
