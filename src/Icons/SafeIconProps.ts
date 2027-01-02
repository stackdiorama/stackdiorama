import type { IconProps } from "./types";

// Brand artwork is fixed library markup. Consumer props may size, style,
// label, and handle events on the icon, but they must never replace its
// contents or smuggle in a string event handler, so those keys are dropped
// before the props reach the svg element.
export function safeIconProps(props: IconProps): IconProps {
  let rest: Record<string, unknown> | undefined;
  for (const [key, value] of Object.entries(props)) {
    const unsafe =
      key === "children" ||
      key === "variant" ||
      key === "dangerouslySetInnerHTML" ||
      (key.startsWith("on") && value != null && typeof value !== "function");
    if (unsafe) {
      rest ??= { ...props };
      delete rest[key];
    }
  }
  return (rest ?? props) as IconProps;
}
