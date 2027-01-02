import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface FSharpIconProps extends IconProps {
  variant?: "mono" | "original";
}

const originalArtwork = "<g transform=\"scale(0.1875)\" fill=\"#000\"><path fill=\"#378BBA\" d=\"M0 64.5L60.7 3.8v30.4L30.4 64.5l30.4 30.4v30.4L0 64.5z\"/><path fill=\"#378BBA\" d=\"M39.1 64.5l21.7-21.7v43.4L39.1 64.5z\"/><path fill=\"#30B9DB\" d=\"M128 64.5L65.1 3.8v30.4l30.4 30.4-30.4 30.3v30.4L128 64.5z\"/></g>";
const monoArtwork = "<g transform=\"scale(0.1875)\" fill=\"currentColor\"><path fill=\"currentColor\" fill-opacity=\"0.63\" d=\"M0 64.5L60.7 3.8v30.4L30.4 64.5l30.4 30.4v30.4L0 64.5z\"/><path fill=\"currentColor\" fill-opacity=\"0.63\" d=\"M39.1 64.5l21.7-21.7v43.4L39.1 64.5z\"/><path fill=\"currentColor\" fill-opacity=\"0.5\" d=\"M128 64.5L65.1 3.8v30.4l30.4 30.4-30.4 30.3v30.4L128 64.5z\"/></g>";

export function FSharpIcon({ size = 24, width, height, variant = "mono", ...props }: FSharpIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default FSharpIcon;
