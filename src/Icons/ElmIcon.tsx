import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ElmIconProps extends IconProps {
  variant?: "mono" | "original";
}

const originalArtwork = "<g transform=\"scale(0.1875)\" fill=\"#000\"><path fill=\"#efa500\" d=\"M64 60.74l25.65-25.65h-51.3L64 60.74z\"/><path fill=\"#8dd737\" d=\"M7.91 4.65l25.83 25.84h56.17L64.07 4.65H7.91zM67.263 63.993l28.08-28.08 27.951 27.953-28.08 28.079z\"/><path fill=\"#60b5cc\" d=\"M123.35 57.42V4.65H70.58l52.77 52.77z\"/><path fill=\"#34495e\" d=\"M60.74 64L4.65 7.91V120.1L60.74 64z\"/><path fill=\"#efa500\" d=\"M98.47 95.21l24.88 24.89V70.33L98.47 95.21z\"/><path fill=\"#60b5cc\" d=\"M64 67.26L7.91 123.35h112.18L64 67.26z\"/></g>";
const monoArtwork = "<g transform=\"scale(0.1875)\" fill=\"currentColor\"><path fill=\"currentColor\" fill-opacity=\"0.46\" d=\"M64 60.74l25.65-25.65h-51.3L64 60.74z\"/><path fill=\"currentColor\" fill-opacity=\"0.38\" d=\"M7.91 4.65l25.83 25.84h56.17L64.07 4.65H7.91zM67.263 63.993l28.08-28.08 27.951 27.953-28.08 28.079z\"/><path fill=\"currentColor\" fill-opacity=\"0.47\" d=\"M123.35 57.42V4.65H70.58l52.77 52.77z\"/><path fill=\"currentColor\" fill-opacity=\"0.85\" d=\"M60.74 64L4.65 7.91V120.1L60.74 64z\"/><path fill=\"currentColor\" fill-opacity=\"0.46\" d=\"M98.47 95.21l24.88 24.89V70.33L98.47 95.21z\"/><path fill=\"currentColor\" fill-opacity=\"0.47\" d=\"M64 67.26L7.91 123.35h112.18L64 67.26z\"/></g>";

export function ElmIcon({ size = 24, width, height, variant = "mono", ...props }: ElmIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default ElmIcon;
