import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TrelloIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official trello.com board mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#0079BF"/><rect x="5.6" y="5.6" width="5" height="12.8" rx="1.4" fill="#FFFFFF"/><rect x="13.4" y="5.6" width="5" height="8.6" rx="1.4" fill="#FFFFFF"/>`;

export function TrelloIcon({ size = 24, width, height, variant = "mono", ...props }: TrelloIconProps) {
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
export default TrelloIcon;
