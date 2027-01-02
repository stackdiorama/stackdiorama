import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TranslateIconProps extends IconProps {
  variant?: "mono" | "original";
}

export function TranslateIcon({ size = 24, width, height, variant = "mono", ...props }: TranslateIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={original ? "#4285F4" : "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4 5h9M8.5 3v2c0 3.5-2 6.8-4.5 9M6 8.5c1.2 2.6 3.4 4.9 6 6.5" />
      <path d="m12.5 21 4.5-10 4.5 10M14.2 17.5h5.6" stroke={original ? "#34A853" : "currentColor"} />
    </svg>
  );
}
export default TranslateIcon;
