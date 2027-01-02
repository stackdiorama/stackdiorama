import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface SamsungInternetIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "Samsung Internet logo 2025.svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 55.8 55.8\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><defs id=\"stackdiorama-samsung-defs22\"><linearGradient id=\"stackdiorama-samsung-_\ubb34\uc81c_\uadf8\ub77c\ub514\uc5b8\ud2b8_4\" x1=\"-783.3\" x2=\"-783.3\" y1=\"565.5\" y2=\"565.1\" data-name=\"\ubb34\uc81c \uadf8\ub77c\ub514\uc5b8\ud2b8 4\" gradientTransform=\"matrix(144 0 0 -144 112827 81425)\" gradientUnits=\"userSpaceOnUse\"><stop id=\"stackdiorama-samsung-stop4\" offset=\"0\" stop-color=\"#7043ef\"/><stop id=\"stackdiorama-samsung-stop6\" offset=\"1\" stop-color=\"#3e14d8\"/></linearGradient><linearGradient id=\"stackdiorama-samsung-_\ubb34\uc81c_\uadf8\ub77c\ub514\uc5b8\ud2b8_2\" x1=\"-789.8\" x2=\"-790.2\" y1=\"589.7\" y2=\"589.7\" data-name=\"\ubb34\uc81c \uadf8\ub77c\ub514\uc5b8\ud2b8 2\" gradientTransform=\"rotate(135 -55204.85 8931.7)scale(127.3 -40.4)\" gradientUnits=\"userSpaceOnUse\"><stop id=\"stackdiorama-samsung-stop12\" offset=\"0\" stop-color=\"#8e99ff\"/><stop id=\"stackdiorama-samsung-stop14\" offset=\"1\" stop-color=\"#72e3e3\"/></linearGradient><linearGradient id=\"stackdiorama-samsung-_\ubb34\uc81c_\uadf8\ub77c\ub514\uc5b8\ud2b8_3\" x1=\"-789.8\" x2=\"-790.2\" y1=\"589.7\" y2=\"589.7\" data-name=\"\ubb34\uc81c \uadf8\ub77c\ub514\uc5b8\ud2b8 3\" gradientTransform=\"rotate(135 -55204.85 8931.7)scale(127.3 -40.4)\" gradientUnits=\"userSpaceOnUse\"><stop id=\"stackdiorama-samsung-stop17\" offset=\"0\" stop-color=\"#8e99ff\"/><stop id=\"stackdiorama-samsung-stop19\" offset=\"1\" stop-color=\"#40efef\"/></linearGradient><style id=\"stackdiorama-samsung-style2\">.st4{fill-rule:evenodd;fill:#fff}</style><mask id=\"stackdiorama-samsung-mask\" width=\"55.8\" height=\"55.8\" x=\"0\" y=\".2\" maskUnits=\"userSpaceOnUse\"><g id=\"stackdiorama-samsung-mask-3\"><path id=\"stackdiorama-samsung-path-21\" d=\"M49.2 6.4C44.1 1.2 36.4.2 27.8.2s-16.2 1-21.4 6.2C2.4 10.5 0 17.2 0 28.1s2.5 17.6 6.5 21.7C11.6 55 19.3 56 27.9 56s16.2-1 21.4-6.2c4.1-4.1 6.5-10.8 6.5-21.7s-2.5-17.6-6.5-21.7Z\" class=\"st4\" data-name=\"path-2\"/></g></mask></defs><g id=\"stackdiorama-samsung-Page-1\" transform=\"translate(0 -.2)\"><g id=\"stackdiorama-samsung-OneUI7.X\"><g id=\"stackdiorama-samsung-Group\"><g id=\"stackdiorama-samsung-container\"><path id=\"stackdiorama-samsung-path-2\" d=\"M49.2 6.4C44.1 1.2 36.4.2 27.8.2s-16.2 1-21.4 6.2C2.4 10.5 0 17.2 0 28.1s2.5 17.6 6.5 21.7C11.6 55 19.3 56 27.9 56s16.2-1 21.4-6.2c4.1-4.1 6.5-10.8 6.5-21.7s-2.5-17.6-6.5-21.7Z\" style=\"fill:url(#stackdiorama-samsung-_\ubb34\uc81c_\uadf8\ub77c\ub514\uc5b8\ud2b8_4);fill-rule:evenodd\"/></g><g id=\"stackdiorama-samsung-g66\" style=\"mask:url(#stackdiorama-samsung-mask)\"><g id=\"stackdiorama-samsung-Group-7\"><g id=\"stackdiorama-samsung-g63\"><circle id=\"stackdiorama-samsung-Oval\" cx=\"27.8\" cy=\"28.1\" r=\"16.4\" style=\"fill:#fff\"/><g id=\"stackdiorama-samsung-Combined-Shape\"><path id=\"stackdiorama-samsung-path-6\" d=\"M33.3 33.6c-9.6 9.6-19.9 15-23 11.9s2.3-13.3 11.9-23 19.9-15 23-11.9-2.3 13.3-11.9 23m-1-1c7.2-7.2 11.6-14.4 10-16.1s-8.9 2.8-16.1 10-11.6 14.4-10 16.1 8.9-2.8 16.1-10\" style=\"fill-rule:evenodd;fill:url(#stackdiorama-samsung-_\ubb34\uc81c_\uadf8\ub77c\ub514\uc5b8\ud2b8_2)\"/><path id=\"stackdiorama-samsung-path-61\" d=\"M33.3 33.6c-9.6 9.6-19.9 15-23 11.9s2.3-13.3 11.9-23 19.9-15 23-11.9-2.3 13.3-11.9 23m-1-1c7.2-7.2 11.6-14.4 10-16.1s-8.9 2.8-16.1 10-11.6 14.4-10 16.1 8.9-2.8 16.1-10\" data-name=\"path-6\" style=\"fill-rule:evenodd;fill:url(#stackdiorama-samsung-_\ubb34\uc81c_\uadf8\ub77c\ub514\uc5b8\ud2b8_3)\"/></g><path id=\"stackdiorama-samsung-Oval1\" d=\"M16.2 39.7c6.4 6.4 16.8 6.4 23.3 0 6.4-6.4 6.4-16.8 0-23.3-5.5 1.4-21.1 17-23.3 23.3\" class=\"st4\" data-name=\"Oval\"/></g></g></g></g></g></g></g></svg>";

export function SamsungInternetIcon({ size = 24, width, height, variant = "mono", ...props }: SamsungInternetIconProps) {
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
export default SamsungInternetIcon;
