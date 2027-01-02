import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function DotsBounceIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="5" cy="13" r="2.2" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="cy" values="13;8.5;13" dur=".9s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="12" cy="13" r="2.2" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="cy" values="13;8.5;13" dur=".9s" begin="0.13s" repeatCount="indefinite" />)}
      </circle>
      <circle cx="19" cy="13" r="2.2" fill="currentColor" stroke="none">
        {motion && (<animate attributeName="cy" values="13;8.5;13" dur=".9s" begin="0.26s" repeatCount="indefinite" />)}
      </circle>
    </svg>
  );
}
export default DotsBounceIcon;
