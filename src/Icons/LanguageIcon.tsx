import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface LanguageIconProps extends IconProps {
  variant?: "mono" | "original";
}

export function LanguageIcon({ size = 24, width, height, variant = "mono", ...props }: LanguageIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={original ? "#147A6B" : "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
      <path d="m8.2 15.5 1.8-4 1.8 4M8.9 14.2h2.2" stroke={original ? "#FF5A5F" : "currentColor"} />
    </svg>
  );
}
export default LanguageIcon;
