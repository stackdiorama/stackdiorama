import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GithubIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M12 .3c-6.63 0-12 5.37-12 12 0 5.3 3.44 9.8 8.21 11.38 .6 .11 .82-.26 .82-.58 0-.28-.01-1.04-.01-2.04-3.34 .72-4.04-1.61-4.04-1.61C4.42 18.07 3.63 17.7 3.63 17.7c-1.09-.74 .08-.73 .08-.73 1.21 .08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78 .42-1.3 .76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31 .47-2.38 1.24-3.22-.14-.3-.54-1.52 .1-3.18 0 0 1-.32 3.3 1.23 .96-.27 1.98-.4 3-.41 1.02 .01 2.04 .14 3 .41 2.28-1.55 3.29-1.23 3.29-1.23 .65 1.65 .24 2.87 .12 3.18 .77 .84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.47 5.92 .42 .36 .81 1.1 .81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32 .21 .69 .82 .57C20.57 22.09 24 17.59 24 12.3c0-6.63-5.37-12-12-12\"/>";

/* Official GitHub Octocat mark artwork path (Simple Icons github, CC0
   path; trademark of GitHub). Mono renders one currentColor; Original
   Logo uses the brand color. */
export function GithubIcon({ size = 24, width, height, variant = "mono", style, ...props }: GithubIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#181717", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export const GitHubIcon = GithubIcon;
export type GitHubIconProps = GithubIconProps;
export default GithubIcon;
