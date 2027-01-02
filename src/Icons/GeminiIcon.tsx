import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GeminiIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Google Gemini sparkle mark.
   Source: https://commons.wikimedia.org/wiki/File:Google_Gemini_logo_2025.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the Gemini gradient; Mono
   renders the complete mark in one currentColor. */
const path =
  "M11.04 19.32Q12 21.51 12 24q0-2.49.96-4.68.93-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81";

export function GeminiIcon({ size = 24, width, height, variant = "mono", ...props }: GeminiIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      {original ? (
        <defs>
          <linearGradient id="stackdiorama-gemini-gradient" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#4285F4" />
            <stop offset="0.52" stopColor="#9B72CB" />
            <stop offset="1" stopColor="#D96570" />
          </linearGradient>
        </defs>
      ) : null}
      <path fill={original ? "url(#stackdiorama-gemini-gradient)" : "currentColor"} stroke="none" d={path} />
    </svg>
  );
}
export default GeminiIcon;
