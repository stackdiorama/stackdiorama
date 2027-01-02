import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface RunboxIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Runbox favicon (runbox.com): blue puzzle cube. Mono separates cube faces with opacity steps. */
export function RunboxIcon({ size = 24, width, height, variant = "mono", ...props }: RunboxIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#7FC4E8" : "currentColor"} d="M12 2.6 21 7.4 12 12.2 3 7.4Z" />
      <path fill={original ? "#4A9FD8" : "currentColor"} fillOpacity={original ? 1 : 0.55} d="M3 7.4v9.2l9 4.8v-9.2Z" />
      <path fill={original ? "#2E7CC4" : "currentColor"} fillOpacity={original ? 1 : 0.3} d="M21 7.4v9.2l-9 4.8v-9.2Z" />
      <path d="M7.5 5 12 7.4 16.5 5M7.5 14.6v4.6M16.5 14.6v4.6" fill="none" stroke={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
export default RunboxIcon;
