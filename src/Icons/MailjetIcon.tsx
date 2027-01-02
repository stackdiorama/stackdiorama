import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface MailjetIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Mailjet favicon (mailjet.com): periwinkle paper plane outline. Mono is one currentColor. */
export function MailjetIcon({ size = 24, width, height, variant = "mono", ...props }: MailjetIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <g fill="none" stroke={original ? "#857AEB" : "currentColor"} strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
        <path d="M20.8 3.4 3.2 10.6l6.8 2.6 2.4 7Z" />
        <path d="M20.8 3.4 10 13.2l6.8-2.6" />
      </g>
    </svg>
  );
}
export default MailjetIcon;
