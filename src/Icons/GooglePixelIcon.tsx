import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface GooglePixelIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Google Pixel artwork: Wikimedia Commons file "Pixel wordmark.svg"
   (public domain text logo; the Google Pixel trademark remains with
   its owner). Source: https://commons.wikimedia.org/wiki/File:Pixel_wordmark.svg
   Original keeps the real brand colors and the wide aspect ratio with a
   tight viewBox. Mono keeps the same geometry in one currentColor, with
   white details knocked out to the surface. */
const artwork = "<g transform=\"translate(8.0965,-94.556)\"><g fill=\"#888888\" stroke-width=\".58196\"><path d=\"m -5.7596606,105.57927 v 7.366 h -2.3368 V 94.758867 h 6.1975999 q 2.3622,0 4.0132,1.5748 1.6764,1.5748 1.6764,3.835403 0,2.3114 -1.6764,3.8608 -1.6256,1.5494 -4.0132,1.5494 z m 0,-8.585203 v 6.350003 h 3.9115999 q 1.39700001,0 2.3114,-0.9398 0.9398,-0.9398 0.9398,-2.2352 0,-1.270003 -0.9398,-2.209803 -0.91439999,-0.9652 -2.3114,-0.9652 z\" fill=\"#888888\" stroke-width=\".58196\"/><path d=\"m 8.856849,96.206667 q 0,0.6858 -0.4826,1.1684 -0.4826,0.4826 -1.1684,0.4826 -0.6858,0 -1.1684,-0.4826 -0.4826,-0.4826 -0.4826,-1.1684 0,-0.6858 0.4826,-1.1684 0.4826,-0.4826 1.1684,-0.4826 0.6858,0 1.1684,0.4826 0.4826,0.4826 0.4826,1.1684 z m -0.4826,4.292603 v 12.446 h -2.3368 v -12.446 z\" fill=\"#888888\" stroke-width=\".58196\"/><path d=\"m 17.358308,106.62067 4.445,6.3246 h -2.7432 l -3.0734,-4.5974 -3.0226,4.5974 h -2.7432 l 4.3942,-6.3246 -4.2926,-6.1214 h 2.6416 l 3.0734,4.3942 2.921,-4.3942 h 2.7432 z\" fill=\"#888888\" stroke-width=\".58196\"/><path d=\"m 28.636703,113.35167 q -2.7432,0 -4.5212,-1.8796 -1.778,-1.8796 -1.778,-4.7498 0,-2.8448 1.7272,-4.7244 1.7272,-1.905 4.4196,-1.905 2.7686,0 4.3942,1.8034 1.651,1.778 1.651,5.0038 l -0.0254,0.254 h -9.779 q 0.0508,1.8288 1.2192,2.9464 1.1684,1.1176 2.794,1.1176 2.2352,0 3.5052,-2.2352 l 2.0828,1.016 q -0.8382,1.5748 -2.3368,2.4638 -1.4732,0.889 -3.3528,0.889 z m -3.7338,-8.128 h 7.1374 q -0.1016,-1.2954 -1.0668,-2.1336 -0.9398,-0.8636 -2.54,-0.8636 -1.3208,0 -2.286,0.8128 -0.9398,0.8128 -1.2446,2.1844 z\" fill=\"#888888\" stroke-width=\".58196\"/><path d=\"m 38.978471,94.758867 v 18.186403 h -2.3368 V 94.758867 Z\" fill=\"#888888\" stroke-width=\".58196\"/></g></g>";

export function GooglePixelIcon({ size = 24, width, height, variant = "mono", style, ...props }: GooglePixelIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="-0.282 -0.3 47.64 19.396" width={width ?? (typeof size === "number" ? size * 2.456 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#000000" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default GooglePixelIcon;
