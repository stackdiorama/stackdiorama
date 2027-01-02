import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface HerokuIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Heroku symbol artwork (Wikimedia Commons Heroku logo.svg, public domain textlogo; trademark of Salesforce). Symbol cropped from the lockup.
   Mono renders one currentColor with artwork segments kept apart by
   opacity or surface gaps; Original Logo uses the brand colors.
   Per-file tree-shakeable. */
const monoArtwork = "<g> 	<g transform=\"translate(-25.000000, -23.000000)\"> 		<g transform=\"translate(25.000000, 23.000000)\"> 			<path fill=\"currentColor\" d=\"M92.3-8H63.6c-2,0-3.6,1.6-3.6,3.6v32.8c0,2,1.6,3.6,3.6,3.6h28.7     c2,0,3.6-1.6,3.6-3.6V-4.4C95.9-6.4,94.3-8,92.3-8z M93.9,28.4c0,0.9-0.7,1.6-1.6,1.6H63.6c-0.9,0-1.6-0.7-1.6-1.6V-4.4     C62-5.3,62.7-6,63.6-6h28.7c0.9,0,1.6,0.7,1.6,1.6V28.4z M69,26l4.5-4L69,18V26z M85.2,9.8C84.4,9,82.9,8,80.4,8     c-2.7,0-5.5,0.7-7.5,1.4V-2h-4v17.3l2.8-1.3c0,0,4.6-2.1,8.6-2.1c2,0,2.5,1.1,2.5,2.1V26h4V14C86.9,13.7,86.9,11.5,85.2,9.8z      M79.9,4.5h4c1.8-2.1,2.7-4.2,3-6.5h-4C82.5,0.3,81.5,2.4,79.9,4.5z \"/> 		</g> 	</g> </g>";
const originalArtwork = "<g> 	<g transform=\"translate(-25.000000, -23.000000)\"> 		<g transform=\"translate(25.000000, 23.000000)\"> 			<path fill=\"#430098\" d=\"M92.3-8H63.6c-2,0-3.6,1.6-3.6,3.6v32.8c0,2,1.6,3.6,3.6,3.6h28.7     c2,0,3.6-1.6,3.6-3.6V-4.4C95.9-6.4,94.3-8,92.3-8z M93.9,28.4c0,0.9-0.7,1.6-1.6,1.6H63.6c-0.9,0-1.6-0.7-1.6-1.6V-4.4     C62-5.3,62.7-6,63.6-6h28.7c0.9,0,1.6,0.7,1.6,1.6V28.4z M69,26l4.5-4L69,18V26z M85.2,9.8C84.4,9,82.9,8,80.4,8     c-2.7,0-5.5,0.7-7.5,1.4V-2h-4v17.3l2.8-1.3c0,0,4.6-2.1,8.6-2.1c2,0,2.5,1.1,2.5,2.1V26h4V14C86.9,13.7,86.9,11.5,85.2,9.8z      M79.9,4.5h4c1.8-2.1,2.7-4.2,3-6.5h-4C82.5,0.3,81.5,2.4,79.9,4.5z \"/> 		</g> 	</g> </g>";

export function HerokuIcon({ size = 24, width, height, variant = "mono", style, ...props }: HerokuIconProps) {
  return (
    <svg viewBox="58 -8 44 40" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}

export default HerokuIcon;
