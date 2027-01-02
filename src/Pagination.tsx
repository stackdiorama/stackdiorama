import { useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { ChevronLeftIcon } from "./Icons/ChevronLeftIcon";
import { ChevronRightIcon } from "./Icons/ChevronRightIcon";
import { customStyle, optionalColor, safeBackground } from "./customize";

export interface PaginationProps {
  /** Controlled current page, 1-based. */
  page?: number;
  defaultPage?: number;
  /** Total number of pages. */
  pageCount: number;
  onPageChange?: (page: number) => void;
  /** Pages shown on each side of the current page. */
  siblingCount?: number;
  /** Pages always shown at the start and end. */
  boundaryCount?: number;
  showPrevNext?: boolean;
  showFirstLast?: boolean;
  prevLabel?: string;
  nextLabel?: string;
  firstLabel?: string;
  lastLabel?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

const paginationSizes = {
  sm: { minWidth: "2rem", height: "2rem", font: "0.8125rem" },
  md: { minWidth: "2.5rem", height: "2.5rem", font: "0.84375rem" },
  lg: { minWidth: "2.75rem", height: "2.75rem", font: "0.9375rem" },
} as const;

type PageItem = number | "ellipsis-start" | "ellipsis-end";

function pageRange(
  page: number,
  pageCount: number,
  siblingCount: number,
  boundaryCount: number,
): PageItem[] {
  const startPages = Array.from(
    { length: Math.min(boundaryCount, pageCount) },
    (_, index) => index + 1,
  );
  const endPages = Array.from(
    { length: Math.min(boundaryCount, pageCount) },
    (_, index) => pageCount - boundaryCount + index + 1,
  ).filter((item) => item > (startPages[startPages.length - 1] ?? 0));

  const siblingsStart = Math.max(
    Math.min(
      page - siblingCount,
      pageCount - boundaryCount - siblingCount * 2 - 1,
    ),
    boundaryCount + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : pageCount - 1,
  );

  const items: PageItem[] = [...startPages];
  if (siblingsStart > boundaryCount + 2) items.push("ellipsis-start");
  else if (boundaryCount + 1 < pageCount - boundaryCount) {
    items.push(boundaryCount + 1);
  }
  for (let item = siblingsStart; item <= siblingsEnd; item += 1) {
    items.push(item);
  }
  if (siblingsEnd < pageCount - boundaryCount - 1) {
    items.push("ellipsis-end");
  } else if (pageCount - boundaryCount > boundaryCount) {
    items.push(pageCount - boundaryCount);
  }
  items.push(...endPages);

  return items.filter(
    (item, index) =>
      typeof item !== "number" ||
      (item >= 1 && item <= pageCount && items.indexOf(item) === index),
  );
}

/**
 * Page navigation with previous/next controls and ellipsis collapsing
 * for long ranges. Works controlled (page) or uncontrolled
 * (defaultPage); background and gradient style the current page.
 */
export function Pagination({
  page,
  defaultPage = 1,
  pageCount,
  onPageChange,
  siblingCount = 1,
  boundaryCount = 1,
  showPrevNext = true,
  showFirstLast = false,
  prevLabel = "Previous page",
  nextLabel = "Next page",
  firstLabel = "First page",
  lastLabel = "Last page",
  disabled = false,
  size = "md",
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  children,
  className = "",
  style,
  attributes,
}: PaginationProps) {
  const [internalPage, setInternalPage] = useState(defaultPage);
  const total = Number.isFinite(pageCount) ? Math.max(0, Math.floor(pageCount) || 0) : 0;
  const rawCurrent = page !== undefined ? page : internalPage;
  const current = Math.max(
    1,
    Math.min(total || 1, Math.floor(rawCurrent) || 1),
  );
  const dimension = paginationSizes[size] ?? paginationSizes.md;
  const items =
    total > 0
      ? pageRange(current, total, Number.isFinite(siblingCount) ? Math.max(0, Math.floor(siblingCount) || 0) : 1, Number.isFinite(boundaryCount) ? Math.max(0, Math.floor(boundaryCount) || 0) : 1)
      : [];

  function goTo(next: number) {
    const clamped = Math.max(1, Math.min(total, next));
    if (disabled || clamped === current) return;
    if (page === undefined) setInternalPage(clamped);
    onPageChange?.(clamped);
  }

  const buttonClass =
    "inline-flex items-center justify-center [border:1px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font:inherit] font-bold cursor-pointer hover:[border-color:var(--stackdiorama-orange)] disabled:opacity-40 disabled:cursor-not-allowed focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:2px] [transition:border-color_.15s_ease,background_.15s_ease,color_.15s_ease]";

  function navButton(
    label: string,
    target: number,
    content: ReactNode,
    isDisabled: boolean,
    extraClass = "",
  ) {
    return (
      <button
        type="button"
        aria-label={label}
        disabled={disabled || isDisabled}
        onClick={() => goTo(target)}
        className={`stackdiorama-pagination__nav ${buttonClass} ${extraClass}`.trim()}
        style={customStyle(
          {
            minWidth: dimension.minWidth,
            height: dimension.height,
            fontSize: dimension.font,
            borderRadius: radius ?? "var(--stackdiorama-radius-sm, 0.5rem)",
          },
          { color: optionalColor(color), radius },
        )}
      >
        {content}
      </button>
    );
  }

  return (
    <nav
      {...attributes}
      aria-label={attributes?.["aria-label"] ?? "Pagination"}
      className={`stackdiorama-pagination inline-flex flex-wrap items-center gap-[0.375rem] [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={{ ...attributes?.style, ...style }}
    >
      {showFirstLast
        ? navButton(firstLabel, 1, "First", current <= 1, "stackdiorama-pagination__first [padding:0_0.625rem]")
        : null}
      {showPrevNext
        ? navButton(
            prevLabel,
            current - 1,
            <ChevronLeftIcon size={16} />,
            current <= 1,
            "stackdiorama-pagination__prev",
          )
        : null}
      {items.map((item) =>
        typeof item !== "number" ? (
          <span
            key={item}
            aria-hidden="true"
            className="stackdiorama-pagination__ellipsis inline-flex items-center justify-center [color:var(--stackdiorama-muted)]"
            style={{
              minWidth: dimension.minWidth,
              height: dimension.height,
              fontSize: dimension.font,
            }}
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-label={`Page ${item}`}
            aria-current={item === current ? "page" : undefined}
            disabled={disabled}
            onClick={() => goTo(item)}
            className={`stackdiorama-pagination__page${item === current ? " is-current" : ""} ${buttonClass}`.trim()}
            style={customStyle(
              {
                minWidth: dimension.minWidth,
                height: dimension.height,
                fontSize: dimension.font,
                padding: "0 0.75rem",
                borderRadius: radius ?? "var(--stackdiorama-radius-sm, 0.5rem)",
                ...(item === current
                  ? {
                      background: "var(--stackdiorama-coral)",
                      borderColor: "var(--stackdiorama-coral)",
                      color: "var(--stackdiorama-on-coral, #fff)",
                    }
                  : {}),
              },
              item === current
                ? { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }
                : { color: optionalColor(color), radius },
            )}
          >
            {item}
          </button>
        ),
      )}
      {showPrevNext
        ? navButton(
            nextLabel,
            current + 1,
            <ChevronRightIcon size={16} />,
            current >= total,
            "stackdiorama-pagination__next",
          )
        : null}
      {showFirstLast
        ? navButton(lastLabel, total, "Last", current >= total, "stackdiorama-pagination__last [padding:0_0.625rem]")
        : null}
      {children}
    </nav>
  );
}

export default Pagination;
