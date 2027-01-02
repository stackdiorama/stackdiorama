import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface SlackIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official slack.com media kit mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<g transform="rotate(0 12 12)" fill="#36C5F0"><rect x="8.1" y="2.4" width="4.6" height="9" rx="2.3"/><path d="M5.2 8.2a2.5 2.5 0 1 0 2.9 2.4V8.2Z"/></g><g transform="rotate(90 12 12)" fill="#2EB67D"><rect x="8.1" y="2.4" width="4.6" height="9" rx="2.3"/><path d="M5.2 8.2a2.5 2.5 0 1 0 2.9 2.4V8.2Z"/></g><g transform="rotate(180 12 12)" fill="#ECB22E"><rect x="8.1" y="2.4" width="4.6" height="9" rx="2.3"/><path d="M5.2 8.2a2.5 2.5 0 1 0 2.9 2.4V8.2Z"/></g><g transform="rotate(270 12 12)" fill="#E01E5A"><rect x="8.1" y="2.4" width="4.6" height="9" rx="2.3"/><path d="M5.2 8.2a2.5 2.5 0 1 0 2.9 2.4V8.2Z"/></g>`;

export function SlackIcon({ size = 24, width, height, variant = "mono", ...props }: SlackIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default SlackIcon;
