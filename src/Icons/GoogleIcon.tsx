import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Google "G" mark (Wikimedia Commons File:Google "G" logo.svg,
   source google.com): Original Logo keeps the four brand colors
   (#EA4335, #FBBC05, #34A853, #4285F4); Mono renders the same mark in
   one currentColor. */
const segments: ReadonlyArray<readonly [string, string]> = [
  ["#FBBC05", "M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"],
  ["#EA4335", "M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"],
  ["#34A853", "M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"],
  ["#4285F4", "M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-5.351 0-9.86-2.977-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44c11.045 0 20-8.955 20-20 0-1.341-.138-2.65-.389-3.917z"],
];

export function GoogleIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleIconProps) {
  const mono = variant !== "original";
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      {segments.map(([color, d]) => (
        <path key={color} fill={mono ? "currentColor" : color} stroke="none" d={d} />
      ))}
    </svg>
  );
}
export default GoogleIcon;
