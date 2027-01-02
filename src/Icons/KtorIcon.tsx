import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface KtorIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Ktor logo artwork via Devicon 2.18 (MIT); trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(-2.222 -2.222) scale(0.22222)\"><defs>\n    <linearGradient id=\"a-a\" x1=\"24.941\" x2=\"52.306\" y1=\"24.941\" y2=\"52.306\" gradientTransform=\"rotate(.104) scale(1.21905)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\".296\" stop-color=\"#00afff\" />\n      <stop offset=\".694\" stop-color=\"#5282ff\" />\n      <stop offset=\"1\" stop-color=\"#945dff\" />\n    </linearGradient>\n    <linearGradient id=\"a-b\" x1=\"53.151\" x2=\"79.023\" y1=\"53.151\" y2=\"79.023\" gradientTransform=\"rotate(.104) scale(1.21905)\" gradientUnits=\"userSpaceOnUse\">\n      <stop offset=\".108\" stop-color=\"#c757bc\" />\n      <stop offset=\".173\" stop-color=\"#cd5ca9\" />\n      <stop offset=\".492\" stop-color=\"#e8744f\" />\n      <stop offset=\".716\" stop-color=\"#f88316\" />\n      <stop offset=\".823\" stop-color=\"#ff8900\" />\n    </linearGradient>\n  </defs>\n  <path fill=\"url(#a-a)\" d=\"M80.457 47.543 47.543 14.629 14.629 47.543l32.914 32.914Zm0 0\" />\n  <path fill=\"url(#a-b)\" d=\"m47.543 80.457 32.914 32.914 32.914-32.914-32.914-32.914Zm0 0\" />\n  <path d=\"M80.457 47.543H47.543v32.914h32.914Zm0 0\" />\n</g>";
const monoArtwork = "<g transform=\"translate(-2.222 -2.222) scale(0.22222)\"><defs>\n    </defs>\n  <path fill=\"currentColor\" d=\"M80.457 47.543 47.543 14.629 14.629 47.543l32.914 32.914Zm0 0\" fill-opacity=\"0.67\" />\n  <path fill=\"currentColor\" d=\"m47.543 80.457 32.914 32.914 32.914-32.914-32.914-32.914Zm0 0\" fill-opacity=\"0.65\" />\n  <path d=\"M80.457 47.543H47.543v32.914h32.914Zm0 0\" fill=\"currentColor\" />\n</g>";

export function KtorIcon({ size = 24, width, height, variant = "mono", ...props }: KtorIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const artwork = (variant === "original" ? originalArtwork : monoArtwork)
    .replace(/id="([^"]+)"/g, `id="${uid}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${uid}-$1)`);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default KtorIcon;
