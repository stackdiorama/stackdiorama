import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface BeehiivIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official beehiiv favicon (beehiiv.com): white hive on the purple-pink gradient circle. Mono circle is currentColor with a surface-gap hive. */
export function BeehiivIcon({ size = 24, width, height, variant = "mono", ...props }: BeehiivIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <defs><linearGradient id="stackdiorama-beehiiv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7B2FF7" /><stop offset="1" stopColor="#F107A3" /></linearGradient></defs>
      <circle cx="12" cy="12" r="10.2" fill={original ? "url(#stackdiorama-beehiiv)" : "currentColor"} />
      <g fill={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"}>
        <rect x="8.6" y="6.2" width="6.8" height="2.2" rx="1.1" />
        <rect x="7.2" y="9.6" width="9.6" height="2.2" rx="1.1" />
        <path d="M7.2 13h3v4.4H7.8a.6.6 0 0 1-.6-.6Zm6.6 0h3v3.8a.6.6 0 0 1-.6.6h-2.4Z" />
      </g>
    </svg>
  );
}
export default BeehiivIcon;
