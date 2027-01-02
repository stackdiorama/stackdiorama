import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface PikaIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Pika head silhouette from the official icon, in black.
   Source: https://pika.art/icon.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<path fill=\"#000\" d=\"M7.15608 5.18217C7.00198 5.21784 6.84597 5.2555 6.68871 5.29579C-2.75981 7.69316 0.568648 16.6154 0.568648 16.6154H7.78388C7.66703 15.3952 6.83082 14.0588 4.78511 13.1472V13.0573C7.16871 13.8203 8.02641 15.1231 8.37567 16.6147H17.2766L15.8448 15.3378C16.6823 12.5969 20 11.3014 20 11.3014C19.8825 9.1029 18.8006 7.05302 15.181 5.3929L6.95019 2C7.22682 5.61619 8.45904 7.69051 11.5488 8.19918V8.28771C9.402 8.23288 7.91209 7.23469 7.15608 5.18283V5.18217Z\" />";
const monoArtwork = "<path fill=\"currentColor\" d=\"M7.15608 5.18217C7.00198 5.21784 6.84597 5.2555 6.68871 5.29579C-2.75981 7.69316 0.568648 16.6154 0.568648 16.6154H7.78388C7.66703 15.3952 6.83082 14.0588 4.78511 13.1472V13.0573C7.16871 13.8203 8.02641 15.1231 8.37567 16.6147H17.2766L15.8448 15.3378C16.6823 12.5969 20 11.3014 20 11.3014C19.8825 9.1029 18.8006 7.05302 15.181 5.3929L6.95019 2C7.22682 5.61619 8.45904 7.69051 11.5488 8.19918V8.28771C9.402 8.23288 7.91209 7.23469 7.15608 5.18283V5.18217Z\" />";

export function PikaIcon({ size = 24, width, height, variant = "mono", ...props }: PikaIconProps) {
  return (
    <svg viewBox="-1 -1.69 22 22" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default PikaIcon;
