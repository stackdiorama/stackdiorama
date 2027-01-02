import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface NotebookLMIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com NotebookLM arch mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="none" stroke="#3186FF" stroke-width="2.4" d="M4 21V11a8 8 0 0 1 16 0v10"/><path fill="none" stroke="#4FA0FF" stroke-width="2.4" d="M7.5 21v-9a4.5 4.5 0 0 1 9 0v9"/><path fill="none" stroke="#A9A8FF" stroke-width="2.4" d="M11 21v-7"/>`;

export function NotebookLMIcon({ size = 24, width, height, variant = "mono", ...props }: NotebookLMIconProps) {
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
export default NotebookLMIcon;
