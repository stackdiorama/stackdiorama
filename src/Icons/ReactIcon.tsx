import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ReactIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official React logo geometry (Wikimedia React-icon.svg), centered in the 24 box.
   Mono renders one currentColor; Original Logo uses the brand artwork. */
const monoArtwork = "<g transform=\"translate(12 12)\"><circle cx=\"0\" cy=\"0\" r=\"2.05\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\" fill=\"none\"><ellipse rx=\"11\" ry=\"4.2\"/><ellipse rx=\"11\" ry=\"4.2\" transform=\"rotate(60)\"/><ellipse rx=\"11\" ry=\"4.2\" transform=\"rotate(120)\"/></g></g>";
const originalArtwork = "<g transform=\"translate(12 12)\"><circle cx=\"0\" cy=\"0\" r=\"2.05\" fill=\"#61DAFB\"/><g stroke=\"#61DAFB\" stroke-width=\"1\" fill=\"none\"><ellipse rx=\"11\" ry=\"4.2\"/><ellipse rx=\"11\" ry=\"4.2\" transform=\"rotate(60)\"/><ellipse rx=\"11\" ry=\"4.2\" transform=\"rotate(120)\"/></g></g>";

export function ReactIcon({ size = 24, width, height, variant = "mono", style, ...props }: ReactIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default ReactIcon;
