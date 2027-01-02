import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MidiIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Real MIDI logo artwork (Simple Icons, viewBox 0 0 24 24). */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M21.775 7.517H24v8.966h-2.225zm-8.562 0h6.506c.66 0 1.045.57 1.045 1.247v6.607c0 .84-.35 1.112-1.112 1.112h-6.439v-5.696h2.225v3.505h3.135V9.54h-5.36zm-3.235 0h2.19v8.966h-2.19zM0 7.517h7.854c.66 0 1.045.57 1.045 1.247v7.72H6.708V9.774H5.427v6.708H3.438V9.775H2.191v6.708H0Z\"/>";

export function MidiIcon({ size = 24, width, height, variant = "mono", style, ...props }: MidiIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#000000", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default MidiIcon;
