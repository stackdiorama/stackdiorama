import { BottomNav } from "./BottomNav";
import type { BottomNavProps, BottomNavVariant } from "./BottomNav";

/**
 * Every `BottomNav` prop is supported unchanged: `nav`/`items` entries
 * are `BottomNavItem`s (per-item `value`, `disabled`, badge, colors and
 * `onClick`), selection can be controlled (`active`/`value`) or
 * uncontrolled (`defaultActive`/`defaultValue`), and all events fire
 * (`onSelect`, `onChange`, `onItemClick`, `onItemMouseEnter`,
 * `onItemMouseLeave`, `onItemFocus`, `onItemBlur`, `onNavigate`).
 */
export interface MobileBottomNavProps extends BottomNavProps {
  /** Default `floating`, matching the Space mobile quick navigation. */
  variant?: BottomNavVariant;
  /** Hide above the mobile breakpoint (1024px, as in the Space). Default true. */
  hideOnDesktop?: boolean;
}

/**
 * Mobile bottom navigation: a `BottomNav` that only shows at or below
 * 1024px (the Space breakpoint) and floats above the safe area by
 * default. Use `variant="stacked"` for a full-width attached tab bar
 * or `variant="sticky"` to stick inside a scroll container. Add bottom
 * padding to the page content so it is not covered by the fixed bar.
 */
export function MobileBottomNav({
  variant = "floating",
  hideOnDesktop = true,
  className = "",
  ...props
}: MobileBottomNavProps) {
  return (
    <BottomNav
      {...props}
      variant={variant}
      className={`${hideOnDesktop ? "stackdiorama-mobile-bottom-nav" : ""} ${className}`.trim()}
    />
  );
}

export default MobileBottomNav;
