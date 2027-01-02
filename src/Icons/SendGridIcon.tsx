import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface SendGridIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official SendGrid paper-plane mark (sendgrid.com brand resources), blue facets; mono keeps facet separation with opacity steps. */
export function SendGridIcon({ size = 24, width, height, variant = "mono", ...props }: SendGridIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#51A9E3" : "currentColor"} d="M2.6 11.4 21.4 2.8 13.2 21.2 10.6 14.6Z" />
      <path fill={original ? "#1B7EC2" : "currentColor"} fillOpacity={original ? 1 : 0.55} d="M10.6 14.6 21.4 2.8 12.8 12.2Z" />
      <path fill={original ? "#0F5E96" : "currentColor"} fillOpacity={original ? 1 : 0.3} d="M10.6 14.6 13.2 21.2 12.8 12.2Z" />
    </svg>
  );
}
export default SendGridIcon;
