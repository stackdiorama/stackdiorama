import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function PoundIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M17.5 5.8A4.5 4.5 0 0 0 9 8.6V14l-2.5 5h11"/><path d="M6 12.5h7"/>
    </svg>
  );
}
export default PoundIcon;
