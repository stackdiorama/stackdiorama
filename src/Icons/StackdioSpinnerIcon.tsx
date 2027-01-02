import { safeIconProps } from "./SafeIconProps";
import { UseSpinnerMotion } from "./UseSpinnerMotion";
import type { LoadingIconProps } from "./UseSpinnerMotion";

export interface StackdioSpinnerIconProps extends LoadingIconProps {
  variant?: "mono" | "original";
}

// The Stackdio layers stacking and lifting one after another.
export function StackdioSpinnerIcon({ size, width, height, animated, variant = "mono", ...props }: StackdioSpinnerIconProps) {
  const motion = UseSpinnerMotion(animated);
  const layers = [
    { d: "M12 3.2 20.5 7.8 12 12.4 3.5 7.8Z", color: "#ff5a5f", opacity: 1, begin: "0s" },
    { d: "M3.5 11.4 12 16l8.5-4.6v2.8L12 18.8l-8.5-4.6Z", color: "#ff8a47", opacity: 0.72, begin: "-.18s" },
    { d: "M3.5 16.6 12 21.2l8.5-4.6v2.4L12 23.6l-8.5-4.6Z", color: "#ffc145", opacity: 0.45, begin: "-.36s" },
  ];
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" aria-hidden="true" {...safeIconProps(props)} preserveAspectRatio="xMidYMid meet">
      {layers.map((layer) => (
        <path key={layer.d} d={layer.d} fill={variant === "original" ? layer.color : "currentColor"} opacity={variant === "original" ? undefined : layer.opacity}>
          {motion && (
            <animateTransform attributeName="transform" type="translate" values="0 0;0 -1.7;0 0" dur="1.1s" begin={layer.begin} repeatCount="indefinite" />
          )}
        </path>
      ))}
    </svg>
  );
}
export default StackdioSpinnerIcon;
