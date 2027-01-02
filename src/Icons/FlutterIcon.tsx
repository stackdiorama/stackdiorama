import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface FlutterIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Flutter logo artwork via Devicon 2.18 (MIT); trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(1.000 1.000) scale(0.17188)\"><g fill=\"#3FB6D3\"><path d=\"M12.3 64.2L76.3 0h39.4L32.1 83.6zM76.3 128h39.4L81.6 93.9l34.1-34.8H76.3L42.2 93.5z\" /></g><path fill=\"#27AACD\" d=\"M81.6 93.9l-20-20-19.4 19.6 19.4 19.6z\" /><path fill=\"#19599A\" d=\"M115.7 128L81.6 93.9l-20 19.2L76.3 128z\" /><linearGradient id=\"a-flutter-original-a\" gradientUnits=\"userSpaceOnUse\" x1=\"59.365\" y1=\"116.36\" x2=\"86.825\" y2=\"99.399\"><stop offset=\"0\" stop-color=\"#1b4e94\" /><stop offset=\".63\" stop-color=\"#1a5497\" /><stop offset=\"1\" stop-color=\"#195a9b\" /></linearGradient><path fill=\"url(#a-flutter-original-a)\" d=\"M61.6 113.1l30.8-8.4-10.8-10.8z\" /></g>";
const monoArtwork = "<g transform=\"translate(1.000 1.000) scale(0.17188)\"><g fill=\"currentColor\"><path d=\"M12.3 64.2L76.3 0h39.4L32.1 83.6zM76.3 128h39.4L81.6 93.9l34.1-34.8H76.3L42.2 93.5z\" fill=\"currentColor\" fill-opacity=\"0.58\" /></g><path fill=\"currentColor\" d=\"M81.6 93.9l-20-20-19.4 19.6 19.4 19.6z\" fill-opacity=\"0.63\" /><path fill=\"currentColor\" d=\"M115.7 128L81.6 93.9l-20 19.2L76.3 128z\" fill-opacity=\"0.83\" /><path fill=\"currentColor\" d=\"M61.6 113.1l30.8-8.4-10.8-10.8z\" fill-opacity=\"0.84\" /></g>";

export function FlutterIcon({ size = 24, width, height, variant = "mono", ...props }: FlutterIconProps) {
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
export default FlutterIcon;
