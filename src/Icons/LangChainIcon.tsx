import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface LangChainIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* LangChain chain link on the official dark tile.
   Source: https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/698b2b26acc19233c104b1cd_logo.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<rect width=\"40\" height=\"40\" rx=\"8\" fill=\"#030710\" /><path d=\"M21.7047 21.7036L25.2779 18.1304C27.1594 16.2489 27.1594 13.1984 25.2779 11.3169C23.3964 9.43542 20.3458 9.43542 18.4643 11.3169L14.8911 14.8901\" stroke=\"#7FC8FF\" stroke-width=\"4.81555\" fill=\"none\" /><path d=\"M18.2973 18.2964L14.7241 21.8696C12.8426 23.7511 12.8426 26.8016 14.7241 28.6831C16.6056 30.5646 19.6561 30.5646 21.5376 28.6831L25.1108 25.1099\" stroke=\"#7FC8FF\" stroke-width=\"4.81555\" fill=\"none\" />";
const monoArtwork = "<defs><mask id=\"stackdiorama-langchainicon-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0.0\" y=\"0.0\" width=\"40.0\" height=\"40.0\"><rect x=\"0.0\" y=\"0.0\" width=\"40.0\" height=\"40.0\" fill=\"#ffffff\"/><path d=\"M21.7047 21.7036L25.2779 18.1304C27.1594 16.2489 27.1594 13.1984 25.2779 11.3169C23.3964 9.43542 20.3458 9.43542 18.4643 11.3169L14.8911 14.8901\" stroke=\"#000000\" stroke-width=\"4.81555\" fill=\"none\" /><path d=\"M18.2973 18.2964L14.7241 21.8696C12.8426 23.7511 12.8426 26.8016 14.7241 28.6831C16.6056 30.5646 19.6561 30.5646 21.5376 28.6831L25.1108 25.1099\" stroke=\"#000000\" stroke-width=\"4.81555\" fill=\"none\" /></mask></defs><g mask=\"url(#stackdiorama-langchainicon-mono-mask)\"><rect width=\"40\" height=\"40\" rx=\"8\" fill=\"currentColor\" /></g>";

export function LangChainIcon({ size = 24, width, height, variant = "mono", ...props }: LangChainIconProps) {
  return (
    <svg viewBox="0 0 40 40" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default LangChainIcon;
