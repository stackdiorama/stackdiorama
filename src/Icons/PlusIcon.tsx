import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function PlusIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><path d="M12 5v14M5 12h14"/></svg>);
}
export default PlusIcon;
