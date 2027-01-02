import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface StackdioIconProps extends IconProps {
  variant?: "mono" | "original";
}

export function StackdioIcon({
  size = 24,
  width,
  height,
  variant = "mono",
  ...props
}: StackdioIconProps) {
  const mono = variant !== "original";
  return (
    <svg
      viewBox="-58 0 828 828"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      {...safeIconProps(props)}
    >
      <path
        fill={mono ? "currentColor" : "#ffc145"}
        opacity={mono ? 0.45 : undefined}
        d="m711 565-86-49-87 49 36 25-219 126-218-124 33-23-88-50-80 42-2 66 355 200 355-201Z"
      />
      <path
        fill={mono ? "currentColor" : "#ff8a47"}
        opacity={mono ? 0.7 : undefined}
        d="m711 386-89-50-89 51 46 28-226 128-222-127 44-28-88-50-86 48-1 63 78 50 276 154 356-204Z"
      />
      <path
        fill={mono ? "currentColor" : "#ff5a5f"}
        d="M360 0 162 110l-1 57 52 29 146-82 207 122-211 123L49 180 0 208l2 60 351 201 358-205v-60Z"
      />
      <path
        fill={mono ? "currentColor" : "#ff8a47"}
        opacity={mono ? 0.7 : undefined}
        d="m214 256 88 52 54-29 54 29 90-51-142-82Z"
      />
    </svg>
  );
}

export default StackdioIcon;
