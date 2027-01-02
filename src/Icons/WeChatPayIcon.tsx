import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface WeChatPayIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official pay.weixin.qq.com header mark; white-on-green recolored to WeChat green #07C160 for the white tile. Trademark of its owner; artwork redrawn
   only as the official mark, tight viewBox, wide aspect kept.
   Original keeps the real brand colors with no inner border
   or pill; Mono renders one currentColor with readable
   knockouts through paymentMono. */
const artwork = "<path fill=\"#07C160\" fill-rule=\"evenodd\" d=\"M11.5388 17.7114C11.3952 17.7833 11.2338 17.825 11.0627 17.825C10.6664 17.825 10.3214 17.6068 10.1406 17.2839L10.0714 17.1322L7.18361 10.7932C7.15169 10.7241 7.13307 10.6469 7.13307 10.5706C7.13307 10.2779 7.3698 10.042 7.66151 10.042C7.78032 10.042 7.88938 10.0801 7.97804 10.1467L11.3854 12.5733C11.6346 12.7365 11.9316 12.8323 12.2526 12.8323C12.4432 12.8323 12.625 12.7969 12.7943 12.7348L28.8204 5.59929C25.9477 2.21293 21.2174 0 15.863 0C7.10204 0 0 5.92036 0 13.2226C0 17.2076 2.13682 20.7944 5.48125 23.2185C5.7499 23.4101 5.92546 23.724 5.92546 24.0806C5.92546 24.1968 5.90063 24.3059 5.86871 24.4176C5.60272 25.4137 5.17447 27.0093 5.15496 27.0838C5.12216 27.2097 5.06984 27.3392 5.06984 27.4705C5.06984 27.7632 5.30658 28 5.59917 28C5.71355 28 5.80665 27.9565 5.90418 27.9015L9.37717 25.8962C9.63784 25.7454 9.91448 25.6523 10.2186 25.6523C10.3809 25.6523 10.5378 25.6762 10.685 25.7223C12.3049 26.188 14.0533 26.447 15.863 26.447C24.6239 26.447 31.726 20.5266 31.726 13.2226C31.726 11.0114 31.0707 8.928 29.9181 7.09557L11.655 17.644L11.5388 17.7114Z\" clip-rule=\"evenodd\"></path>";

export function WeChatPayIcon({ size = 24, width, height, variant = "mono", style, ...props }: WeChatPayIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="-0.159 -0.159 32.043 28.317" width={width ?? (typeof size === "number" ? size * 1.132 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#282D35" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}

export const WeixinPayIcon = WeChatPayIcon;
export type WeixinPayIconProps = WeChatPayIconProps;
export default WeChatPayIcon;
