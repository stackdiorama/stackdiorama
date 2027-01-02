import type { SVGProps } from "react";

// Icons render their own fixed artwork, so children and
// dangerouslySetInnerHTML are not part of the public API.
export interface IconProps
  extends Omit<SVGProps<SVGSVGElement>, "children" | "dangerouslySetInnerHTML"> {
  size?: number | string;
}
