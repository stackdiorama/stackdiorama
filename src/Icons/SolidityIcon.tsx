import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface SolidityIconProps extends IconProps {
  variant?: "mono" | "original";
}

const originalArtwork = "<g transform=\"scale(0.1875)\" fill=\"#000\"><path d=\"M84.466 0L63.887 36.578H22.756L43.321 0z\" opacity=\".45\"/><path d=\"M63.887 36.576h41.145L84.468 0H43.323z\" opacity=\".6\"/><path d=\"M43.323 73.138l20.565-36.562L43.323 0 22.759 36.576z\" opacity=\".8\"/><path d=\"M43.521 128L64.1 91.424h41.145L84.666 128z\" opacity=\".45\"/><path d=\"M64.1 91.426H22.955l20.564 36.575h41.145z\" opacity=\".6\"/><path d=\"M84.666 54.864L64.102 91.426l20.564 36.575 20.579-36.575z\" opacity=\".8\"/></g>";
const monoArtwork = "<g transform=\"scale(0.1875)\" fill=\"currentColor\"><path d=\"M84.466 0L63.887 36.578H22.756L43.321 0z\" opacity=\".45\"/><path d=\"M63.887 36.576h41.145L84.468 0H43.323z\" opacity=\".6\"/><path d=\"M43.323 73.138l20.565-36.562L43.323 0 22.759 36.576z\" opacity=\".8\"/><path d=\"M43.521 128L64.1 91.424h41.145L84.666 128z\" opacity=\".45\"/><path d=\"M64.1 91.426H22.955l20.564 36.575h41.145z\" opacity=\".6\"/><path d=\"M84.666 54.864L64.102 91.426l20.564 36.575 20.579-36.575z\" opacity=\".8\"/></g>";

export function SolidityIcon({ size = 24, width, height, variant = "mono", ...props }: SolidityIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default SolidityIcon;
