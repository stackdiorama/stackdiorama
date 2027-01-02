import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface YamlIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Real YAML logo artwork (Simple Icons, viewBox 0 0 24 24). */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"m0 .97 4.111 6.453v4.09h2.638v-4.09L11.053.969H8.214L5.58 5.125 2.965.969Zm12.093.024-4.47 10.544h2.114l.97-2.345h4.775l.804 2.345h2.26L14.255.994Zm1.133 2.225 1.463 3.87h-3.096zm3.06 9.475v10.29H24v-2.199h-5.454v-8.091zm-12.175.002v10.335h2.217v-7.129l2.32 4.792h1.746l2.4-4.96v7.295h2.127V12.696h-2.904L9.44 17.37l-2.455-4.674Z\"/>";

export function YamlIcon({ size = 24, width, height, variant = "mono", style, ...props }: YamlIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#CB171E", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default YamlIcon;
