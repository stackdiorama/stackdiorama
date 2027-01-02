import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MarkdownIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Real Markdown logo artwork (Simple Icons, viewBox 0 0 24 24). */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z\"/>";

export function MarkdownIcon({ size = 24, width, height, variant = "mono", style, ...props }: MarkdownIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#000000", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default MarkdownIcon;
