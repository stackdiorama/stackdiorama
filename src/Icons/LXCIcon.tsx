import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface LXCIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const LXCIconAliases: readonly string[] = ["lxc", "linux containers"];

/* LXC official artwork: https://commons.wikimedia.org/wiki/File:Linux_Containers_logo.svg
   License/trademark: Public domain file; LXC trademark of its owner. Tight viewBox 8.39 9.53 318.68 300.01; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"8.39 9.53 318.68 300.01\" preserveAspectRatio=\"xMidYMid meet\"><g stroke=\"white\" stroke-width=\"1.5\"><g transform=\"rotate(30) skewX(30)\"><rect x=\"110\" y=\"-72\" width=\"175\" height=\"75\" fill=\"#333333\" transform=\"skewX(-50)\"/><rect x=\"110\" y=\"3\" width=\"87.5\" height=\"75\" fill=\"#CDCDCD\" transform=\"skewX(-50)\"/><rect x=\"16.5\" y=\"78.9\" width=\"87.5\" height=\"25\" fill=\"#CDCDCD\" /><rect x=\"16.5\" y=\"104.5\" width=\"175\" height=\"25\" fill=\"#888888\" /><rect x=\"16.5\" y=\"130\" width=\"175\" height=\"50\" fill=\"#DD4814\" /><rect x=\"104\" y=\"166\" width=\"89.5\" height=\"25\" fill=\"#CDCDCD\" transform=\"skewY(-40)\"/><rect x=\"228.3\" y=\"29.5\" width=\"87.5\" height=\"75\" fill=\"#888888\" transform=\"skewX(-50)\"/><rect x=\"191.8\" y=\"266\" width=\"89.5\" height=\"25\" fill=\"#888888\" transform=\"skewY(-40)\"/><rect x=\"192\" y=\"291\" width=\"179.5\" height=\"50\" fill=\"#DD4814\" transform=\"skewY(-40)\"/><rect x=\"282.3\" y=\"240\" width=\"89.1\" height=\"50\" fill=\"#333333\" transform=\"skewY(-40)\"/><rect x=\"194\" y=\"3.7\" width=\"87.5\" height=\"25\" fill=\"#333333\" /></g><line x1=\"93\" y1=\"57\" x2=\"93\" y2=\"88\" /><line x1=\"169\" y1=\"131\" x2=\"92\" y2=\"88\" /><line x1=\"92\" y1=\"88\" x2=\"14\" y2=\"128\" /></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"8.39 9.53 318.68 300.01\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><g stroke=\"var(--stackdiorama-surface, #ffffff)\" stroke-width=\"1.5\"><g transform=\"rotate(30) skewX(30)\"><rect x=\"110\" y=\"-72\" width=\"175\" height=\"75\" fill=\"currentColor\" fill-opacity=\"1.00\" transform=\"skewX(-50)\"/><rect x=\"110\" y=\"3\" width=\"87.5\" height=\"75\" fill=\"currentColor\" fill-opacity=\"0.45\" transform=\"skewX(-50)\"/><rect x=\"16.5\" y=\"78.9\" width=\"87.5\" height=\"25\" fill=\"currentColor\" fill-opacity=\"0.45\" /><rect x=\"16.5\" y=\"104.5\" width=\"175\" height=\"25\" fill=\"currentColor\" fill-opacity=\"0.70\" /><rect x=\"16.5\" y=\"130\" width=\"175\" height=\"50\" fill=\"currentColor\" fill-opacity=\"0.83\" /><rect x=\"104\" y=\"166\" width=\"89.5\" height=\"25\" fill=\"currentColor\" fill-opacity=\"0.45\" transform=\"skewY(-40)\"/><rect x=\"228.3\" y=\"29.5\" width=\"87.5\" height=\"75\" fill=\"currentColor\" fill-opacity=\"0.70\" transform=\"skewX(-50)\"/><rect x=\"191.8\" y=\"266\" width=\"89.5\" height=\"25\" fill=\"currentColor\" fill-opacity=\"0.70\" transform=\"skewY(-40)\"/><rect x=\"192\" y=\"291\" width=\"179.5\" height=\"50\" fill=\"currentColor\" fill-opacity=\"0.83\" transform=\"skewY(-40)\"/><rect x=\"282.3\" y=\"240\" width=\"89.1\" height=\"50\" fill=\"currentColor\" fill-opacity=\"1.00\" transform=\"skewY(-40)\"/><rect x=\"194\" y=\"3.7\" width=\"87.5\" height=\"25\" fill=\"currentColor\" fill-opacity=\"1.00\" /></g><line x1=\"93\" y1=\"57\" x2=\"93\" y2=\"88\" /><line x1=\"169\" y1=\"131\" x2=\"92\" y2=\"88\" /><line x1=\"92\" y1=\"88\" x2=\"14\" y2=\"128\" /></g></svg>";

export function LXCIcon({ size = 24, width, height, variant = "mono", style, ...props }: LXCIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#333333", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default LXCIcon;
