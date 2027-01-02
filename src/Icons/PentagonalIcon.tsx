import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface PentagonalIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Pentagonal logo artwork from the owner's Pentagonal site favicon. */
export function PentagonalIcon({ size = 24, width, height, variant = "mono", ...props }: PentagonalIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const mono = variant !== "original";
  const fill = (name: string) => mono ? "currentColor" : `url(#${id}-${name})`;
  const shade = mono ? "currentColor" : `url(#${id}-shade)`;
  return (
    <svg viewBox="0 0 460 460" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      {mono ? null : (
        <defs>
          <linearGradient id={`${id}-top`} x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0" stopColor="#3a6a7b" /><stop offset="0.7" stopColor="#386374" /><stop offset="1" stopColor="#2c5262" />
          </linearGradient>
          <linearGradient id={`${id}-tr`} x1="0.3" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#3d7585" /><stop offset="0.75" stopColor="#3b7384" /><stop offset="1" stopColor="#2a5565" />
          </linearGradient>
          <linearGradient id={`${id}-right`} x1="0.1" y1="0.1" x2="0.9" y2="0.9">
            <stop offset="0" stopColor="#43808e" /><stop offset="0.65" stopColor="#417d8b" /><stop offset="1" stopColor="#2b5766" />
          </linearGradient>
          <linearGradient id={`${id}-bottom`} x1="0.9" y1="0.35" x2="0.05" y2="0.95">
            <stop offset="0" stopColor="#48898f" /><stop offset="0.7" stopColor="#46888f" /><stop offset="1" stopColor="#3c7479" />
          </linearGradient>
          <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0.6" stopColor="#1f4553" stopOpacity="0" /><stop offset="1" stopColor="#1f4553" stopOpacity="0.55" />
          </linearGradient>
        </defs>
      )}
      <polygon points="23,183 230,33 278,183" fill={fill("top")} opacity={mono ? 0.72 : undefined} />
      <polygon points="230,33 437,183 309,275 278,183" fill={fill("tr")} opacity={mono ? 0.86 : undefined} />
      <polygon points="437,183 358,427 230,333 309,275" fill={fill("right")} />
      <polygon points="437,183 358,427 230,333 309,275" fill={shade} opacity={mono ? 0.18 : undefined} />
      <polygon points="23,183 358,427 102,427" fill={fill("bottom")} opacity={mono ? 0.58 : undefined} />
    </svg>
  );
}
export default PentagonalIcon;
