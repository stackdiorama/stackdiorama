import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface HTML5IconProps extends IconProps {
  variant?: "mono" | "original";
}

const originalArtwork = "<g transform=\"scale(0.1875)\" fill=\"#000\"><path fill=\"#E44D26\" d=\"M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z\"/><path fill=\"#F16529\" d=\"M64 116.8l36.378-10.086 8.559-95.878H64z\"/><path fill=\"#EBEBEB\" d=\"M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z\"/><path fill=\"#fff\" d=\"M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z\"/></g>";
const monoArtwork = "<mask id=\"m\" maskUnits=\"userSpaceOnUse\" x=\"0.0\" y=\"0.0\" width=\"24.0\" height=\"24.0\"><rect x=\"0.0\" y=\"0.0\" width=\"24.0\" height=\"24.0\" fill=\"#fff\"/><g transform=\"scale(0.1875)\"><path fill=\"#000\" d=\"M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z\" /><path fill=\"#000\" d=\"M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z\" /></g></mask><g mask=\"url(#m)\"><g transform=\"scale(0.1875)\" fill=\"currentColor\"><path fill=\"currentColor\" fill-opacity=\"0.7\" d=\"M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z\" /><path fill=\"currentColor\" fill-opacity=\"0.62\" d=\"M64 116.8l36.378-10.086 8.559-95.878H64z\" /></g></g>";

export function HTML5Icon({ size = 24, width, height, variant = "mono", ...props }: HTML5IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const artwork = (variant === "original" ? originalArtwork : monoArtwork)
    .replace(/id="([^"]+)"/g, `id="${uid}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${uid}-$1)`)
    .replace(/href="#([^"]+)"/g, `href="#${uid}-$1"`);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default HTML5Icon;
