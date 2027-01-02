import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface IterableIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Iterable favicon (iterable.com): stacked dark layers. Mono is one currentColor. */
export function IterableIcon({ size = 24, width, height, variant = "mono", ...props }: IterableIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <g fill={original ? "#160F29" : "currentColor"}>
        <path d="M4 5.2h16l-3.2 3H7.2Z" />
        <path d="M6.4 10.4h11.2l-2.6 2.6H9Z" />
        <path d="M8.6 15.4h6.8l-2 2.2H10.6Z" />
        <path d="M10.8 20h2.4l-1.2 1.4Z" />
      </g>
    </svg>
  );
}
export default IterableIcon;
