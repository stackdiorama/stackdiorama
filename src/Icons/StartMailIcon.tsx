import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface StartMailIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official StartMail favicon (startmail.com): navy envelope with the periwinkle flap. Mono separates flap and body with opacity. */
export function StartMailIcon({ size = 24, width, height, variant = "mono", ...props }: StartMailIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2.4" y="5.4" width="19.2" height="13.2" rx="2.2" fill={original ? "#202945" : "currentColor"} />
      <path fill={original ? "#6573FF" : "var(--stackdiorama-surface, #ffffff)"} d="M2.4 7.6a2.2 2.2 0 0 1 2.2-2.2h14.8a2.2 2.2 0 0 1 2.2 2.2L12 14.4Z" />
    </svg>
  );
}
export default StartMailIcon;
