import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export function FoldSpinnerIcon({ size, width, height, animated, ...props }: LoadingIconProps) {
  const motion = UseSpinnerMotion(animated);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="3.5" y="7" width="8.5" height="10" rx="1.5" fill="currentColor" stroke="none" opacity=".45">
        {motion && (<><animate attributeName="width" values="8.5;1.2;8.5" dur="1.2s" repeatCount="indefinite" /><animate attributeName="x" values="3.5;10.8;3.5" dur="1.2s" repeatCount="indefinite" /></>)}
      </rect>
      <rect x="12" y="7" width="8.5" height="10" rx="1.5" fill="currentColor" stroke="none" opacity=".9">
        {motion && (<><animate attributeName="width" values="1.2;8.5;1.2" dur="1.2s" repeatCount="indefinite" /><animate attributeName="x" values="12;12;12" dur="1.2s" repeatCount="indefinite" /></>)}
      </rect>
    </svg>
  );
}
export default FoldSpinnerIcon;
