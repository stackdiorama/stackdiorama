import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface PosteoIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Posteo favicon (posteo.de): white P and orange dot on the brand green circle. Mono circle is currentColor with a surface-gap P. */
export function PosteoIcon({ size = 24, width, height, variant = "mono", ...props }: PosteoIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="10.2" fill={original ? "#A9D158" : "currentColor"} />
      <path fill={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} d="M8.4 18V6.4h4.6c2.4 0 4 1.4 4 3.6s-1.6 3.6-4 3.6h-1.9V18Zm2.7-6.8h1.8c1 0 1.6-.6 1.6-1.5s-.6-1.5-1.6-1.5h-1.8Z" />
      <circle cx="16.8" cy="16.8" r="1.7" fill={original ? "#F26522" : "currentColor"} fillOpacity={original ? 1 : 0.55} />
    </svg>
  );
}
export default PosteoIcon;
