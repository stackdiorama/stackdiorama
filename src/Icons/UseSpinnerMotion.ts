import { useEffect, useState } from "react";
import type { IconProps } from "./types";

/**
 * Props shared by the loading spinner icons. Animation runs by default,
 * rests still when the user prefers reduced motion, and can be turned
 * off explicitly with animated={false} for a static frame.
 */
export interface LoadingIconProps extends IconProps {
  animated?: boolean;
}

const QUERY = "(prefers-reduced-motion: reduce)";

export function UseSpinnerMotion(animated = true): boolean {
  const [reduced, setReduced] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(QUERY).matches,
  );
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia(QUERY);
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return animated && !reduced;
}
