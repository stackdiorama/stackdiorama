import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface LXDIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const LXDIconAliases: readonly string[] = ["lxd", "canonical lxd"];

/* LXD official artwork: https://en.wikipedia.org/wiki/File:LXD_website_logo.svg
   License/trademark: Fair use file; LXD trademark of its owner. Tight viewBox -7.84 -7.84 538.69 243.69; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-7.84 -7.84 538.69 243.69\" preserveAspectRatio=\"xMidYMid meet\"><g><g transform=\"translate(244.4 66)\"><use href=\"#lxdicon-a\"/><use href=\"#lxdicon-b\"/><use href=\"#lxdicon-c\"/></g><g><g transform=\"translate(3348 2277)\"><use href=\"#lxdicon-d\" transform=\"translate(-3347 -2277)\" fill=\"#FFF\"/><mask id=\"lxdicon-e\"><use href=\"#lxdicon-d\" fill=\"#fff\" transform=\"translate(-3347 -2277)\"/></mask><g mask=\"url(#lxdicon-e)\"><use href=\"#lxdicon-f\" transform=\"translate(-3347 -2277)\" fill=\"#EDEDED\"/></g></g><use href=\"#lxdicon-g\" transform=\"translate(87.5 112)\" fill=\"#EB5757\"/><use href=\"#lxdicon-h\" transform=\"translate(0.5 111.5)\" fill=\"#2F80ED\"/><use href=\"#lxdicon-i\" transform=\"translate(0.5)\" fill=\"#71CA7F\"/></g></g><defs><path id=\"lxdicon-a\" d=\"M67.36 100 V78.72 H25.44 V0 H0 v100 h67.36 z\"/><path id=\"lxdicon-b\" d=\"M122.99 65.92 l21.28 34.08 h28.96 l-34.72 -51.04 L172.27 0 h-28.32 l-20.64 32.48 L103.15 0 h-28.64 l33.44 49.92 -34.4 50.08 h27.84 l21.6 -34.08 z\"/><path id=\"lxdicon-c\" d=\"M278.11 49.28 c0 -29.76 -20 -49.28 -55.2 -49.28 h-37.6 v100 h35.84 c36.64 0 56.96 -20 56.96 -50.72 zm-25.6 0.96 c0 20 -11.52 29.44 -29.92 29.44 h-11.84 V20.32 h10.56 c20.8 0 31.2 9.28 31.2 29.92 z\"/><path id=\"lxdicon-d\" d=\"M173 112 L86.5 227 0 112 86.5 0 173 112 z\"/><path id=\"lxdicon-f\" d=\"M86.5 227 l-0.8 0.6 0.8 1.06 0.8 -1.06 -0.8 -0.6 zM173 112 l0.8 0.6 0.46 -0.61 -0.47 -0.6 L173 112 zM86.5 0 l0.79 -0.61 -0.79 -1.02 -0.79 1.02 L86.5 0 zM0 112 l-0.79 -0.61 -0.47 0.6 0.46 0.61 L0 112 zm87.3 115.6 l86.5 -115 -1.6 -1.2 -86.5 115 1.6 1.2 zm86.49 -116.21 l-86.5 -112 L85.71 0.61 l86.5 112 1.58 -1.22 zm-88.08 -112 l-86.5 112 1.58 1.22 86.5 -112 L85.71 -0.61 zM-0.8 112.6 l86.5 115 1.6 -1.2 -86.5 -115 -1.6 1.2 z\"/><path id=\"lxdicon-g\" d=\"M0 115.5 L13.5 20 l73 -20 L0 115.5 z\"/><path id=\"lxdicon-h\" d=\"M100.5 20.5 L0 0 l87 116 13.5 -95.5 z\"/><path id=\"lxdicon-i\" d=\"M0 111.5 L100.5 132 87 0 0 111.5 z\"/></defs></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-7.84 -7.84 538.69 243.69\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><g><g transform=\"translate(244.4 66)\"><use href=\"#lxdicon-a\"/><use href=\"#lxdicon-b\"/><use href=\"#lxdicon-c\"/></g><g><g transform=\"translate(3348 2277)\"><use href=\"#lxdicon-d\" transform=\"translate(-3347 -2277)\" fill=\"var(--stackdiorama-surface, #ffffff)\"/><mask id=\"lxdicon-e\"><use href=\"#lxdicon-d\" fill=\"var(--stackdiorama-surface, #ffffff)\" transform=\"translate(-3347 -2277)\"/></mask><g mask=\"url(#lxdicon-e)\"><use href=\"#lxdicon-f\" transform=\"translate(-3347 -2277)\" fill=\"currentColor\" fill-opacity=\"0.45\"/></g></g><use href=\"#lxdicon-g\" transform=\"translate(87.5 112)\" fill=\"currentColor\" fill-opacity=\"1.00\"/><use href=\"#lxdicon-h\" transform=\"translate(0.5 111.5)\" fill=\"currentColor\" fill-opacity=\"1.00\"/><use href=\"#lxdicon-i\" transform=\"translate(0.5)\" fill=\"currentColor\" fill-opacity=\"0.73\"/></g></g><defs><path id=\"lxdicon-a\" d=\"M67.36 100 V78.72 H25.44 V0 H0 v100 h67.36 z\"/><path id=\"lxdicon-b\" d=\"M122.99 65.92 l21.28 34.08 h28.96 l-34.72 -51.04 L172.27 0 h-28.32 l-20.64 32.48 L103.15 0 h-28.64 l33.44 49.92 -34.4 50.08 h27.84 l21.6 -34.08 z\"/><path id=\"lxdicon-c\" d=\"M278.11 49.28 c0 -29.76 -20 -49.28 -55.2 -49.28 h-37.6 v100 h35.84 c36.64 0 56.96 -20 56.96 -50.72 zm-25.6 0.96 c0 20 -11.52 29.44 -29.92 29.44 h-11.84 V20.32 h10.56 c20.8 0 31.2 9.28 31.2 29.92 z\"/><path id=\"lxdicon-d\" d=\"M173 112 L86.5 227 0 112 86.5 0 173 112 z\"/><path id=\"lxdicon-f\" d=\"M86.5 227 l-0.8 0.6 0.8 1.06 0.8 -1.06 -0.8 -0.6 zM173 112 l0.8 0.6 0.46 -0.61 -0.47 -0.6 L173 112 zM86.5 0 l0.79 -0.61 -0.79 -1.02 -0.79 1.02 L86.5 0 zM0 112 l-0.79 -0.61 -0.47 0.6 0.46 0.61 L0 112 zm87.3 115.6 l86.5 -115 -1.6 -1.2 -86.5 115 1.6 1.2 zm86.49 -116.21 l-86.5 -112 L85.71 0.61 l86.5 112 1.58 -1.22 zm-88.08 -112 l-86.5 112 1.58 1.22 86.5 -112 L85.71 -0.61 zM-0.8 112.6 l86.5 115 1.6 -1.2 -86.5 -115 -1.6 1.2 z\"/><path id=\"lxdicon-g\" d=\"M0 115.5 L13.5 20 l73 -20 L0 115.5 z\"/><path id=\"lxdicon-h\" d=\"M100.5 20.5 L0 0 l87 116 13.5 -95.5 z\"/><path id=\"lxdicon-i\" d=\"M0 111.5 L100.5 132 87 0 0 111.5 z\"/></defs></svg>";

export function LXDIcon({ size = 24, width, height, variant = "mono", style, ...props }: LXDIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#EDEDED", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default LXDIcon;
