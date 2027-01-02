import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface LenovoIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Lenovo artwork: Wikimedia Commons file "Lenovo (2015).svg"
   (public domain text logo; the Lenovo trademark remains with
   its owner). Source: https://commons.wikimedia.org/wiki/File:Lenovo_(2015).svg
   Original keeps the real brand colors and the wide aspect ratio with a
   tight viewBox. Mono keeps the same geometry in one currentColor, with
   white details knocked out to the surface. */
const artwork = "<defs><clipPath clipPathUnits=\"userSpaceOnUse\"><path d=\"m 13.5,13.5 765,0 0,585 -765,0 0,-585 z\"/></clipPath><clipPath clipPathUnits=\"userSpaceOnUse\" id=\"stackdio-lenovo-clipPath3445\"><path d=\"m 710.596,51.888 67.904,0 0,203.712 -67.904,0 0,-203.712 z\"/></clipPath></defs><g transform=\"matrix(1.25,0,0,-1.25,-984.37,678.09)\"><g transform=\"matrix(0,-3.9272,3.9272,0,583.69,3333.2)\"><path d=\"m 710.596,51.895 67.904,0 0,203.705 -67.904,0 0,-203.705 z\" fill=\"#e42022\" fill-rule=\"nonzero\" stroke=\"none\"/><g><g clip-path=\"url(#stackdio-lenovo-clipPath3445)\"><g transform=\"translate(733.48,140.64)\"><path d=\"m 0,0 c 0,-3.008 1.395,-6.43 4.187,-8.522 l -0.005,0.002 0.002,-0.002 -3.746,0.002 0,-7.177 26.135,0 0,7.175 -14.87,0 c -2.677,0 -5.522,2.075 -5.522,5.917 0,2.97 2.065,6.042 5.522,6.042 l 14.87,0 0,7.177 -16.201,0 C 4.362,10.614 0,6.314 0,0\" fill=\"#ffffff\" fill-rule=\"nonzero\" stroke=\"none\"/></g><g transform=\"translate(733.92,202.26)\"><path d=\"M 0,0 17.803,-6.488 0,-12.976 l 0,-8.197 26.125,10.753 0,7.863 L 0,8.197 0,0 Z\" fill=\"#ffffff\" fill-rule=\"nonzero\" stroke=\"none\"/></g><g transform=\"translate(741.79,103.51)\"><path d=\"m 0,0 c -1.641,1.222 -2.604,3.169 -2.604,5.52 0,2.587 1.477,4.549 3.656,5.562 L 6.254,-1.455 C 3.585,-1.798 1.497,-1.115 0,0 m 10.225,13.788 c 2.235,-3.021 2.769,-4.747 2.769,-7.501 0,-2.479 -0.769,-4.419 -2.119,-5.788 L 3.263,18.846 c -2.836,-0.4 -5.369,-1.476 -7.296,-3.133 -2.8,-2.411 -4.281,-5.979 -4.281,-10.322 0,-7.892 5.822,-13.842 13.51,-13.842 7.888,0 13.509,5.964 13.509,14.632 0,4.856 -2.302,9.822 -4.991,12.144 l -3.489,-4.537 z\" fill=\"#ffffff\" fill-rule=\"nonzero\" stroke=\"none\"/></g><g transform=\"translate(753.46,94.379)\"><path d=\"m 0,0 0,-16.311 -27.361,0 0,-7.274 33.95,0 L 6.589,0 0,0 Z\" fill=\"#ffffff\" fill-rule=\"nonzero\" stroke=\"none\"/></g><g transform=\"translate(739.63,223.34)\"><path d=\"m 0,0 c 0,-4.008 3.037,-6.917 7.358,-6.917 4.125,0 7.358,3.082 7.358,7.014 0,4.008 -3.121,6.917 -7.358,6.917 C 3.232,7.014 0,3.933 0,0 m 20.865,0 c 0,-7.849 -5.847,-13.998 -13.507,-13.998 -7.574,0 -13.508,6.192 -13.508,14.095 0,7.848 5.847,13.996 13.508,13.996 7.573,0 13.507,-6.19 13.507,-14.093\" fill=\"#ffffff\" fill-rule=\"nonzero\" stroke=\"none\"/></g><g transform=\"translate(739.63,168.09)\"><path d=\"m 0,0 c 0,-4.008 3.037,-6.917 7.358,-6.917 4.125,0 7.358,3.082 7.358,7.014 0,4.008 -3.121,6.918 -7.358,6.918 C 3.232,7.015 0,3.933 0,0 m 20.865,0 c 0,-7.849 -5.847,-13.997 -13.507,-13.997 -7.574,0 -13.508,6.191 -13.508,14.094 0,7.848 5.847,13.997 13.508,13.997 7.573,0 13.507,-6.191 13.507,-14.094\" fill=\"#ffffff\" fill-rule=\"nonzero\" stroke=\"none\"/></g></g></g></g></g>";

export function LenovoIcon({ size = 24, width, height, variant = "mono", style, ...props }: LenovoIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="-6 -9.333 1012 348.678" width={width ?? (typeof size === "number" ? size * 2.902 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#000000" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default LenovoIcon;
