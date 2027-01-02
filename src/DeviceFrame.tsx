import { safeColor, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import type {
  CSSProperties,
  FocusEventHandler,
  HTMLAttributes,
  KeyboardEventHandler,
  MouseEventHandler,
  ReactNode,
  TouchEventHandler,
  WheelEventHandler,
} from "react";

export type DeviceFrameVariant =
  | "iphone"
  | "pixel"
  | "android"
  | "mobile-browser"
  | "chrome"
  | "safari"
  | "firefox"
  | "edge"
  | "imac"
  | "macbook"
  | "macbook-pro"
  | "macbook-air"
  | "thinkpad"
  | "ipad"
  | "tablet"
  | "watch";

export type DeviceFrameBrowser = "chrome" | "safari" | "firefox" | "edge";

export interface DeviceFrameProps {
  variant?: DeviceFrameVariant;
  /** Mobile browser chrome used by the mobile-browser variant. */
  browser?: DeviceFrameBrowser;
  /** Address shown in the mobile browser omnibox. */
  url?: string;
  /** Mobile browser tab count badge. Defaults to 3. */
  tabCount?: number;
  /** Lock icon in the mobile browser omnibox. Defaults to true. */
  secure?: boolean;
  /** Mobile browser chrome bars. Defaults to true. */
  showBrowserBar?: boolean;
  /** Mobile browser bar background override. */
  barBackground?: string;
  /** Mobile browser omnibox background override. */
  omniboxBackground?: string;
  /** Accessible labels for the mobile browser and hardware controls. */
  labels?: {
    back?: string;
    forward?: string;
    tabs?: string;
    menu?: string;
    newTab?: string;
    reload?: string;
    address?: string;
    power?: string;
    volume?: string;
    island?: string;
    sideButton?: string;
    actionButton?: string;
    volumeUp?: string;
    volumeDown?: string;
    play?: string;
    pause?: string;
    previous?: string;
    next?: string;
    trackpoint?: string;
  };
  /** Clock shown in the status bar. */
  time?: string;
  /** Date label shown next to the clock on iPad and tablet. */
  dateLabel?: string;
  showStatusBar?: boolean;
  /** Home indicator (iPhone) or gesture bar (Android, tablet).
   * Mobile browser: opt-in, shown only when true. */
  showIndicator?: boolean;
  /** Punch-hole camera on the Android frame. Defaults to true. */
  showCamera?: boolean;
  /** Android power button color. Defaults to the coral token. */
  powerButtonColor?: string;
  /** Dynamic Island on the iPhone frame. Defaults to true. */
  showIsland?: boolean;
  /** iPhone Dynamic Island click. Renders the island as a button. */
  onIslandClick?: MouseEventHandler<HTMLButtonElement>;
  /** iPhone side (power) button click. Renders it as a button. */
  onSideButtonClick?: MouseEventHandler<HTMLButtonElement>;
  /** iPhone action button click. Renders it as a button. */
  onActionButtonClick?: MouseEventHandler<HTMLButtonElement>;
  /** iPhone volume up button click. Renders it as a button. */
  onVolumeUpClick?: MouseEventHandler<HTMLButtonElement>;
  /** iPhone volume down button click. Renders it as a button. */
  onVolumeDownClick?: MouseEventHandler<HTMLButtonElement>;
  /** Apple Pencil resting on the iPad top edge. */
  pencil?: boolean;
  /** iPad dock: true for the default dock, or custom dock content. */
  dock?: boolean | ReactNode;
  /** iMac chin background override. */
  chinBackground?: string;
  /** iMac stand (neck and foot) background override. */
  standBackground?: string;
  /** Brand mark in the iMac chin. Defaults to true. */
  showBrandMark?: boolean;
  /** ThinkPad deck (keyboard base) background override. Follows
   * background/gradient when unset. */
  deckBackground?: string;
  /** ThinkPad TrackPoint color. Defaults to the coral token. */
  trackpointColor?: string;
  /** ThinkPad TrackPoint. Defaults to true. */
  showTrackpoint?: boolean;
  /** ThinkPad keyboard rows on the deck. Defaults to true. */
  showKeyboard?: boolean;
  /** Frame width; defaults match the Space device frames. */
  width?: number | string;
  /** Alias for width; an explicit width wins over size. */
  size?: number | string;
  /** Screen aspect ratio override, for example "9 / 19.1". */
  aspectRatio?: string;
  screenBackground?: string;
  screenColor?: string;
  screenStyle?: CSSProperties;
  screenClassName?: string;
  /** Watch face content when no children are given. */
  track?: { title: string; artist?: string; artwork?: string };
  /** Watch track title shorthand, used when track is not given. */
  title?: string;
  /** Watch track artist shorthand, used when track is not given. */
  artist?: string;
  /** Watch artwork image URL, shown above the track title. */
  artwork?: string;
  /** Watch band background override. Follows gradient/background when unset. */
  bandBackground?: string;
  /** Watch band. Defaults to true. */
  showBand?: boolean;
  playing?: boolean;
  /** Watch play/pause button. */
  onTogglePlay?: MouseEventHandler<HTMLButtonElement>;
  /** Watch play button, fired in addition to onTogglePlay while paused. */
  onPlay?: MouseEventHandler<HTMLButtonElement>;
  /** Watch pause button, fired in addition to onTogglePlay while playing. */
  onPause?: MouseEventHandler<HTMLButtonElement>;
  /** Watch previous-track button. Rendered only when set. */
  onPrevious?: MouseEventHandler<HTMLButtonElement>;
  /** Watch next-track button. Rendered only when set. */
  onNext?: MouseEventHandler<HTMLButtonElement>;
  /** Watch activity rings under the clock. Defaults to true. */
  showActivity?: boolean;
  /** Mobile browser back button. Rendered in the top bar when set. */
  onBack?: MouseEventHandler<HTMLButtonElement>;
  /** Mobile browser forward button. Rendered only when set. */
  onForward?: MouseEventHandler<HTMLButtonElement>;
  onTabs?: MouseEventHandler<HTMLButtonElement>;
  onMenu?: MouseEventHandler<HTMLButtonElement>;
  /** Mobile browser reload button. Rendered only when set. */
  onReload?: MouseEventHandler<HTMLButtonElement>;
  /** Android power button. Decorative unless this handler is set. */
  onPowerClick?: MouseEventHandler<HTMLButtonElement>;
  /** Android volume rocker. Decorative unless this handler is set. */
  onVolumeClick?: MouseEventHandler<HTMLButtonElement>;
  /** ThinkPad TrackPoint. Decorative unless this handler is set. */
  onTrackpointClick?: MouseEventHandler<HTMLButtonElement>;
  /** Firefox bottom-bar new-tab button; falls back to onTabs. */
  onNewTab?: MouseEventHandler<HTMLButtonElement>;
  /** Makes the mobile browser omnibox a button; receives the url. */
  onAddressClick?: (url: string) => void;
  /** Root element events. An explicit handler wins over attributes. */
  onClick?: MouseEventHandler<HTMLElement>;
  onDoubleClick?: MouseEventHandler<HTMLElement>;
  onContextMenu?: MouseEventHandler<HTMLElement>;
  onMouseEnter?: MouseEventHandler<HTMLElement>;
  onMouseLeave?: MouseEventHandler<HTMLElement>;
  onMouseDown?: MouseEventHandler<HTMLElement>;
  onMouseUp?: MouseEventHandler<HTMLElement>;
  onMouseMove?: MouseEventHandler<HTMLElement>;
  onTouchStart?: TouchEventHandler<HTMLElement>;
  onTouchEnd?: TouchEventHandler<HTMLElement>;
  onFocus?: FocusEventHandler<HTMLElement>;
  onBlur?: FocusEventHandler<HTMLElement>;
  onKeyDown?: KeyboardEventHandler<HTMLElement>;
  onKeyUp?: KeyboardEventHandler<HTMLElement>;
  onWheel?: WheelEventHandler<HTMLElement>;
  /** Text color for the frame and, unless screenColor is set, the screen. */
  color?: string;
  /** Solid frame background, used when gradient is not enabled. */
  background?: string;
  /** Gradient frame background; false forces the solid background. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  /** Gradient angle in degrees. Defaults to 150. */
  gradientAngle?: number;
  /** Frame corner radius. Applied to every variant shell. */
  radius?: number | string;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
}

const shadowLg = "var(--stackdiorama-shadow-lg)";
const surface = "var(--stackdiorama-surface)";
const ink = "var(--stackdiorama-text)";

function frameBackground(props: DeviceFrameProps, fallback: string): string {
  if (props.gradient) {
    const via = props.gradientVia ? `, ${safeColor(props.gradientVia, "#ff8a47")}` : "";
    return safeGradient(`linear-gradient(${Number.isFinite(props.gradientAngle) ? props.gradientAngle : 150}deg, ${safeColor(props.gradientFrom, "#ff5a5f")}${via}, ${safeColor(props.gradientTo, "#ff8a47")})`);
  }
  if (props.gradient === false) return props.background ?? "#23272f";
  return props.background ?? fallback;
}

function StatusIcons({ android = false }: { android?: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{ display: "inline-flex", gap: 5, alignItems: "center" }}
    >
      {!android ? (
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" opacity=".35" />
        </svg>
      ) : null}
      <svg
        width="16"
        height="11"
        viewBox="0 0 16 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M1.5 4a10 10 0 0 1 13 0M4 7a6.4 6.4 0 0 1 8 0" />
        <circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none" />
      </svg>
      {android ? (
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <path d="M1 11 16 0v11Z" opacity=".9" />
        </svg>
      ) : null}
      <svg width={android ? 23 : 25} height="12" viewBox="0 0 27 12">
        <rect
          x=".7"
          y=".7"
          width="21"
          height="10.6"
          rx="3.4"
          fill="none"
          stroke="currentColor"
          opacity=".4"
        />
        <rect x="2.2" y="2.2" width="15" height="7.6" rx="2" fill="currentColor" />
        <path d="M24.5 4v4a2.2 2.2 0 0 0 0-4Z" fill="currentColor" opacity=".5" />
      </svg>
    </span>
  );
}

function StatusBar({
  time,
  android = false,
  padding = "13px 24px 2px",
  fontSize = 12.5,
}: {
  time: string;
  android?: boolean;
  padding?: string;
  fontSize?: number | string;
}) {
  return (
    <div
      className="stackdiorama-device__statusbar"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding,
        fontSize,
        fontWeight: 700,
        flex: "none",
        position: "relative",
        zIndex: 4,
      }}
    >
      <span>{time}</span>
      <StatusIcons android={android} />
    </div>
  );
}

function Screen({
  props,
  aspectRatio,
  borderRadius,
  dark = false,
  children,
}: {
  props: DeviceFrameProps;
  aspectRatio: string;
  borderRadius: number | string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`stackdiorama-device__screen ${props.screenClassName ?? ""}`.trim()}
      style={{
        background: safeBackground(props.screenBackground ?? (dark ? "#101318" : surface)),
        color: optionalColor(props.screenColor ?? props.color ?? (dark ? "#ffffff" : ink)),
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        textAlign: "left",
        position: "relative",
        aspectRatio: props.aspectRatio ?? aspectRatio,
        borderRadius,
        fontFamily: "var(--stackdiorama-font)",
        ...props.screenStyle,
      }}
    >
      {children}
    </div>
  );
}

function ScreenBody({ children }: { children: ReactNode }) {
  return (
    <div style={{ flex: 1, overflow: "hidden", minHeight: 0 }}>{children}</div>
  );
}

function HwButton({
  style,
  label,
  onClick,
}: {
  style: CSSProperties;
  label?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}) {
  const hwStyle: CSSProperties = {
    position: "absolute",
    background: "#3a4049",
    borderRadius: 3,
    zIndex: 0,
    ...style,
  };
  if (!onClick) return <span aria-hidden="true" style={hwStyle} />;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{
        ...hwStyle,
        border: "none",
        padding: 0,
        cursor: "pointer",
        font: "inherit",
      }}
    />
  );
}

function Indicator({ width, height, opacity }: { width: number; height: number; opacity: number }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width,
        height,
        borderRadius: 99,
        background: "currentColor",
        opacity,
        margin: "5px auto 7px",
        flex: "none",
      }}
    />
  );
}

function IPhoneFrame(props: DeviceFrameProps) {
  // Screen corners follow the shell radius (46 default, 36 screen).
  const screenRadius =
    typeof props.radius === "number"
      ? Math.max(0, props.radius - 10)
      : typeof props.radius === "string" &&
          /^-?[\d.]+(px|rem|em|%)$/.test(props.radius.trim())
        ? `calc(${props.radius.trim()} - 10px)`
        : 36;
  const islandStyle: CSSProperties = {
    position: "absolute",
    top: 11,
    left: "50%",
    transform: "translateX(-50%)",
    width: 82,
    height: 27,
    background: "#000",
    borderRadius: 99,
    zIndex: 5,
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingRight: 9,
  };
  const islandCamera = (
    <i
      aria-hidden="true"
      style={{
        width: 9,
        height: 9,
        borderRadius: "50%",
        background: "#1e2a3a",
        boxShadow: "inset 0 0 2px #4a6a8a",
      }}
    />
  );
  return (
    <>
      <HwButton
        label={props.labels?.sideButton ?? "Side button"}
        onClick={props.onSideButtonClick}
        style={{ right: -3, top: 170, width: 3, height: 92 }}
      />
      <HwButton
        label={props.labels?.actionButton ?? "Action button"}
        onClick={props.onActionButtonClick}
        style={{ left: -3, top: 140, width: 3, height: 34 }}
      />
      <HwButton
        label={props.labels?.volumeUp ?? "Volume up"}
        onClick={props.onVolumeUpClick}
        style={{ left: -3, top: 186, width: 3, height: 58 }}
      />
      <HwButton
        label={props.labels?.volumeDown ?? "Volume down"}
        onClick={props.onVolumeDownClick}
        style={{ left: -3, top: 252, width: 3, height: 58 }}
      />
      <Screen props={props} aspectRatio="9 / 19.1" borderRadius={screenRadius}>
        {props.showIsland === false ? null : props.onIslandClick ? (
          <button
            type="button"
            aria-label={props.labels?.island ?? "Dynamic Island"}
            className="stackdiorama-device__island"
            onClick={props.onIslandClick}
            style={{
              ...islandStyle,
              border: "none",
              cursor: "pointer",
              font: "inherit",
            }}
          >
            {islandCamera}
          </button>
        ) : (
          <div
            aria-hidden="true"
            className="stackdiorama-device__island"
            style={islandStyle}
          >
            {islandCamera}
          </div>
        )}
        {props.showStatusBar !== false ? (
          <StatusBar time={props.time ?? "9:41"} />
        ) : null}
        <ScreenBody>{props.children}</ScreenBody>
        {props.showIndicator !== false ? (
          <Indicator width={124} height={5} opacity={0.85} />
        ) : null}
      </Screen>
    </>
  );
}

function PixelFrame(props: DeviceFrameProps) {
  // Screen corners follow the shell radius (38 default, 29 screen).
  const screenRadius =
    typeof props.radius === "number"
      ? Math.max(0, props.radius - 9)
      : typeof props.radius === "string" &&
          /^-?[\d.]+(px|rem|em|%)$/.test(props.radius.trim())
        ? `calc(${props.radius.trim()} - 9px)`
        : 29;
  return (
    <>
      <HwButton
        label={props.labels?.power ?? "Power button"}
        onClick={props.onPowerClick}
        style={{
          right: -3,
          top: 150,
          width: 3,
          height: 52,
          background: safeBackground(props.powerButtonColor ?? "var(--stackdiorama-coral)"),
        }}
      />
      <HwButton
        label={props.labels?.volume ?? "Volume rocker"}
        onClick={props.onVolumeClick}
        style={{ right: -3, top: 214, width: 3, height: 92 }}
      />
      <Screen props={props} aspectRatio="9 / 19.4" borderRadius={screenRadius}>
        {props.showCamera !== false ? (
          <div
            aria-hidden="true"
            className="stackdiorama-device__punch"
            style={{
              position: "absolute",
              top: 12,
              left: "50%",
              transform: "translateX(-50%)",
              width: 15,
              height: 15,
              borderRadius: "50%",
              background: "#000",
              zIndex: 5,
              boxShadow: "inset 0 0 3px #35506e",
            }}
          />
        ) : null}
        {props.showStatusBar !== false ? (
          <StatusBar time={props.time ?? "11:15"} android padding="11px 18px 2px" fontSize={12} />
        ) : null}
        <ScreenBody>{props.children}</ScreenBody>
        {props.showIndicator !== false ? (
          <Indicator width={104} height={4} opacity={0.7} />
        ) : null}
      </Screen>
    </>
  );
}

function BarButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      tabIndex={onClick ? undefined : -1}
      style={{
        width: 38,
        height: 38,
        border: "none",
        background: "transparent",
        borderRadius: "50%",
        flex: "none",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--stackdiorama-muted)",
        position: "relative",
        cursor: safeStyleValue(onClick ? "pointer" : "default"),
        font: "inherit",
      }}
    >
      {children}
    </button>
  );
}

function LockIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--stackdiorama-teal)"
      strokeWidth="2"
      strokeLinecap="round"
      style={{ flex: "none" }}
    >
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function Omnibox({ props, browser }: { props: DeviceFrameProps; browser: DeviceFrameBrowser }) {
  const url = props.url ?? "stackdio.id/oru";
  const displayUrl = url.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "");
  const slash = displayUrl.indexOf("/");
  const host = slash === -1 ? displayUrl : displayUrl.slice(0, slash);
  const path = slash === -1 ? "" : displayUrl.slice(slash);
  return (
    <div
      className="stackdiorama-device__omnibox"
      role={props.onAddressClick ? undefined : "group"}
      aria-label={props.onAddressClick ? undefined : props.labels?.address}
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        gap: 7,
        background:
          safeBackground(props.omniboxBackground ??
          (browser === "safari" || browser === "firefox"
            ? surface
            : "var(--stackdiorama-surface-2)")),
        border:
          safeStyleValue(browser === "firefox"
            ? "1.5px solid var(--stackdiorama-border-2)"
            : browser === "safari"
              ? "1px solid var(--stackdiorama-border)"
              : "none"),
        boxShadow: safeStyleValue(browser === "safari" ? "var(--stackdiorama-shadow)" : undefined),
        borderRadius: browser === "firefox" ? 10 : 99,
        height: 40,
        padding: "0 14px",
        fontSize: 13,
        fontWeight: 600,
        minWidth: 0,
        justifyContent: browser === "safari" ? "center" : undefined,
      }}
    >
      {(() => {
        const content = (
          <>
            {props.secure !== false && !/^http:\/\//i.test(url) ? <LockIcon /> : null}
            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              <span style={{ color: optionalColor(ink) }}>{host}</span>
              {browser !== "safari" && path ? (
                <span style={{ color: "var(--stackdiorama-faint)", fontWeight: 500 }}>{path}</span>
              ) : null}
            </span>
          </>
        );
        return props.onAddressClick ? (
          <button
            type="button"
            aria-label={props.labels?.address ?? `Address: ${url}`}
            onClick={() => props.onAddressClick?.(url)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              flex: 1,
              minWidth: 0,
              justifyContent: browser === "safari" ? "center" : undefined,
              border: "none",
              background: "transparent",
              padding: 0,
              font: "inherit",
              color: "inherit",
              cursor: "pointer",
            }}
          >
            {content}
          </button>
        ) : (
          content
        );
      })()}
    </div>
  );
}

function BrowserBar({ props, browser }: { props: DeviceFrameProps; browser: DeviceFrameBrowser }) {
  const bottom = browser === "safari" || browser === "edge";
  const chevron = (dir: "left" | "right") => (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === "left" ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"} />
    </svg>
  );
  const dots = (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="12" cy="19" r="1.8" />
    </svg>
  );
  const menu = (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
  return (
    <div
      className={`stackdiorama-device__browser-bar stackdiorama-device__browser-bar--${browser}`}
      style={{
        flex: "none",
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 12px",
        background:
          safeBackground(props.barBackground ??
          (browser === "safari"
            ? "color-mix(in srgb, var(--stackdiorama-surface) 86%, transparent)"
            : surface)),
        backdropFilter: safeStyleValue(browser === "safari" ? "blur(12px)" : undefined),
        borderBottom: safeStyleValue(bottom ? "none" : "1px solid var(--stackdiorama-border)"),
        borderTop: safeStyleValue(bottom ? "1px solid var(--stackdiorama-border)" : "none"),
        position: "relative",
        zIndex: 3,
      }}
    >
      {bottom || (browser === "chrome" && props.onBack) ? (
        <BarButton label={props.labels?.back ?? "Back"} onClick={props.onBack}>{chevron("left")}</BarButton>
      ) : null}
      {browser !== "firefox" && props.onForward ? (
        <BarButton label={props.labels?.forward ?? "Forward"} onClick={props.onForward}>{chevron("right")}</BarButton>
      ) : null}
      <Omnibox props={props} browser={browser} />
      {props.onReload ? (
        <BarButton label={props.labels?.reload ?? "Reload"} onClick={props.onReload}>
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 12a8 8 0 1 1-2.34-5.66" />
            <path d="M20 3v4h-4" />
          </svg>
        </BarButton>
      ) : null}
      {browser === "chrome" ? (
        <>
          <BarButton label={props.labels?.tabs ?? "Tabs"} onClick={props.onTabs}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 800,
                border: "2px solid currentColor",
                borderRadius: 6,
                width: 20,
                height: 20,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {Number.isFinite(props.tabCount) ? Math.min(99, Math.max(0, Math.floor(props.tabCount as number))) : 3}
            </span>
          </BarButton>
          <BarButton label={props.labels?.menu ?? "Chrome menu"} onClick={props.onMenu}>{dots}</BarButton>
        </>
      ) : null}
      {browser === "safari" ? (
        <>
          <BarButton label={props.labels?.tabs ?? "Tabs"} onClick={props.onTabs}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="m12 3 9 5-9 5-9-5 9-5Z" />
              <path d="m3 13 9 5 9-5" />
            </svg>
          </BarButton>
          {props.onMenu ? (
            <BarButton label={props.labels?.menu ?? "Safari menu"} onClick={props.onMenu}>{dots}</BarButton>
          ) : null}
        </>
      ) : null}
      {browser === "firefox" ? (
        <>
          <BarButton label={props.labels?.tabs ?? "Tabs"} onClick={props.onTabs}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 800,
                border: "2px solid currentColor",
                borderRadius: 6,
                width: 20,
                height: 20,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {Number.isFinite(props.tabCount) ? Math.min(99, Math.max(0, Math.floor(props.tabCount as number))) : 3}
            </span>
          </BarButton>
          <BarButton label={props.labels?.menu ?? "Firefox menu"} onClick={props.onMenu}>{dots}</BarButton>
        </>
      ) : null}
      {browser === "edge" ? (
        <>
          {props.onTabs ? (
            <BarButton label={props.labels?.tabs ?? "Tabs"} onClick={props.onTabs}>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  border: "2px solid currentColor",
                  borderRadius: 6,
                  width: 20,
                  height: 20,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {Number.isFinite(props.tabCount) ? Math.min(99, Math.max(0, Math.floor(props.tabCount as number))) : 3}
              </span>
            </BarButton>
          ) : null}
          <BarButton label={props.labels?.menu ?? "Edge menu"} onClick={props.onMenu}>{menu}</BarButton>
        </>
      ) : null}
    </div>
  );
}

function MobileBrowserFrameInner(props: DeviceFrameProps, browser: DeviceFrameBrowser) {
  const bottom = browser === "safari" || browser === "edge";
  const screenRadius =
    typeof props.radius === "number"
      ? Math.max(0, props.radius - 9)
      : typeof props.radius === "string" &&
          /^-?[\d.]+(px|rem|em|%)$/.test(props.radius.trim())
        ? `calc(${props.radius.trim()} - 9px)`
        : 31;
  return (
    <Screen props={props} aspectRatio="9 / 18.6" borderRadius={screenRadius}>
      {props.showStatusBar !== false ? (
        <StatusBar time={props.time ?? "11:15"} android padding="11px 18px 2px" fontSize={12} />
      ) : null}
      {!bottom && props.showBrowserBar !== false ? <BrowserBar props={props} browser={browser} /> : null}
      <ScreenBody>{props.children}</ScreenBody>
      {browser === "firefox" && props.showBrowserBar !== false ? (
        <div
          className="stackdiorama-device__browser-nav"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            padding: "6px 10px",
            borderTop: "1px solid var(--stackdiorama-border)",
            background: safeBackground(props.barBackground ?? surface),
            flex: "none",
            color: "var(--stackdiorama-muted)",
            fontSize: 16,
          }}
        >
          {(
            [
              [props.labels?.back ?? "Back", props.onBack, "\u2039"],
              [props.labels?.forward ?? "Forward", props.onForward, "\u203a"],
              [props.labels?.newTab ?? "New tab", props.onNewTab ?? props.onTabs, "+"],
              [props.labels?.menu ?? "Firefox menu", props.onMenu, "\u2630"],
            ] as const
          ).map(([label, handler, glyph], navIndex) => (
            <button
              key={navIndex}
              type="button"
              aria-label={label}
              onClick={handler}
              tabIndex={handler ? undefined : -1}
              style={{
                border: "none",
                background: "transparent",
                color: "inherit",
                font: "inherit",
                padding: "2px 10px",
                cursor: safeStyleValue(handler ? "pointer" : "default"),
              }}
            >
              {glyph}
            </button>
          ))}
        </div>
      ) : null}
      {bottom && props.showBrowserBar !== false ? <BrowserBar props={props} browser={browser} /> : null}
      {props.showIndicator === true ? <Indicator width={104} height={4} opacity={0.7} /> : null}
    </Screen>
  );
}

function BrandMark({ width = "2.4cqw", height = "2.9cqw" }: { width?: string; height?: string }) {
  return (
    <svg viewBox="0 0 712 828" aria-hidden="true" style={{ width, height, opacity: 0.75 }}>
      <path fill="#ffc145" d="m711 565-86-49-87 49 36 25-219 126-218-124 33-23-88-50-80 42-2 66 355 200 355-201Z" />
      <path fill="#ff8a47" d="m711 386-89-50-89 51 46 28-226 128-222-127 44-28-88-50-86 48-1 63 78 50 276 154 356-204Z" />
      <path fill="#ff5a5f" d="M360 0 162 110l-1 57 52 29 146-82 207 122-211 123L49 180 0 208l2 60 351 201 358-205v-60Z" />
      <path fill="#ff8a47" d="m214 256 88 52 54-29 54 29 90-51-142-82Z" />
    </svg>
  );
}

function IMacFrame(props: DeviceFrameProps) {
  const radius =
    typeof props.radius === "number" ? `${props.radius}px` : (props.radius ?? "1.9cqw");
  // gradient: false forces a solid frame, chin and stand included.
  const solid = props.gradient === false ? (props.background ?? "#23272f") : undefined;
  const chinBackground =
    props.chinBackground ?? solid ?? "linear-gradient(120deg,#ffd9db,#ffe9d6 55%,#fff3d6)";
  const neckBackground =
    props.standBackground ?? solid ?? "linear-gradient(180deg,#c9ced6,#9aa1ad)";
  const footBackground =
    props.standBackground ?? solid ?? "linear-gradient(180deg,#b9c0cc,#8a929f)";
  return (
    <>
      <div
        style={{
          borderRadius: `${radius} ${radius} 0 0`,
          background: safeBackground(frameBackground(props, "#101318")),
          padding: "1.7cqw 1.7cqw 0",
          boxShadow: safeStyleValue(shadowLg),
        }}
      >
        <Screen props={props} aspectRatio="16 / 9.4" borderRadius=".7cqw .7cqw 0 0">
          <ScreenBody>{props.children}</ScreenBody>
        </Screen>
      </div>
      <div
        aria-hidden="true"
        className="stackdiorama-device__chin"
        style={{
          height: "6.2cqw",
          borderRadius: `0 0 ${radius} ${radius}`,
          background: safeBackground(chinBackground),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {props.showBrandMark !== false ? <BrandMark /> : null}
      </div>
      <div
        aria-hidden="true"
        className="stackdiorama-device__stand"
        style={{
          width: "17.9cqw",
          height: "7.6cqw",
          margin: "0 auto",
          background: safeBackground(neckBackground),
          clipPath: "polygon(18% 0,82% 0,96% 100%,4% 100%)",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          width: "29.8cqw",
          height: "1.45cqw",
          margin: "0 auto",
          borderRadius: ".7cqw",
          background: safeBackground(footBackground),
        }}
      />
    </>
  );
}

function LaptopFrame(
  props: DeviceFrameProps,
  kind: "macbook-pro" | "macbook-air" | "thinkpad",
) {
  const thinkpad = kind === "thinkpad";
  const air = kind === "macbook-air";
  const lidBackground =
    thinkpad && props.gradient === false && props.background === undefined
      ? "#1a1d22"
      : frameBackground(
          props,
          thinkpad ? "#1a1d22" : air ? "linear-gradient(160deg,#2b3038,#171b21)" : "#101318",
        );
  // A customized laptop frame colors the whole shell: lid, notch and deck.
  // Without background/gradient props the default two-tone shell is kept.
  const customFrame =
    props.background !== undefined || props.gradient !== undefined;
  const radiusValue =
    typeof props.radius === "number" ? `${props.radius}px` : props.radius;
  return (
    <>
      <div
        style={{
          borderRadius:
            props.radius ??
            (thinkpad ? "1.2cqw 1.2cqw .45cqw .45cqw" : "2.35cqw 2.35cqw .6cqw .6cqw"),
          background: safeBackground(lidBackground),
          padding: thinkpad
            ? "2.95cqw 2.35cqw 2.65cqw"
            : air
              ? "1.3cqw 1.3cqw 1.6cqw"
              : "1.8cqw 1.8cqw 2.1cqw",
          boxShadow: safeStyleValue(shadowLg),
          position: "relative",
        }}
      >
        <Screen
          props={props}
          aspectRatio="16 / 10.2"
          borderRadius={thinkpad ? ".45cqw" : "1cqw"}
        >
          {kind === "macbook-pro" ? (
            <div
              aria-hidden="true"
              className="stackdiorama-device__notch"
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "17.4cqw",
                height: "2.8cqw",
                background: safeBackground(customFrame ? lidBackground : "#101318"),
                borderRadius: "0 0 1.5cqw 1.5cqw",
                zIndex: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <i style={{ width: "1cqw", height: "1cqw", borderRadius: "50%", background: "#1e2a3a" }} />
            </div>
          ) : null}
          <ScreenBody>{props.children}</ScreenBody>
        </Screen>
      </div>
      <div
        aria-hidden={thinkpad && props.onTrackpointClick ? undefined : "true"}
        className="stackdiorama-device__deck"
        style={{
          height: thinkpad ? "6.5cqw" : air ? "2.65cqw" : "3.8cqw",
          margin: "0 -5cqw",
          borderRadius:
            radiusValue !== undefined
              ? `.6cqw .6cqw ${radiusValue} ${radiusValue}`
              : ".6cqw .6cqw 2.35cqw 2.35cqw",
          position: "relative",
          background:
            safeBackground(thinkpad && props.deckBackground !== undefined
              ? props.deckBackground
              : customFrame
                ? lidBackground
                : thinkpad
                  ? "linear-gradient(180deg,#23272f,#14171c)"
                  : air
                    ? "linear-gradient(180deg,#4a5160,#2b3038)"
                    : "linear-gradient(180deg,#3a4049,#23272f)"),
          clipPath: "polygon(3.5% 0,96.5% 0,100% 100%,0 100%)",
        }}
      >
        {thinkpad ? (
          <>
            {props.showKeyboard !== false ? (
              <span
                aria-hidden="true"
                className="stackdiorama-device__keyboard"
                style={{
                  position: "absolute",
                  inset: ".9cqw 12% auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: ".45cqw",
                }}
              >
                {[0, 1].map((row) => (
                  <i
                    key={row}
                    style={{
                      height: ".9cqw",
                      borderRadius: ".3cqw",
                      background:
                        "repeating-linear-gradient(90deg,#343a44 0 3.2cqw,transparent 3.2cqw 3.8cqw)",
                    }}
                  />
                ))}
              </span>
            ) : null}
            {props.showTrackpoint === false ? null : props.onTrackpointClick ? (
              <button
                type="button"
                aria-label={props.labels?.trackpoint ?? "TrackPoint"}
                onClick={props.onTrackpointClick}
                className="stackdiorama-device__trackpoint"
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "2.5cqw",
                  transform: "translateX(-50%)",
                  width: "1.65cqw",
                  height: "1.65cqw",
                  borderRadius: "50%",
                  background: safeBackground(props.trackpointColor ?? "var(--stackdiorama-coral)"),
                  boxShadow: "0 1px 4px rgba(0,0,0,.5)",
                  zIndex: 2,
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  font: "inherit",
                }}
              />
            ) : (
              <span
                aria-hidden="true"
                className="stackdiorama-device__trackpoint"
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "2.5cqw",
                  transform: "translateX(-50%)",
                  width: "1.65cqw",
                  height: "1.65cqw",
                  borderRadius: "50%",
                  background: safeBackground(props.trackpointColor ?? "var(--stackdiorama-coral)"),
                  boxShadow: "0 1px 4px rgba(0,0,0,.5)",
                  zIndex: 2,
                }}
              />
            )}
          </>
        ) : (
          <span
            style={{
              position: "absolute",
              top: ".45cqw",
              left: "50%",
              transform: "translateX(-50%)",
              width: "19.1cqw",
              height: "1cqw",
              borderRadius: "0 0 1.2cqw 1.2cqw",
              background: "rgba(255,255,255,.14)",
            }}
          />
        )}
      </div>
    </>
  );
}

function WideStatusBar({ props, tablet = false }: { props: DeviceFrameProps; tablet?: boolean }) {
  return (
    <div
      className="stackdiorama-device__statusbar"
      style={{
        display: "flex",
        alignItems: "center",
        gap: tablet ? "1.7cqw" : "1.6cqw",
        padding: tablet ? "1.35cqw 3cqw .3cqw" : "1.5cqw 3.2cqw .4cqw",
        fontSize: tablet ? "1.8cqw" : "1.85cqw",
        fontWeight: 700,
        flex: "none",
        background: safeBackground(surface),
      }}
    >
      <span>{props.time ?? "11:15"}</span>
      {props.dateLabel !== "" ? <span>{props.dateLabel ?? "Thu 31 Dec"}</span> : null}
      <span style={{ flex: 1 }} />
      <svg viewBox="0 0 46 14" aria-hidden="true" style={{ display: "block", width: "2.9cqw", height: "auto" }}>
        <g fill="currentColor">
          <rect x="0" y="9" width="3" height="5" rx="1" />
          <rect x="5" y="6.5" width="3" height="7.5" rx="1" />
          <rect x="10" y="4" width="3" height="10" rx="1" />
          <rect x="15" y="1.5" width="3" height="12.5" rx="1" opacity=".35" />
          <rect x="24" y="2.5" width="17" height="9" rx="2.5" fill="none" stroke="currentColor" opacity=".5" />
          <rect x="25.8" y="4.3" width="11" height="5.4" rx="1.2" />
          <rect x="42.5" y="5.5" width="2.4" height="3.4" rx="1" opacity=".5" />
        </g>
      </svg>
    </div>
  );
}

const dockColors = ["#ff5a5f", "#ff8a47", "#ffc145", "#147a6b", "#4a7dd9"];

function IPadFrame(props: DeviceFrameProps) {
  return (
    <>
      {props.pencil ? (
        <span
          aria-hidden="true"
          className="stackdiorama-device__pencil"
          style={{
            position: "absolute",
            top: "-1.55cqw",
            right: "9cqw",
            width: "34cqw",
            height: "1.55cqw",
            borderRadius: 99,
            zIndex: 4,
            background: "linear-gradient(180deg,#ffffff,#d8dce3)",
            boxShadow: "0 .45cqw 1.2cqw rgba(20,23,28,.28)",
          }}
        />
      ) : null}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: ".75cqw",
          left: "50%",
          transform: "translateX(-50%)",
          width: "1.05cqw",
          height: "1.05cqw",
          borderRadius: "50%",
          background: "#35506e",
          boxShadow: "inset 0 0 .3cqw #101318",
          zIndex: 3,
        }}
      />
      <Screen props={props} aspectRatio="4 / 3" borderRadius={props.radius ?? "2.7cqw"}>
        {props.showStatusBar !== false ? <WideStatusBar props={props} /> : null}
        <ScreenBody>{props.children}</ScreenBody>
        {props.dock ? (
          <div
            aria-label="Dock"
            className="stackdiorama-device__dock"
            style={{
              position: "absolute",
              left: "50%",
              bottom: "2.2cqw",
              transform: "translateX(-50%)",
              zIndex: 5,
              display: "flex",
              gap: "1.9cqw",
              padding: "1.6cqw 2.2cqw",
              borderRadius: "3.4cqw",
              background: "color-mix(in srgb, var(--stackdiorama-surface) 62%, transparent)",
              backdropFilter: "blur(14px)",
              boxShadow: "0 1.6cqw 4cqw -1.2cqw rgba(20,23,28,.35)",
              border: "1px solid color-mix(in srgb, var(--stackdiorama-border-2) 60%, transparent)",
            }}
          >
            {props.dock === true
              ? dockColors.map((color) => (
                  <span
                    key={color}
                    aria-hidden="true"
                    style={{
                      width: "7.2cqw",
                      height: "7.2cqw",
                      borderRadius: "2cqw",
                      background: safeBackground(color),
                      flex: "none",
                    }}
                  />
                ))
              : props.dock}
          </div>
        ) : null}
      </Screen>
    </>
  );
}

function TabletFrame(props: DeviceFrameProps) {
  return (
    <>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: ".6cqw",
          left: "50%",
          transform: "translateX(-50%)",
          width: "1cqw",
          height: "1cqw",
          borderRadius: "50%",
          background: "#35506e",
          zIndex: 3,
        }}
      />
      <Screen
        props={props}
        aspectRatio="16 / 10"
        borderRadius={
          props.radius === undefined
            ? "2cqw"
            : typeof props.radius === "number"
              ? Math.max(0, props.radius - 10)
              : props.radius
        }
      >
        {props.showStatusBar !== false ? <WideStatusBar props={props} tablet /> : null}
        <ScreenBody>{props.children}</ScreenBody>
        {props.showIndicator !== false ? (
          <Indicator width={104} height={4} opacity={0.7} />
        ) : null}
      </Screen>
    </>
  );
}

function WatchFrame(props: DeviceFrameProps) {
  const title = props.track?.title ?? props.title;
  const artist = props.track?.artist ?? props.artist;
  const artwork = props.track?.artwork ?? props.artwork;
  const playHandler =
    props.onTogglePlay || props.onPlay || props.onPause
      ? (event: Parameters<MouseEventHandler<HTMLButtonElement>>[0]) => {
          props.onTogglePlay?.(event);
          if (props.playing) props.onPause?.(event);
          else props.onPlay?.(event);
        }
      : undefined;
  const band = (top: boolean): CSSProperties => ({
    width: props.width ? "40.45%" : 72,
    height: props.width ? undefined : 44,
    aspectRatio: props.width ? "72 / 44" : undefined,
    margin: "0 auto",
    background:
      safeBackground(props.bandBackground ??
      (props.gradient === false
        ? (props.background ?? "#23272f")
        : props.gradient
          ? frameBackground(props, "#23272f")
          : top
            ? "linear-gradient(180deg,var(--stackdiorama-coral),var(--stackdiorama-orange))"
            : "linear-gradient(180deg,var(--stackdiorama-orange),var(--stackdiorama-gold))")),
    borderRadius: top ? "14px 14px 4px 4px" : "4px 4px 14px 14px",
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {props.showBand !== false ? (
        <div aria-hidden="true" className="stackdiorama-device__band" style={band(true)} />
      ) : null}
      <div
        style={{
          width: props.width ? "100%" : 178,
          padding: 9,
          borderRadius: props.radius ?? 42,
          background: safeBackground(frameBackground(props, "linear-gradient(160deg,#454c58,#14171c 65%)")),
          boxShadow: safeStyleValue(shadowLg),
          position: "relative",
          zIndex: 1,
          boxSizing: "border-box",
        }}
      >
        <span aria-hidden="true" style={{ position: "absolute", right: -5, top: 52, width: 6, height: 26, borderRadius: 3, background: "#565f6d" }} />
        <span aria-hidden="true" style={{ position: "absolute", right: -4, top: 92, width: 4, height: 38, borderRadius: 2, background: "#454c58" }} />
        <Screen
          props={props}
          aspectRatio="4 / 4.9"
          borderRadius={
            typeof props.radius === "number"
              ? Math.max(0, props.radius - 8)
              : typeof props.radius === "string" &&
                  /^-?[\d.]+(px|rem|em|%)$/.test(props.radius.trim())
                ? `calc(${props.radius.trim()} - 8px)`
                : 34
          }
          dark
        >
          <div style={{ padding: "12px 13px", display: "flex", flexDirection: "column", gap: 6, height: "100%", boxSizing: "border-box", overflow: "hidden", background: safeBackground(props.screenBackground ?? (props.gradient === false ? "#101318" : "linear-gradient(170deg,#20242c,#101318)")) }}>
            {props.children ?? (
              <>
                <div>
                  {props.dateLabel !== "" ? (
                    <div style={{ color: optionalColor(props.screenColor ?? props.color ?? "var(--stackdiorama-gold)"), fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>
                      {props.dateLabel ?? "Thu 31 Dec"}
                    </div>
                  ) : null}
                  <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-.02em", lineHeight: 1 }}>
                    {props.time ?? "11:15"}
                  </div>
                </div>
                {props.showActivity !== false ? (
                  <div aria-hidden="true" className="stackdiorama-device__rings" style={{ display: "flex", gap: 6 }}>
                    {[
                      ["78%", "var(--stackdiorama-coral)"],
                      ["55%", "var(--stackdiorama-gold)"],
                      ["88%", "var(--stackdiorama-teal-light, #2dd4bf)"],
                    ].map(([fill, ringColor]) => (
                      <span key={ringColor} style={{ flex: 1, height: 5, borderRadius: 99, background: "#343a44", overflow: "hidden", position: "relative" }}>
                        <i style={{ position: "absolute", inset: "0 auto 0 0", width: fill, borderRadius: 99, background: safeBackground(ringColor) }} />
                      </span>
                    ))}
                  </div>
                ) : null}
                {artwork ? (
                  <img
                    src={artwork}
                    alt=""
                    className="stackdiorama-device__artwork"
                    style={{ width: "100%", height: 36, borderRadius: 11, objectFit: "cover", display: "block", flex: "none" }}
                  />
                ) : null}
                {title || artist ? (
                  <div style={{ minWidth: 0 }}>
                    {title ? (
                      <b style={{ fontSize: 12.5, display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {title}
                      </b>
                    ) : null}
                    {artist ? (
                      <small style={{ color: optionalColor(props.screenColor ?? props.color ?? "#a6aebb"), fontSize: 11, display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{artist}</small>
                    ) : null}
                  </div>
                ) : null}
                {title || artist || artwork || playHandler || props.onPrevious || props.onNext ? (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: "auto" }}>
                    {props.onPrevious ? (
                      <button type="button" aria-label={props.labels?.previous ?? "Previous track"} onClick={props.onPrevious}
                        style={{ border: "none", background: "rgba(255,255,255,.12)", color: "#fff", width: 36, height: 36, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5.5v13L9.5 12Z" /></svg>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      aria-label={props.playing ? (props.labels?.pause ?? "Pause") : (props.labels?.play ?? "Play")}
                      onClick={playHandler}
                      tabIndex={playHandler ? undefined : -1}
                      style={{
                        border: "none",
                        background: "var(--stackdiorama-coral)",
                        color: "#fff",
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: safeStyleValue(playHandler ? "pointer" : "default"),
                        padding: 0,
                        flex: "none",
                      }}
                    >
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        {props.playing ? (
                          <>
                            <rect x="6" y="5" width="4" height="14" rx="1" />
                            <rect x="14" y="5" width="4" height="14" rx="1" />
                          </>
                        ) : (
                          <path d="M8 5.5v13l11-6.5Z" />
                        )}
                      </svg>
                    </button>
                    {props.onNext ? (
                      <button type="button" aria-label={props.labels?.next ?? "Next track"} onClick={props.onNext}
                        style={{ border: "none", background: "rgba(255,255,255,.12)", color: "#fff", width: 36, height: 36, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5.5v13L14.5 12Z" /></svg>
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </>
            )}
          </div>
        </Screen>
      </div>
      {props.showBand !== false ? (
        <div aria-hidden="true" className="stackdiorama-device__band" style={band(false)} />
      ) : null}
    </div>
  );
}

const phoneShell = (
  props: DeviceFrameProps,
  fallback: string,
  padding: number,
  radius: number,
  inset: string,
): CSSProperties => ({
  position: "relative",
  width: props.width ?? "min(298px, 100%)",
  flex: "none",
  padding,
  borderRadius: props.radius ?? radius,
  background: safeBackground(frameBackground(props, fallback)),
  boxShadow: safeStyleValue(`${shadowLg}, inset 0 0 0 2px ${inset}`),
  boxSizing: "border-box",
  marginInline: "auto",
});

export function DeviceFrame(input: DeviceFrameProps) {
  const props: DeviceFrameProps = { ...input, width: input.width ?? input.size };
  const variant = props.variant ?? "iphone";
  const { attributes, className = "", style } = props;
  const root = (content: ReactNode, rootStyle: CSSProperties) => (
    <div
      {...attributes}
      data-variant={variant}
      onClick={props.onClick ?? attributes?.onClick}
      onDoubleClick={props.onDoubleClick ?? attributes?.onDoubleClick}
      onContextMenu={props.onContextMenu ?? attributes?.onContextMenu}
      onMouseEnter={props.onMouseEnter ?? attributes?.onMouseEnter}
      onMouseLeave={props.onMouseLeave ?? attributes?.onMouseLeave}
      onMouseDown={props.onMouseDown ?? attributes?.onMouseDown}
      onMouseUp={props.onMouseUp ?? attributes?.onMouseUp}
      onMouseMove={props.onMouseMove ?? attributes?.onMouseMove}
      onTouchStart={props.onTouchStart ?? attributes?.onTouchStart}
      onTouchEnd={props.onTouchEnd ?? attributes?.onTouchEnd}
      onFocus={props.onFocus ?? attributes?.onFocus}
      onBlur={props.onBlur ?? attributes?.onBlur}
      onKeyDown={props.onKeyDown ?? attributes?.onKeyDown}
      onKeyUp={props.onKeyUp ?? attributes?.onKeyUp}
      onWheel={props.onWheel ?? attributes?.onWheel}
      className={`stackdiorama-device stackdiorama-device--${variant} ${attributes?.className ?? ""} ${className}`.trim()}
      style={{
        ...attributes?.style,
        ...((props.onClick ?? attributes?.onClick) &&
        !style?.cursor &&
        !attributes?.style?.cursor
          ? { cursor: safeStyleValue("pointer" as const) }
          : undefined),
        fontFamily: "var(--stackdiorama-font)",
        color: optionalColor(props.color ?? attributes?.style?.color),
        ...rootStyle,
        ...style,
      }}
    >
      {content}
    </div>
  );

  switch (variant) {
    case "iphone":
      return root(
        <IPhoneFrame {...props} />,
        phoneShell(
          props,
          "linear-gradient(150deg,#5b6472,#23272f 30%,#454c58 55%,#171b21)",
          11,
          46,
          "rgba(255,255,255,.14)",
        ),
      );
    case "pixel":
    case "android":
      return root(
        <PixelFrame {...props} />,
        phoneShell(props, "linear-gradient(160deg,#343a44,#14171c 60%)", 10, 38, "rgba(255,255,255,.08)"),
      );
    case "mobile-browser":
    case "chrome":
    case "safari":
    case "firefox":
    case "edge": {
      const browser: DeviceFrameBrowser =
        variant === "mobile-browser" ? (props.browser ?? "chrome") : variant;
      return root(MobileBrowserFrameInner(props, browser), {
        position: "relative",
        width: props.width ?? "min(322px, 100%)",
        marginInline: "auto",
        padding: 10,
        borderRadius: props.radius ?? 40,
        background: safeBackground(frameBackground(props, "linear-gradient(160deg,#3a4049,#14171c 65%)")),
        boxShadow: safeStyleValue(shadowLg),
        boxSizing: "border-box",
      });
    }
    case "imac":
      return root(<IMacFrame {...props} />, {
        width: props.width ?? "min(840px, 100%)",
        marginInline: "auto",
        containerType: "inline-size",
      });
    case "macbook":
    case "macbook-pro":
    case "macbook-air":
    case "thinkpad":
      return root(
        LaptopFrame(props, variant === "macbook" ? "macbook-pro" : variant),
        {
          width: props.width ?? "min(680px, 100%)",
          marginInline: "auto",
          containerType: "inline-size",
          // Room for the deck overhang.
          paddingInline: "5cqw",
          boxSizing: "border-box",
        },
      );
    case "ipad":
      return root(<IPadFrame {...props} />, {
        width: props.width ?? "min(640px, 100%)",
        marginInline: "auto",
        marginTop: 14,
        padding: "2.2cqw",
        borderRadius: props.radius ?? "4.1cqw",
        position: "relative",
        background: safeBackground(frameBackground(props, "linear-gradient(160deg,#4a5160,#171b21 65%)")),
        boxShadow: safeStyleValue(`${shadowLg}, inset 0 0 0 2px rgba(255,255,255,.14)`),
        containerType: "inline-size",
        boxSizing: "border-box",
      });
    case "tablet":
      return root(<TabletFrame {...props} />, {
        width: props.width ?? "min(600px, 100%)",
        marginInline: "auto",
        padding: "1.9cqw",
        borderRadius: props.radius ?? "3.4cqw",
        background: safeBackground(frameBackground(props, "linear-gradient(160deg,#343a44,#14171c 65%)")),
        boxShadow: safeStyleValue(shadowLg),
        position: "relative",
        containerType: "inline-size",
        boxSizing: "border-box",
      });
    case "watch":
      return root(<WatchFrame {...props} />, {
        width: props.width ?? "fit-content",
        marginInline: "auto",
      });
    default:
      return root(<IPhoneFrame {...props} />, phoneShell(props, "#23272f", 11, 46, "rgba(255,255,255,.14)"));
  }
}

export type DeviceFrameVariantProps = Omit<DeviceFrameProps, "variant">;

export function DeviceFrameIPhone(props: DeviceFrameVariantProps) {
  return <DeviceFrame {...props} variant="iphone" />;
}

export function DeviceFrameAndroid(props: DeviceFrameVariantProps) {
  return <DeviceFrame {...props} variant="pixel" />;
}

export function MobileBrowserFrame(props: DeviceFrameVariantProps) {
  return <DeviceFrame {...props} variant="mobile-browser" />;
}

export function DeviceFrameIMac(props: DeviceFrameVariantProps) {
  return <DeviceFrame {...props} variant="imac" />;
}

export type DeviceFrameMacBookProps = Omit<DeviceFrameProps, "variant"> & {
  variant?: "pro" | "air";
};

export function DeviceFrameMacBook({ variant = "pro", ...props }: DeviceFrameMacBookProps) {
  const clickable = props.onClick ?? props.attributes?.onClick;
  const cursor =
    clickable && !props.style?.cursor && !props.attributes?.style?.cursor
      ? { cursor: safeStyleValue("pointer" as const) }
      : undefined;
  return (
    <DeviceFrame
      {...props}
      style={{ ...cursor, ...props.style }}
      variant={variant === "air" ? "macbook-air" : "macbook-pro"}
    />
  );
}

export function DeviceFrameThinkPad(props: DeviceFrameVariantProps) {
  return <DeviceFrame {...props} variant="thinkpad" />;
}

export function DeviceFrameIPad(props: DeviceFrameVariantProps) {
  return <DeviceFrame {...props} variant="ipad" />;
}

export function DeviceFrameTablet(props: DeviceFrameVariantProps) {
  const clickable = props.onClick ?? props.attributes?.onClick;
  const cursor =
    clickable && !props.style?.cursor && !props.attributes?.style?.cursor
      ? { cursor: safeStyleValue("pointer" as const) }
      : undefined;
  return (
    <DeviceFrame {...props} style={{ ...cursor, ...props.style }} variant="tablet" />
  );
}

export function DeviceFrameWatch(props: DeviceFrameVariantProps) {
  const clickable = props.onClick ?? props.attributes?.onClick;
  const cursor =
    clickable && !props.style?.cursor && !props.attributes?.style?.cursor
      ? { cursor: safeStyleValue("pointer" as const) }
      : undefined;
  return (
    <DeviceFrame {...props} style={{ ...cursor, ...props.style }} variant="watch" />
  );
}

export default DeviceFrame;
