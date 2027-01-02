import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface ConstantContactIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Constant Contact favicon (constantcontact.com): blue target with the orange arc. Mono tile is currentColor with surface-gap rings. */
export function ConstantContactIcon({ size = 24, width, height, variant = "mono", ...props }: ConstantContactIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="10.2" fill={original ? "#1856ED" : "currentColor"} />
      <path d="M18.6 8.2a7.4 7.4 0 1 0 .8 4" fill="none" stroke={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} strokeWidth="2.1" strokeLinecap="round" />
      <path d="M15.4 5.4a7.4 7.4 0 0 1 3.4 3" fill="none" stroke={original ? "#FF8A00" : "currentColor"} strokeOpacity={original ? 1 : 0.55} strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.4" fill={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} />
    </svg>
  );
}
export default ConstantContactIcon;
