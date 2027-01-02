import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface RazerIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Razer artwork: Wikimedia Commons file "Razer wordmark.svg"
   (public domain text logo; the Razer trademark remains with
   its owner). Source: https://commons.wikimedia.org/wiki/File:Razer_wordmark.svg
   Original keeps the real brand colors and the wide aspect ratio with a
   tight viewBox. Mono keeps the same geometry in one currentColor, with
   white details knocked out to the surface. */
const artwork = "<g transform=\"translate(14.983,-144.4)\"><g transform=\"translate(.13229,-.13229)\"><polygon transform=\"matrix(.26458,0,0,.26458,-14.983,144.66)\" points=\"132.44,0 132.44,3.47 152.51,3.47 154.51,0 \" fill=\"#00ff00\"/><polygon transform=\"matrix(.26458,0,0,.26458,-14.983,144.66)\" points=\"132.44,14.03 132.44,17.5 152.51,17.5 154.51,14.03 \" fill=\"#00ff00\"/><polygon transform=\"matrix(.26458,0,0,.26458,-14.983,144.66)\" points=\"132.44,28.06 132.44,31.53 152.51,31.53 154.51,28.06 \" fill=\"#00ff00\"/><path d=\"m 37.579526,147.24583 v -0.52916 a 2.0558125,2.0558125 0 0 0 -2.055812,-2.05582 h -3.786188 v 8.34496 h 0.918105 v -3.70416 h 1.719791 l 2.143125,3.70416 h 1.058334 l -2.143125,-3.70416 h 0.08731 a 2.0558125,2.0558125 0 0 0 2.058458,-2.05582 z m -4.923895,-1.66687 h 2.868083 a 1.1403542,1.1403542 0 0 1 1.137708,1.13771 v 0.52916 a 1.1403542,1.1403542 0 0 1 -1.137708,1.13771 h -2.868083 z\" fill=\"#00ff00\" stroke-width=\".26458\"/><path d=\"m -9.1405981,147.24583 v -0.52916 a 2.0558125,2.0558125 0 0 0 -2.0558129,-2.05582 h -3.786187 v 8.34496 h 0.918104 v -3.70416 h 1.727729 l 2.143125,3.70416 h 1.0583336 l -2.1431246,-3.70416 h 0.08731 a 2.0558125,2.0558125 0 0 0 2.0505209,-2.05582 z m -4.9238959,-1.66687 h 2.868083 a 1.1403542,1.1403542 0 0 1 1.137709,1.13771 v 0.52916 a 1.1403542,1.1403542 0 0 1 -1.137709,1.13771 h -2.868083 z\" fill=\"#00ff00\" stroke-width=\".26458\"/><polygon transform=\"matrix(.26458,0,0,.26458,-14.983,144.66)\" points=\"55.13,9.26 64.13,31.53 67.87,31.53 57,4.63 55.13,0 53.26,4.63 42.39,31.53 46.13,31.53 \" fill=\"#00ff00\"/><path d=\"m 38.312422,144.66085 h 0.584729 v 0.11642 h -0.224896 v 0.69321 h -0.132291 v -0.69321 h -0.227542 z\" fill=\"#00ff00\" stroke-width=\".26458\"/><path d=\"m 39.122047,144.6635 h 0.224896 l 0.174625,0.63235 0.179917,-0.63235 h 0.227541 v 0.80698 H 39.79938 v -0.66411 h -0.01323 l -0.1905,0.63236 h -0.134937 l -0.203729,-0.63236 v 0 0.66411 h -0.129646 z\" fill=\"#00ff00\" stroke-width=\".26458\"/><polygon transform=\"matrix(.26458,0,0,.26458,-14.983,144.66)\" points=\"88.29,0 88.29,3.47 104.5,3.47 90.3,28.06 88.29,31.53 92.3,31.53 108.49,31.53 110.49,28.06 94.3,28.06 108.5,3.47 110.5,0 106.5,0 \" fill=\"#00ff00\"/><polygon transform=\"matrix(.26458,0,0,.26458,-14.983,144.66)\" points=\"132.44,0 132.44,3.47 152.51,3.47 154.51,0 \" fill=\"#00ff00\"/><polygon transform=\"matrix(.26458,0,0,.26458,-14.983,144.66)\" points=\"132.44,14.03 132.44,17.5 152.51,17.5 154.51,14.03 \" fill=\"#00ff00\"/><polygon transform=\"matrix(.26458,0,0,.26458,-14.983,144.66)\" points=\"132.44,28.06 132.44,31.53 152.51,31.53 154.51,28.06 \" fill=\"#00ff00\"/><path d=\"M 37.579526,147.24583\" fill=\"#00ff00\" stroke-width=\".26458\"/><path d=\"M -9.1405981,147.24583\" fill=\"#00ff00\" stroke-width=\".26458\"/><polygon transform=\"matrix(.26458,0,0,.26458,-14.983,144.66)\" points=\"55.13,9.26 64.13,31.53 67.87,31.53 57,4.63 55.13,0 53.26,4.63 42.39,31.53 46.13,31.53 \" fill=\"#00ff00\"/><path d=\"\" fill=\"#00ff00\" stroke-width=\".26458\"/><path d=\"\" fill=\"#00ff00\" stroke-width=\".26458\"/></g></g>";

export function RazerIcon({ size = 24, width, height, variant = "mono", style, ...props }: RazerIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="-0.331 -0.352 55.838 9.313" width={width ?? (typeof size === "number" ? size * 4.0 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#000000" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default RazerIcon;
