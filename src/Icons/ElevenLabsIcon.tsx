import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ElevenLabsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* ElevenLabs bars from the official icon.
   Source: https://elevenlabs.io/icon.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><clipPath id=\"stackdiorama-elevenlabsicon-clip0_470_2\"><rect width=\"500\" height=\"500\" fill=\"white\" /></clipPath></defs><g clip-path=\"url(#stackdiorama-elevenlabsicon-clip0_470_2)\"><path d=\"M314 355H271V145H314V355Z\" fill=\"black\" /><path d=\"M229 355H186V145H229V355Z\" fill=\"black\" /></g>";
const monoArtwork = "<defs><clipPath id=\"stackdiorama-elevenlabsicon-clip0_470_2\"><rect width=\"500\" height=\"500\" fill=\"white\" /></clipPath></defs><g clip-path=\"url(#stackdiorama-elevenlabsicon-clip0_470_2)\"><path d=\"M314 355H271V145H314V355Z\" fill=\"currentColor\" /><path d=\"M229 355H186V145H229V355Z\" fill=\"currentColor\" /></g>";

export function ElevenLabsIcon({ size = 24, width, height, variant = "mono", ...props }: ElevenLabsIconProps) {
  return (
    <svg viewBox="0 0 500 500" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default ElevenLabsIcon;
