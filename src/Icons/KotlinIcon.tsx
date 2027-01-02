import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface KotlinIconProps extends IconProps {
  variant?: "mono" | "original";
}

const originalArtwork = "<g transform=\"scale(0.1875)\" fill=\"#000\"><defs> <linearGradient id=\"stackdiorama-kotlin-a\" x1=\"500.003\" x2=\"-.097\" y1=\"579.106\" y2=\"1079.206\" gradientTransform=\"translate(15.534 -96.774) scale(.1939)\" gradientUnits=\"userSpaceOnUse\"> <stop offset=\".003\" stop-color=\"#e44857\"/> <stop offset=\".469\" stop-color=\"#c711e1\"/> <stop offset=\"1\" stop-color=\"#7f52ff\"/> </linearGradient> </defs> <path fill=\"url(#stackdiorama-kotlin-a)\" d=\"M112.484 112.484H15.516V15.516h96.968L64 64Zm0 0\"/></g>";
const monoArtwork = "<g transform=\"scale(0.1875)\" fill=\"currentColor\"> <path fill=\"currentColor\" d=\"M112.484 112.484H15.516V15.516h96.968L64 64Zm0 0\"/></g>";

export function KotlinIcon({ size = 24, width, height, variant = "mono", ...props }: KotlinIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default KotlinIcon;
