import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface BraveIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "Brave lion icon.svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 218 256\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><title>build-icons/Stable Copy 3</title><defs><linearGradient id=\"stackdiorama-brave-a\" x1=\"0%\" x2=\"100%\" y1=\"50.71%\" y2=\"50.71%\"><stop offset=\"0%\" stop-color=\"#f50\"/><stop offset=\"40.99%\" stop-color=\"#f50\"/><stop offset=\"58.2%\" stop-color=\"#ff2000\"/><stop offset=\"100%\" stop-color=\"#ff2000\"/></linearGradient><linearGradient id=\"stackdiorama-brave-c\" x1=\"2.15%\" x2=\"100%\" y1=\"50.71%\" y2=\"50.71%\"><stop offset=\"0%\" stop-color=\"#ff452a\"/><stop offset=\"100%\" stop-color=\"#ff2000\"/></linearGradient><path id=\"stackdiorama-brave-b\" d=\"M170.27 25.34 147.97 0H69.63l-22.3 25.34s-19.59-5.45-28.83 3.8c0 0 26.1-2.35 35.08 12.26 0 0 24.21 4.63 27.48 4.63s10.33-2.72 16.86-4.9 10.88-2.2 10.88-2.2 4.35.02 10.88 2.2 13.6 4.9 16.86 4.9c3.27 0 27.48-4.63 27.48-4.63 8.97-14.61 35.08-12.25 35.08-12.25-9.24-9.26-28.83-3.81-28.83-3.81\"/></defs><g fill=\"none\" fill-rule=\"evenodd\" transform=\"translate(.11)\"><path fill=\"url(#stackdiorama-brave-a)\" d=\"m209.98 61.28 5.99-14.7s-7.62-8.17-16.87-17.43-28.83-3.81-28.83-3.81L147.97 0H69.63l-22.3 25.34s-19.59-5.45-28.83 3.8C9.25 38.42 1.63 46.59 1.63 46.59l5.99 14.7L0 83.08s22.4 84.94 25.02 95.31c5.17 20.43 8.7 28.32 23.4 38.67 14.68 10.35 41.34 28.33 45.7 31.05 4.34 2.72 9.78 7.36 14.68 7.36s10.34-4.64 14.69-7.36 31-20.7 45.7-31.05c14.68-10.35 18.22-18.24 23.39-38.67 2.62-10.37 25.02-95.32 25.02-95.32z\"/><path fill=\"#fff\" d=\"M164.02 41.4s28.68 34.73 28.68 42.15-3.6 9.38-7.23 13.24l-21.51 22.87c-2.04 2.16-6.28 5.44-3.78 11.35 2.49 5.9 6.16 13.42 2.08 21.04-4.1 7.62-11.1 12.7-15.58 11.86-4.5-.84-15.03-6.35-18.9-8.87-3.88-2.52-16.17-12.67-16.17-16.55s12.7-10.85 15.05-12.43c2.34-1.58 13.04-7.71 13.26-10.12s.14-3.1-3.02-9.05c-3.16-5.94-8.85-13.88-7.9-19.15.95-5.28 10.12-8.02 16.67-10.5 6.54-2.47 19.14-7.15 20.72-7.87 1.57-.73 1.16-1.42-3.6-1.88s-18.3-2.25-24.4-.55-16.53 4.3-17.38 5.67-1.59 1.42-.72 6.16 5.33 27.48 5.77 31.52 1.28 6.7-3.07 7.7-11.67 2.73-14.19 2.73-9.84-1.73-14.19-2.73-3.5-3.67-3.07-7.7 4.9-26.78 5.77-31.52.12-4.78-.72-6.16c-.85-1.37-11.27-3.96-17.37-5.67-6.1-1.7-19.64.1-24.4.55-4.77.46-5.18 1.15-3.6 1.88 1.57.72 14.17 5.4 20.71 7.87 6.55 2.48 15.72 5.22 16.67 10.5.95 5.27-4.74 13.2-7.9 19.15s-3.24 6.65-3.02 9.05 10.92 8.54 13.26 10.12c2.35 1.58 15.05 8.55 15.05 12.43s-12.29 14.03-16.16 16.55-14.42 8.03-18.9 8.87c-4.5.84-11.5-4.24-15.59-11.86s-.4-15.14 2.08-21.04c2.5-5.9-1.74-9.19-3.78-11.35l-21.5-22.87c-3.64-3.86-7.24-5.82-7.24-13.24S53.58 41.4 53.58 41.4s24.21 4.63 27.48 4.63 10.33-2.72 16.86-4.9 10.88-2.2 10.88-2.2 4.35.02 10.88 2.2 13.6 4.9 16.86 4.9c3.27 0 27.48-4.63 27.48-4.63M142.5 174.23c1.78 1.11.7 3.21-.93 4.35-1.61 1.15-23.35 18-25.46 19.87-2.11 1.86-5.21 4.94-7.32 4.94-2.1 0-5.2-3.08-7.32-4.94-2.1-1.87-23.85-18.72-25.46-19.87-1.62-1.14-2.7-3.24-.93-4.35 1.78-1.11 7.33-3.92 15-7.9 7.66-3.97 17.22-7.34 18.71-7.34s11.04 3.37 18.71 7.34c7.67 3.98 13.22 6.79 15 7.9\"/><use href=\"#stackdiorama-brave-b\" fill=\"url(#stackdiorama-brave-c)\"/></g></g></svg>";

export function BraveIcon({ size = 24, width, height, variant = "mono", ...props }: BraveIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true" fill="currentColor"
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default BraveIcon;
