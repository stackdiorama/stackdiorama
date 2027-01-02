import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface PostmarkIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Postmark favicon (postmarkapp.com): black serif P on the brand yellow tile. Mono tile is currentColor with a surface-gap P. */
export function PostmarkIcon({ size = 24, width, height, variant = "mono", ...props }: PostmarkIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="2" fill={original ? "#FFDE00" : "currentColor"} />
      <path fill={original ? "#000000" : "var(--stackdiorama-surface, #ffffff)"} d="M8.2 18.6V5.4h4.9c2.5 0 4.1 1.5 4.1 3.8s-1.6 3.8-4.1 3.8h-2.2v5.6Zm2.7-7.7h2c1.1 0 1.8-.7 1.8-1.7s-.7-1.7-1.8-1.7h-2Z" />
      <path fill={original ? "#000000" : "var(--stackdiorama-surface, #ffffff)"} d="M7.2 18.6h4v1.2h-4zM7.2 4.2h4v1.2h-4z" />
    </svg>
  );
}
export default PostmarkIcon;
