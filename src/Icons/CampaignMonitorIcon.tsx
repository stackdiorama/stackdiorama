import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface CampaignMonitorIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Brand mark path from Simple Icons (CC0), sourced from the official brand page https://www.campaignmonitor.com/company/brand/ . Original uses the official brand color; mono is one currentColor. */
export function CampaignMonitorIcon({ size = 24, width, height, variant = "mono", ...props }: CampaignMonitorIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#111324" : "currentColor"} d="M23.836 4.27c-.29-.413-.86-.515-1.273-.226L.163 19.73c.167.235.437.39.747.39h22.18c.503 0 .91-.41.91-.914V4.78c-.004-.176-.058-.352-.164-.51zm-22.4-.226c-.413-.29-.982-.19-1.272.226-.107.154-.162.332-.164.51v14.45l10.664-8.736-9.227-6.45v-.002z" />
    </svg>
  );
}
export default CampaignMonitorIcon;
