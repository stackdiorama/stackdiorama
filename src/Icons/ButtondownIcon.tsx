import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface ButtondownIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Buttondown icon (buttondown.com): blue tile, white envelope, blue smile. Mono tile is currentColor with surface-gap envelope. */
export function ButtondownIcon({ size = 24, width, height, variant = "mono", ...props }: ButtondownIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="1.8" y="1.8" width="20.4" height="20.4" rx="5" fill={original ? "#0069FF" : "currentColor"} />
      <rect x="5.4" y="6.4" width="13.2" height="11.2" rx="2" fill={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} />
      <path d="M8 10.2a5.4 5.4 0 0 0 8 0" fill="none" stroke={original ? "#0069FF" : "currentColor"} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export default ButtondownIcon;
