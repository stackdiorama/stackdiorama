import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface ActiveCampaignIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official ActiveCampaign favicon (activecampaign.com): white chevron on the brand blue tile. Mono tile is currentColor with a surface-gap chevron. */
export function ActiveCampaignIcon({ size = 24, width, height, variant = "mono", ...props }: ActiveCampaignIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="2" fill={original ? "#004CFF" : "currentColor"} />
      <path fill={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} d="M7.5 4.8 17 12l-9.5 7.2v-3.4L13.4 12 7.5 8.2Z" />
    </svg>
  );
}
export default ActiveCampaignIcon;
