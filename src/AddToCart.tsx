import { safeColor, optionalColor, safeBackground, safeGradient } from "./customize";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { Button } from "./Button";
import type { ButtonProps } from "./Button";
import { CheckIcon } from "./Icons/CheckIcon";
import { PlusIcon } from "./Icons/PlusIcon";

export type AddToCartState = "idle" | "loading" | "success" | "error";
export type AddToCartIndicator = "spinner" | "progress" | "both";

export interface AddToCartProps extends Omit<ButtonProps, "children" | "loading" | "onClick"> {
  /** Custom idle content. Takes precedence over label in the idle state. */
  children?: ReactNode;
  /** Idle label. Defaults to "Add to cart". */
  label?: ReactNode;
  /** Label shown while adding. Defaults to "Adding...". */
  loadingLabel?: ReactNode;
  /** Label shown after a successful add. Defaults to "Added". */
  successLabel?: ReactNode;
  /** Label shown when onAdd rejects. Defaults to "Try again". */
  errorLabel?: ReactNode;
  /** Minimum loading time in milliseconds, even if onAdd resolves sooner. */
  duration?: number;
  /** How long the success state stays before returning to idle. 0 or less keeps it. */
  successDuration?: number;
  /** How long the error state stays before returning to idle. 0 or less keeps it. */
  errorDuration?: number;
  /** Wait indicator: spinner, progress bar, or both. */
  indicator?: AddToCartIndicator;
  /** Idle icon. Defaults to a plus icon; pass null to hide it. */
  icon?: ReactNode;
  /** Icon shown while loading when the spinner indicator is off. */
  loadingIcon?: ReactNode;
  /** Success icon. Defaults to a check icon; pass null to hide it. */
  successIcon?: ReactNode;
  /** Background color in the success state. */
  successColor?: string;
  /** Background color in the error state. */
  errorColor?: string;
  /** Progress bar color. Defaults to the current text color. */
  progressColor?: string;
  /** Controlled state. Leave unset to let the button manage its own state. */
  state?: AddToCartState;
  /** Initial state when uncontrolled. */
  defaultState?: AddToCartState;
  /** Runs on click. May return a promise; loading waits for it and duration. */
  onAdd?: () => void | Promise<void>;
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
  onStateChange?: (state: AddToCartState) => void;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export function AddToCart({
  children, label = "Add to cart", loadingLabel = "Adding\u2026", successLabel = "Added",
  errorLabel = "Try again", duration = 900, successDuration = 1000,
  errorDuration = 2000, indicator = "both", icon, loadingIcon, successIcon,
  successColor, errorColor, progressColor, state, defaultState = "idle",
  onAdd, onSuccess, onError, onStateChange, onClick,
  variant = "solid", tone, size, radius, pill, leftIcon, rightIcon,
  color, textColor, background, gradient,
  gradientFrom, gradientVia, gradientTo, gradientAngle = 120,
  disabled, className = "", style, ...props
}: AddToCartProps) {
  const [innerState, setInnerState] = useState<AddToCartState>(defaultState);
  const [progress, setProgress] = useState(0);
  const [lockedWidth, setLockedWidth] = useState<number>();
  const timersRef = useRef<number[]>([]);
  const runRef = useRef(0);
  // Guards re-entry before React re-renders the disabled state, and in
  // controlled mode when the parent has not applied "loading" yet, so a
  // double click can never run onAdd twice.
  const busyRef = useRef(false);
  const current = state ?? innerState;
  const loading = current === "loading";
  const busy = loading || current === "success";

  useEffect(() => () => {
    runRef.current += 1;
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  // A controlled parent returning the button to idle (or error, where a
  // retry click is allowed) releases the re-entry guard.
  useEffect(() => {
    if (current === "idle" || current === "error") busyRef.current = false;
  }, [current]);

  function change(next: AddToCartState) {
    if (state === undefined) setInnerState(next);
    onStateChange?.(next);
  }

  function later(ms: number, run: () => void) {
    const timer = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((entry) => entry !== timer);
      run();
    }, ms);
    timersRef.current.push(timer);
  }

  async function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (disabled || busy || busyRef.current) return;
    onClick?.(event);
    // A caller cancelling the click cancels the add as well.
    if (event.defaultPrevented) return;
    busyRef.current = true;
    setLockedWidth(event.currentTarget.offsetWidth || undefined);
    const run = runRef.current + 1;
    runRef.current = run;
    try {
      change("loading");
    } catch (error) {
      busyRef.current = false;
      throw error;
    }
    setProgress(0);
    const wait = Math.max(0, duration || 0);
    const started = Date.now();
    const tick = () => {
      if (runRef.current !== run) return;
      const elapsed = Date.now() - started;
      // Hold below full until the add really finishes, so a slow onAdd
      // never shows a completed bar while it is still waiting.
      setProgress(wait > 0 ? Math.min(92, (elapsed / wait) * 100) : 92);
      if (elapsed < wait) later(50, tick);
    };
    if (indicator !== "spinner") tick();
    // Only onAdd failures land in the error state. The success and error
    // callbacks run after this block, so a throwing onSuccess or onError
    // cannot flip the result or fire the opposite callback.
    let failed = false;
    let failure: unknown;
    try {
      await Promise.all([
        Promise.resolve().then(() => onAdd?.()),
        new Promise<void>((resolve) => later(wait, resolve)),
      ]);
    } catch (error) {
      failed = true;
      failure = error;
    }
    if (runRef.current !== run) return;
    if (!failed) {
      setProgress(100);
      if (successDuration > 0) {
        later(successDuration, () => {
          if (runRef.current !== run) return;
          busyRef.current = false;
          setProgress(0);
          setLockedWidth(undefined);
          change("idle");
        });
      }
      change("success");
      onSuccess?.();
    } else {
      setProgress(0);
      busyRef.current = false;
      if (errorDuration > 0) {
        later(errorDuration, () => {
          if (runRef.current === run) { setLockedWidth(undefined); change("idle"); }
        });
      }
      change("error");
      onError?.(failure);
    }
  }

  const showSpinner = loading && indicator !== "progress";
  const resolvedIcon = current === "success"
    ? successIcon === undefined ? <CheckIcon size={16} /> : successIcon
    : loading
      ? loadingIcon ?? null
      : icon === undefined
        ? leftIcon === undefined ? <PlusIcon size={16} /> : leftIcon
        : icon;
  const resolvedLabel = loading ? loadingLabel
    : current === "success" ? successLabel
      : current === "error" ? errorLabel : children ?? label;
  // Success and error get their own solid colors, teal and danger, unless
  // the caller overrides them with successColor or errorColor. They are
  // resolved here and applied through style because the button renders its
  // own inline background, which would otherwise cover the state color,
  // and a caller background or gradient must not cover it either. In the
  // idle and loading states a gradient wins over background, which wins
  // over color, and an explicit style background or color still wins over
  // all of them.
  const stateColor = current === "success"
    ? successColor ?? "var(--stackdiorama-teal)"
    : current === "error"
      ? errorColor ?? "var(--stackdiorama-danger)"
      : undefined;
  const gradientActive = stateColor === undefined &&
    (gradient === true || (variant === "gradient" && gradient !== false));
  const toneBackground = {
    coral: "var(--stackdiorama-coral)", orange: "var(--stackdiorama-orange)",
    gold: "var(--stackdiorama-gold)", teal: "var(--stackdiorama-teal)",
    slate: "var(--stackdiorama-slate)", danger: "#d92d20",
  }[tone ?? (variant === "danger" ? "danger" : "coral")];
  const resolvedBackground = stateColor ?? (gradientActive
    ? safeGradient(`linear-gradient(${Number.isFinite(gradientAngle) ? gradientAngle : 120}deg, ${safeColor(gradientFrom ?? color ?? toneBackground, "#ff5a5f")}, ${safeColor(gradientVia, "var(--stackdiorama-orange)")} 55%, ${safeColor(gradientTo, "var(--stackdiorama-gold)")})`)
    : background);
  const resolvedColor = stateColor ?? color;
  const resolvedVariant = current === "success" || current === "error"
    ? "solid" : variant;

  return (
    <Button
      {...props}
      variant={resolvedVariant}
      size={size ?? "sm"}
      radius={radius ?? (pill ? undefined : 12)}
      pill={pill}
      tone={tone}
      color={resolvedColor}
      textColor={textColor}
      gradient={false}
      loading={showSpinner}
      disabled={disabled || busy}
      aria-busy={loading || undefined}
      data-state={current}
      className={`stackdiorama-add-to-cart relative overflow-hidden ${loading ? "cursor-wait opacity-100" : current === "success" ? "cursor-not-allowed opacity-45" : ""} ${className}`.trim()}
      style={{
        ...(size === undefined
          ? { height: 38, minHeight: 38, padding: "0 14px", fontSize: 13.5, fontWeight: 700 }
          : null),
        ...(lockedWidth && current !== "idle"
          ? { minWidth: lockedWidth }
          : null),
        ...(resolvedBackground !== undefined
          ? { background: safeBackground(resolvedBackground) }
          : null),
        ...((gradientActive || stateColor !== undefined) && textColor === undefined
          ? { color: "#fff" }
          : null),
        // With an explicit background surface (and no gradient or state
        // color covering it), color becomes the text color, matching
        // Button: both props stay effective together.
        ...(stateColor === undefined && !gradientActive &&
          background !== undefined && color !== undefined &&
          textColor === undefined
          ? { color: optionalColor(color) }
          : null),
        ...style,
      }}
      icon={showSpinner ? undefined : resolvedIcon}
      rightIcon={loading ? undefined : rightIcon}
      onClick={handleClick}
    >
      <span className="stackdiorama-add-to-cart__label" aria-live="polite">{resolvedLabel}</span>
      {indicator !== "spinner" && loading ? (
        <span
          className="stackdiorama-add-to-cart__progress absolute left-[0] right-[0] bottom-[0] h-[3px]" role="progressbar"
          aria-label={typeof loadingLabel === "string" ? loadingLabel : "Adding to cart"}
          aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}
        >
          <span style={{ display: "block", height: "100%", width: `${progress}%`, background: safeBackground(progressColor ?? "rgba(255,255,255,.85)"), transition: "width .08s linear" }} />
        </span>
      ) : null}
    </Button>
  );
}

export default AddToCart;
