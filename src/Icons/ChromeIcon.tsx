import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ChromeIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "Google Chrome icon (February 2022).svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 48 48\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><defs><linearGradient id=\"stackdiorama-chrome-a\" x1=\"3.22\" x2=\"44.78\" y1=\"15\" y2=\"15\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#d93025\"/><stop offset=\"1\" stop-color=\"#ea4335\"/></linearGradient><linearGradient id=\"stackdiorama-chrome-b\" x1=\"20.72\" x2=\"41.5\" y1=\"47.68\" y2=\"11.68\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#fcc934\"/><stop offset=\"1\" stop-color=\"#fbbc04\"/></linearGradient><linearGradient id=\"stackdiorama-chrome-c\" x1=\"26.6\" x2=\"5.82\" y1=\"46.5\" y2=\"10.51\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#1e8e3e\"/><stop offset=\"1\" stop-color=\"#34a853\"/></linearGradient></defs><circle cx=\"24\" cy=\"23.99\" r=\"12\" style=\"fill:#fff\"/><path d=\"M3.22 36A24 24 0 1 0 12 3.22 24 24 0 0 0 3.22 36m31.17-18A12 12 0 1 1 18 13.6 12 12 0 0 1 34.4 18\" style=\"fill:none\"/><path d=\"M24 12h20.78a24 24 0 0 0-41.56 0L13.6 30A11.99 11.99 0 0 1 24 12\" style=\"fill:url(#stackdiorama-chrome-a)\"/><circle cx=\"24\" cy=\"24\" r=\"9.5\" style=\"fill:#1a73e8\"/><path d=\"M34.4 30 24 48a24 24 0 0 0 20.78-36H24v.01a11.99 11.99 0 0 1 10.4 18\" style=\"fill:url(#stackdiorama-chrome-b)\"/><path d=\"M13.6 30 3.23 12A24 24 0 0 0 24 48l10.4-18h-.01a11.99 11.99 0 0 1-20.78 0\" style=\"fill:url(#stackdiorama-chrome-c)\"/></g></svg>";

/* Mono: same official segment geometry, one currentColor at three
   opacities (red 1, yellow 0.45, green 0.7) with surface gaps, so the
   three segments and the center stay readable at 24px in both themes.
   The generic gradient recolor collapsed every segment to one opacity. */
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 48 48\" preserveAspectRatio=\"xMidYMid meet\"><circle cx=\"24\" cy=\"24\" r=\"12\" fill=\"transparent\"/><path d=\"M24 12h20.78a24 24 0 0 0-41.56 0L13.6 30A11.99 11.99 0 0 1 24 12\" fill=\"currentColor\" stroke=\"transparent\" stroke-width=\"1.6\"/><path d=\"M34.4 30 24 48a24 24 0 0 0 20.78-36H24v.01a11.99 11.99 0 0 1 10.4 18\" fill=\"currentColor\" fill-opacity=\"0.45\" stroke=\"transparent\" stroke-width=\"1.6\"/><path d=\"M13.6 30 3.23 12A24 24 0 0 0 24 48l10.4-18h-.01a11.99 11.99 0 0 1-20.78 0\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"transparent\" stroke-width=\"1.6\"/><circle cx=\"24\" cy=\"24\" r=\"9.5\" fill=\"currentColor\" stroke=\"transparent\" stroke-width=\"1.6\"/></svg>";

export function ChromeIcon({ size = 24, width, height, variant = "mono", ...props }: ChromeIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default ChromeIcon;
