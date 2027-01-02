import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface HaskellIconProps extends IconProps {
  variant?: "mono" | "original";
}

const originalArtwork = "<g transform=\"scale(0.1875)\" fill=\"#000\"><path fill=\"#463B63\" d=\"M0 110.2L30.1 65 0 19.9h22.6L52.7 65l-30.1 45.1H0z\"/><path fill=\"#5E5187\" d=\"M30.1 110.2L60.2 65 30.1 19.9h22.6l60.2 90.3H90.4L71.5 81.9l-18.8 28.2H30.1z\"/><path fill=\"#904F8C\" d=\"M102.9 83.8l-10-15.1H128v15.1h-25.1zM87.8 61.3l-10-15.1H128v15.1H87.8z\"/></g>";
const monoArtwork = "<g transform=\"scale(0.1875)\" fill=\"currentColor\"><path fill=\"currentColor\" fill-opacity=\"0.87\" d=\"M0 110.2L30.1 65 0 19.9h22.6L52.7 65l-30.1 45.1H0z\"/><path fill=\"currentColor\" fill-opacity=\"0.78\" d=\"M30.1 110.2L60.2 65 30.1 19.9h22.6l60.2 90.3H90.4L71.5 81.9l-18.8 28.2H30.1z\"/><path fill=\"currentColor\" fill-opacity=\"0.74\" d=\"M102.9 83.8l-10-15.1H128v15.1h-25.1zM87.8 61.3l-10-15.1H128v15.1H87.8z\"/></g>";

export function HaskellIcon({ size = 24, width, height, variant = "mono", ...props }: HaskellIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default HaskellIcon;
