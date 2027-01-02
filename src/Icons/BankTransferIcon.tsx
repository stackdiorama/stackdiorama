import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface BankTransferIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m3.5 9.5 8.5-5 8.5 5M5.5 9.5v7M12 9.5v7M18.5 9.5v7M3.5 20h17\"/><path d=\"M15.5 13h5m0 0-1.8-1.8M20.5 13l-1.8 1.8\"/></g>";

export function BankTransferIcon({ size = 24, width, height, variant = "mono", style, ...props }: BankTransferIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#147A6B" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default BankTransferIcon;
