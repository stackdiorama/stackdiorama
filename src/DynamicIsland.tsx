import { safeColor, optionalColor, safeBackground, safeGradient } from "./customize";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from "react";
import { PauseIcon } from "./Icons/PauseIcon";
import { PlayIcon } from "./Icons/PlayIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { MicIcon } from "./Icons/MicIcon";
import { BellIcon } from "./Icons/BellIcon";
import { UploadIcon } from "./Icons/UploadIcon";
import { CheckIcon } from "./Icons/CheckIcon";
import { MusicIcon } from "./Icons/MusicIcon";
import { NextIcon } from "./Icons/NextIcon";
import { PreviousIcon } from "./Icons/PreviousIcon";

export type DynamicIslandState = "idle" | "notification" | "upload" | "success" | "player";
export type DynamicIslandPosition = "top" | "bottom";
export type DynamicIslandSize = "sm" | "md" | "lg";

export interface DynamicIslandIcons {
  play?: ReactNode;
  pause?: ReactNode;
  close?: ReactNode;
  lyrics?: ReactNode;
  grip?: ReactNode;
  next?: ReactNode;
  previous?: ReactNode;
}

export interface DynamicIslandProps {
  enabled?: boolean;
  showDynamicIsland?: boolean;
  state?: DynamicIslandState;
  position?: DynamicIslandPosition;
  title?: string;
  subtitle?: string;
  /** Album name, used for the media session metadata in player state. */
  album?: string;
  artwork?: string;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayPause?: (playing: boolean) => void;
  onPlay?: () => void;
  onPause?: () => void;
  /** Fires for clicks anywhere on the island, including its buttons. */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /**
   * Audio file URL. In player state a built-in audio element plays it,
   * drives the progress bar, and fires the audio events below.
   */
  src?: string;
  onEnded?: () => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  onBuffering?: (buffering: boolean) => void;
  /** Alias for onBuffering; both fire. */
  onBuffer?: (buffering: boolean) => void;
  onWaiting?: () => void;
  /** Fired when the audio element actually starts rendering audio. */
  onPlaying?: () => void;
  onStalled?: () => void;
  onCanPlay?: () => void;
  onCanPlayThrough?: () => void;
  onLoadedMetadata?: (duration: number) => void;
  onLoadStart?: () => void;
  onSeeking?: (currentTime: number) => void;
  onSeeked?: (currentTime: number) => void;
  onLoadedData?: () => void;
  onDurationChange?: (duration: number) => void;
  /** Buffered ranges as [start, end] seconds pairs. */
  onProgress?: (buffered: Array<[number, number]>) => void;
  onRateChange?: (playbackRate: number) => void;
  onError?: (error: MediaError | null) => void;
  /** Seek from the progress bar or the media session, as a 0 to 100 percent. */
  onSeek?: (progress: number) => void;
  /** Alias for onSeek; both fire. */
  onChange?: (progress: number) => void;
  /** Fires when a seek drag or keyboard seek starts, with the starting percent. */
  onSeekStart?: (progress: number) => void;
  /** Live drag preview percent; onSeek commits on release. */
  onSeekPreview?: (progress: number) => void;
  /** Fires when a seek drag or keyboard seek ends, with the final percent. */
  onSeekEnd?: (progress: number) => void;
  /** Next/previous buttons render only when these handlers are supplied. */
  onNext?: () => void;
  onPrevious?: () => void;
  /**
   * Publish title, subtitle, and artwork to the OS media session with
   * play, pause, next, previous, and seek handlers. On by default when
   * the island plays audio (player state with `src`); set false to opt out.
   */
  mediaSession?: boolean;
  /** Only the close button removes the island. Dragging down never closes it. */
  onClose?: () => void;
  showClose?: boolean;
  expanded?: boolean;
  defaultExpanded?: boolean;
  /** Sheet content revealed above the player row, for example Lyrics. */
  children?: ReactNode;
  lyrics?: ReactNode;
  /** Total expanded sheet height in pixels. */
  expandedHeight?: number;
  onToggle?: (expanded: boolean) => void;
  onExpand?: () => void;
  onCollapse?: () => void;
  background?: string;
  /** Enable the background gradient. Disabled by default. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  /** Player progress, 0 to 100. Shown in the pill progress bar. */
  progress?: number;
  defaultProgress?: number;
  /** Pill height: sm 56, md 68 (default), lg 80, or pixels. */
  size?: DynamicIslandSize | number;
  /** Custom state glyph; replaces the notification, upload, success, or artwork placeholder icon. */
  icon?: ReactNode;
  /** Text shown in place of an empty title. */
  placeholder?: string;
  artworkAlt?: string;
  /** Progress bar fill color. Solid coral by default. */
  progressColor?: string;
  /** Play button and active lyrics button color. Solid coral by default. */
  buttonColor?: string;
  buttonRadius?: number | string;
  radius?: number | string;
  /** Text color. */
  color?: string;
  icons?: DynamicIslandIcons;
  playIcon?: ReactNode;
  pauseIcon?: ReactNode;
  closeIcon?: ReactNode;
  lyricsIcon?: ReactNode;
  gripIcon?: ReactNode;
  nextIcon?: ReactNode;
  previousIcon?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
}

const glyphs: Record<Exclude<DynamicIslandState, "idle">, ReactNode> = {
  notification: <BellIcon />,
  upload: <UploadIcon />,
  success: <CheckIcon />,
  player: <MusicIcon />,
};
const PILL_HEIGHT = 68;

export function DynamicIsland({
  enabled = true, showDynamicIsland, state = "idle", position = "bottom", title, subtitle, album, artwork,
  playing, defaultPlaying = false, onPlayPause, onPlay, onPause, onClick, src,
  onEnded, onTimeUpdate, onBuffering, onBuffer, onWaiting, onPlaying, onStalled, onCanPlay, onCanPlayThrough, onLoadedMetadata, onLoadStart, onSeeking, onSeeked, onLoadedData, onDurationChange, onProgress, onRateChange,
  onError, onSeek, onChange, onSeekStart, onSeekPreview, onSeekEnd, onNext, onPrevious, mediaSession = true, onClose, showClose,
  expanded, defaultExpanded = false, children, lyrics, expandedHeight = 420,
  onToggle, onExpand, onCollapse, background, gradient = false, gradientFrom = "#ff5a5f", gradientVia, gradientTo = "#ff8a47", gradientAngle = 135, progress,
  defaultProgress = 0, size, icon: stateIcon, placeholder, artworkAlt, progressColor, buttonColor, buttonRadius,
  radius, color, icons, playIcon, pauseIcon, closeIcon, lyricsIcon, gripIcon, nextIcon, previousIcon,
  attributes, className = "", style,
}: DynamicIslandProps) {
  const pillHeight = typeof size === "number"
    ? Math.max(44, size)
    : { sm: 56, md: PILL_HEIGHT, lg: 80 }[size ?? "md"];
  const maxHeight = Math.max(pillHeight + 80, expandedHeight);
  const [closed, setClosed] = useState(false);
  const [innerPlaying, setInnerPlaying] = useState(defaultPlaying);
  const [innerHeight, setInnerHeight] = useState(defaultExpanded ? maxHeight : pillHeight);
  const [dragHeight, setDragHeight] = useState<number | null>(null);
  const [buffering, setBuffering] = useState(false);
  const [innerProgress, setInnerProgress] = useState(defaultProgress);
  const [sessionActive, setSessionActive] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bufferingRef = useRef(false);
  const dragRef = useRef<{ pointerId: number; startY: number; startHeight: number; moved: boolean } | null>(null);
  const seekDragRef = useRef<{ pointerId: number; preview: number } | null>(null);
  const suppressClickRef = useRef(0);
  const { className: attributesClassName, style: attributesStyle, onClick: attributesOnClick, ...rootAttributes } = attributes ?? {};
  const isPlaying = playing ?? innerPlaying;
  const content = children ?? lyrics;
  const visible = enabled && showDynamicIsland !== false && state !== "idle" && !closed;
  const playsAudio = Boolean(src) && state === "player" && visible;
  const [seekPreview, setSeekPreview] = useState<number | null>(null);
  const shownProgress = Math.max(0, Math.min(100, seekPreview ?? progress ?? innerProgress));

  function setBufferingState(next: boolean) {
    if (bufferingRef.current === next) return;
    bufferingRef.current = next;
    setBuffering(next);
    onBuffering?.(next);
    onBuffer?.(next);
  }
  function setPlaying(next: boolean) {
    if (next === isPlaying) return;
    if (playing === undefined) setInnerPlaying(next);
    onPlayPause?.(next);
    if (next) onPlay?.();
    else onPause?.();
  }
  function seek(nextProgress: number) {
    const clamped = Math.max(0, Math.min(100, nextProgress));
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (clamped / 100) * audio.duration;
    }
    setInnerProgress(clamped);
    onSeek?.(clamped);
    onChange?.(clamped);
  }
  // Latest actions for the media session handlers, which outlive a render.
  const actionsRef = useRef({ setPlaying, seek, onNext, onPrevious, onSeek, onChange });
  actionsRef.current = { setPlaying, seek, onNext, onPrevious, onSeek, onChange };

  // A new island (new state or track) may show again after a close.
  useEffect(() => { setClosed(false); }, [state, title]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !playsAudio) return;
    if (isPlaying) {
      if (audio.readyState < 3) setBufferingState(true);
      void audio.play().catch((error: unknown) => {
        // Autoplay refused: report the real state instead of showing pause.
        if (error instanceof DOMException && error.name === "AbortError") return;
        setBufferingState(false);
        if (error instanceof DOMException && error.name === "NotAllowedError") {
          if (playing === undefined) setInnerPlaying(false);
          onPlayPause?.(false);
          onPause?.();
        } else {
          onError?.(audio.error);
        }
      });
    } else audio.pause();
  }, [playsAudio, src, isPlaying, playing, onPlayPause, onPause]);

  useEffect(() => {
    setBufferingState(false);
    seekDragRef.current = null;
    setSeekPreview(null);
    setInnerProgress(0);
    // setBufferingState reports the reset to onBuffering/onBuffer.
  }, [src]);

  useEffect(() => {
    if (!playsAudio) setBufferingState(false);
    // The audio element unmounts with playsAudio, so no native event
    // will clear a buffering spinner left from the previous state.
  }, [playsAudio]);

  /* Publish to the OS only after playback first starts, so rendering a
     paused island never hijacks another app's media session. */
  useEffect(() => {
    if (!mediaSession || !playsAudio || !sessionActive
      || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    if (typeof MediaMetadata !== "undefined") {
      session.metadata = new MediaMetadata({
        title: title ?? "",
        artist: subtitle ?? "",
        album: album ?? "",
        artwork: artwork ? [{ src: artwork }] : [],
      });
    }
    const handlers: Array<[MediaSessionAction, MediaSessionActionHandler | null]> = [
      ["play", () => actionsRef.current.setPlaying(true)],
      ["pause", () => actionsRef.current.setPlaying(false)],
      ["nexttrack", onNext ? () => actionsRef.current.onNext?.() : null],
      ["previoustrack", onPrevious ? () => actionsRef.current.onPrevious?.() : null],
      ["stop", () => {
        actionsRef.current.setPlaying(false);
        actionsRef.current.seek(0);
      }],
      ["seekbackward", (details) => {
        const audio = audioRef.current;
        if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
          actionsRef.current.seek(((audio.currentTime - (details.seekOffset ?? 10)) / audio.duration) * 100);
        }
      }],
      ["seekforward", (details) => {
        const audio = audioRef.current;
        if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
          actionsRef.current.seek(((audio.currentTime + (details.seekOffset ?? 10)) / audio.duration) * 100);
        }
      }],
      ["seekto", (details) => {
        const audio = audioRef.current;
        if (details.seekTime === undefined || !audio) return;
        if (details.fastSeek && typeof audio.fastSeek === "function") audio.fastSeek(details.seekTime);
        else audio.currentTime = details.seekTime;
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          const percent = Math.max(0, Math.min(100, (details.seekTime / audio.duration) * 100));
          setInnerProgress(percent);
          actionsRef.current.onSeek?.(percent);
          actionsRef.current.onChange?.(percent);
        }
      }],
    ];
    handlers.forEach(([action, handler]) => {
      try { session.setActionHandler(action, handler); } catch { /* Unsupported action. */ }
    });
    return () => {
      handlers.forEach(([action]) => {
        try { session.setActionHandler(action, null); } catch { /* Unsupported action. */ }
      });
      session.metadata = null;
      session.playbackState = "none";
    };
    /* isPlaying is deliberately not a dependency: cleanup clears the
       metadata and handlers, so re-running on play/pause would tear the
       OS media controls down and rebuild them on every toggle. */
  }, [mediaSession, playsAudio, sessionActive, title, subtitle, album, artwork, Boolean(onNext), Boolean(onPrevious)]);
  useEffect(() => {
    if (!mediaSession || !playsAudio || !sessionActive
      || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";
  }, [mediaSession, playsAudio, sessionActive, isPlaying]);

  if (!visible) return null;

  const controlledHeight = expanded === undefined ? innerHeight : expanded ? maxHeight : pillHeight;
  const sheetHeight = dragHeight ?? controlledHeight;
  const isExpanded = sheetHeight > pillHeight + 4;
  const surface = gradient
    ? safeGradient(`linear-gradient(${Number.isFinite(gradientAngle) ? gradientAngle : 135}deg, ${safeColor(gradientFrom, "#ff5a5f")}${gradientVia ? `, ${safeColor(gradientVia, "#ff8a47")}` : ""}, ${safeColor(gradientTo, "#ff8a47")})`)
    : background ?? "#0B0D10";
  const textColor = color ?? "#fff";
  const icon = {
    play: playIcon ?? icons?.play ?? <PlayIcon />,
    pause: pauseIcon ?? icons?.pause ?? <PauseIcon />,
    close: closeIcon ?? icons?.close ?? <CloseIcon />,
    lyrics: lyricsIcon ?? icons?.lyrics ?? <MicIcon />,
    next: nextIcon ?? icons?.next ?? <NextIcon />,
    previous: previousIcon ?? icons?.previous ?? <PreviousIcon />,
    grip: gripIcon ?? icons?.grip ?? (
      <span aria-hidden="true" style={{ display: "block", width: 44, height: 5, marginTop: "0.375rem",
        borderRadius: 99, background: "rgba(255,255,255,.55)" }} />
    ),
  };
  const closeVisible = showClose ?? (state === "player" || Boolean(onClose));

  function applyExpanded(next: boolean) {
    if (expanded === undefined) setInnerHeight(next ? maxHeight : pillHeight);
    onToggle?.(next);
    if (next) onExpand?.();
    else onCollapse?.();
  }
  function toggleExpanded() { if (content) applyExpanded(!isExpanded); }
  function togglePlay() { setPlaying(!isPlaying); }
  function close() {
    setClosed(true);
    onClose?.();
  }
  function handleRootClick(event: MouseEvent<HTMLElement>) {
    attributesOnClick?.(event);
    onClick?.(event);
  }

  function onGripPointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (dragRef.current || (event.pointerType === "mouse" && event.button !== 0)) return;
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* capture is best effort */ }
    dragRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startHeight: sheetRef.current?.offsetHeight ?? sheetHeight,
      moved: false,
    };
  }
  function onGripPointerMove(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId || event.buttons !== 1) return;
    // Bottom anchored: dragging up grows the sheet 1:1. Top anchored: dragging down.
    const delta = position === "bottom"
      ? drag.startY - event.clientY
      : event.clientY - drag.startY;
    if (Math.abs(delta) > 5) drag.moved = true;
    if (!drag.moved) return;
    // Clamped at the pill: dragging down shrinks the sheet, it never closes the island.
    setDragHeight(Math.max(pillHeight, Math.min(maxHeight, drag.startHeight + delta)));
  }
  function onGripPointerUp(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    suppressClickRef.current = Date.now();
    if (!drag.moved) {
      setDragHeight(null);
      toggleExpanded();
      return;
    }
    const delta = position === "bottom"
      ? drag.startY - event.clientY
      : event.clientY - drag.startY;
    const finalHeight = Math.max(pillHeight, Math.min(maxHeight, drag.startHeight + delta));
    setDragHeight(null);
    applyExpanded(finalHeight > pillHeight + (maxHeight - pillHeight) / 3);
  }
  function onGripClick() {
    // Pointer up already handled the tap; this covers keyboard activation.
    if (Date.now() - suppressClickRef.current < 350) return;
    toggleExpanded();
  }
  function onGripKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowUp") { event.preventDefault(); applyExpanded(true); }
    if (event.key === "ArrowDown") { event.preventDefault(); applyExpanded(false); }
  }
  function seekFromPointer(event: PointerEvent<HTMLSpanElement>, commit = false) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) {
      if (commit) { seekDragRef.current = null; setSeekPreview(null); }
      return;
    }
    const next = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    if (commit) { seekDragRef.current = null; setSeekPreview(null); seek(next); onSeekEnd?.(next); }
    else {
      if (seekDragRef.current) seekDragRef.current.preview = next;
      setSeekPreview(next);
      onSeekPreview?.(next);
    }
  }
  function onSeekKeyDown(event: KeyboardEvent<HTMLSpanElement>) {
    const step = event.shiftKey ? 10 : 5;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") next = shownProgress + step;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = shownProgress - step;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = 100;
    if (next === null) return;
    event.preventDefault();
    const clamped = Math.max(0, Math.min(100, next));
    onSeekStart?.(shownProgress);
    seek(clamped);
    onSeekEnd?.(clamped);
  }

  const wrapStyle: CSSProperties = {
    display: "flex", flexDirection: "column", width: "100%",
    alignItems: "center",
    justifyContent: position === "bottom" ? "flex-end" : "flex-start",
  };
  const iconButton: CSSProperties = {
    width: 36, height: 36, flex: "none", display: "inline-flex",
    alignItems: "center", justifyContent: "center", border: 0, borderRadius: buttonRadius ?? 999,
    background: "rgba(255,255,255,.12)", color: optionalColor(textColor), cursor: "pointer", fontSize: 16,
    padding: 0,
  };
  const expandedClass = isExpanded ? " is-expanded stackdiorama-island--expanded" : "";

  if (state !== "player") {
    return (
      <div className={`grid [justify-items:center] gap-[0.625rem] w-full stackdiorama-island-wrap stackdiorama-island-wrap--${position}`} style={wrapStyle}>
        <div
          className={`stackdiorama-island flex items-center gap-[0.6875rem] [width:max-content] [max-width:min(560px,100%)] [padding:0.6875rem_1.125rem] border-0 rounded-full [background:#0B0D10] text-white [font:inherit] cursor-pointer [box-shadow:none] outline-none [-webkit-tap-highlight-color:transparent] [transition:max-width_.25s_ease,border-radius_.25s_ease] [font-family:var(--stackdiorama-font)] stackdiorama-island--${state}${expandedClass} ${attributesClassName ?? ""} ${className}`.trim()}
          style={{ position: "relative", display: "flex", flexDirection: "column",
            justifyContent: "center",
            width: "min(560px, calc(100vw - 24px))", maxWidth: "100%", minHeight: pillHeight,
            boxSizing: "border-box", padding: 0,
            borderRadius: radius ?? (isExpanded ? 28 : 999),
            background: safeBackground(surface), color: optionalColor(textColor),
            boxShadow: "none", ...attributesStyle, ...style }} {...rootAttributes}
          onClick={handleRootClick}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6875rem", minWidth: 0,
            height: pillHeight, padding: "0.75rem 1.125rem 0.75rem 0.9375rem", boxSizing: "border-box" }}>
            <button type="button" aria-expanded={isExpanded} onClick={toggleExpanded}
              style={{ display: "flex", alignItems: "center", gap: "0.6875rem", minWidth: 0,
                border: 0, background: "transparent", color: optionalColor(textColor),
                cursor: "pointer", fontSize: 20, padding: 0, textAlign: "left" }}>
              <span aria-hidden="true" style={state === "success"
                ? { width: 26, height: 26, borderRadius: "50%", background: "var(--stackdiorama-teal, #147A6B)",
                    color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center",
                    flex: "none", fontSize: 16 }
                : { display: "inline-flex", alignItems: "center", justifyContent: "center",
                    flex: "none", fontSize: 20 }}>{stateIcon ?? glyphs[state]}</span>
              <span className="stackdiorama-island__meta grid text-left min-w-[0]">
                <strong>{title ?? placeholder}</strong>
                {subtitle ? <small>{subtitle}</small> : null}
              </span>
            </button>
            {state === "upload" ? (
              <span className="stackdiorama-island__prog" aria-hidden="true"
                style={{ width: "5.25rem", height: "0.3125rem", background: "#333A44", borderRadius: 99,
                  overflow: "hidden", flex: "none", marginLeft: "auto" }}>
                <i style={{ display: "block", height: "100%", borderRadius: 99,
                  background: safeBackground(progressColor ?? "var(--stackdiorama-coral, #FF5A5F)"), transition: "width .3s",
                  width: `${shownProgress}%` }} />
              </span>
            ) : null}
            {closeVisible ? (
              <button type="button" className="stackdiorama-island__close" style={iconButton}
                aria-label="Close" onClick={close}>{icon.close}</button>
            ) : null}
          </div>
          {isExpanded && content ? (
            <div className="stackdiorama-island__content [width:min(560px,calc(100vw_-_24px))] [box-sizing:border-box] [border:1px_solid_var(--stackdiorama-border)] rounded-[16px] p-[1rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)]" style={{ marginTop: "0.75rem", minWidth: 0 }}>{content}</div>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className={`grid [justify-items:center] gap-[0.625rem] w-full stackdiorama-island-wrap stackdiorama-island-wrap--${position}`} style={wrapStyle}>
      <div
        ref={sheetRef}
        className={`stackdiorama-island flex items-center gap-[0.6875rem] [width:max-content] [max-width:min(560px,100%)] [padding:0.6875rem_1.125rem] border-0 rounded-full [background:#0B0D10] text-white [font:inherit] cursor-pointer [box-shadow:none] outline-none [-webkit-tap-highlight-color:transparent] [transition:max-width_.25s_ease,border-radius_.25s_ease] [font-family:var(--stackdiorama-font)] stackdiorama-island--player stackdiorama-island--sheet${expandedClass} ${attributesClassName ?? ""} ${className}`.trim()}
        data-playing={isPlaying || undefined}
        data-buffering={buffering || undefined}
        style={{ position: "relative", display: "flex", flexDirection: "column",
          justifyContent: position === "bottom" ? "flex-end" : "flex-start",
          overflow: "hidden", boxSizing: "border-box", padding: 0,
          width: "min(560px, calc(100vw - 24px))", maxWidth: "100%",
          height: sheetHeight, maxHeight: "calc(100dvh - 24px)",
          borderRadius: radius ?? (isExpanded ? 28 : 999),
          background: safeBackground(surface), color: optionalColor(textColor),
          boxShadow: "none",
          transition: dragHeight === null
            ? "width .55s cubic-bezier(.32,1.18,.36,1), height .55s cubic-bezier(.32,1.18,.36,1), border-radius .55s cubic-bezier(.32,1.18,.36,1)"
            : "none", ...attributesStyle, ...style }} {...rootAttributes}
        onClick={handleRootClick}
      >
        {isExpanded && content ? (
          <div
            className="stackdiorama-island__content [width:min(560px,calc(100vw_-_24px))] [box-sizing:border-box] [border:1px_solid_var(--stackdiorama-border)] rounded-[16px] p-[1rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] bg-transparent border-0 text-inherit [width:auto]"
            style={{ flex: "1 1 auto", minHeight: 0, overflowY: "auto",
              order: position === "bottom" ? 1 : 2, textAlign: "center",
              padding: position === "bottom" ? "1.375rem 1.5rem 0.25rem" : "0.25rem 1.5rem 1.375rem",
              boxSizing: "border-box" }}
          >
            {content}
          </div>
        ) : null}
        {content ? (
          <button
            type="button" className="stackdiorama-island__grip"
            style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
              width: 96, height: 28, minHeight: 28, display: "flex", alignItems: "flex-start",
              justifyContent: "center", border: 0, background: "transparent",
              color: optionalColor(textColor), cursor: "grab", touchAction: "none", padding: 0, zIndex: 2 }}
            aria-label={isExpanded ? "Collapse player" : "Expand player"}
            aria-expanded={isExpanded}
            onPointerDown={onGripPointerDown}
            onPointerMove={onGripPointerMove}
            onPointerUp={onGripPointerUp}
            onPointerCancel={(event) => { if (dragRef.current?.pointerId !== event.pointerId) return; dragRef.current = null; setDragHeight(null); }}
            onClick={onGripClick}
            onKeyDown={onGripKeyDown}
          >
            {icon.grip}
          </button>
        ) : null}
        <div
          className="stackdiorama-island__row"
          title="Tap to expand or collapse"
          onClick={(event) => {
            if (!(event.target as HTMLElement).closest("button, [role='slider']")) toggleExpanded();
          }}
          style={{ flex: "none", display: "flex", alignItems: "center", gap: "0.6875rem",
            order: position === "bottom" ? 2 : 1, cursor: "pointer",
            height: pillHeight, padding: "0.75rem 1.125rem 0.75rem 0.9375rem", boxSizing: "border-box" }}
        >
          {artwork
            ? <img className="stackdiorama-island__art" src={artwork} alt={artworkAlt ?? ""}
                style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover", flex: "none" }} />
            : <span aria-hidden="true" style={{ width: 38, height: 38, borderRadius: "50%",
                background: "var(--stackdiorama-coral, #FF5A5F)", color: "#fff", display: "grid",
                placeItems: "center", flex: "none", fontSize: 20 }}>{stateIcon ?? glyphs.player}</span>}
          <span className="stackdiorama-island__meta grid text-left min-w-[0]" style={{ flex: "1 1 auto", minWidth: 0 }}>
            <strong>{title ?? placeholder}</strong>
            {subtitle ? <small>{subtitle}</small> : null}
          </span>
          {isPlaying ? (
            <span className="stackdiorama-island__bars" aria-hidden="true"
              style={{ display: "inline-flex", alignItems: "flex-end", gap: "0.15625rem",
                height: 18, flex: "none" }}>
              <i /><i /><i />
            </span>
          ) : null}
          <span className="stackdiorama-island__prog stackdiorama-island__seek" role="slider" tabIndex={0}
            aria-label={title ? `Seek ${title}` : "Seek"}
            aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(shownProgress)}
            aria-valuetext={`${Math.round(shownProgress)}%`}
            onPointerDown={(event) => {
              if (seekDragRef.current || (event.pointerType === "mouse" && event.button !== 0)) return;
              try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* capture is best effort */ }
              seekDragRef.current = { pointerId: event.pointerId, preview: shownProgress };
              onSeekStart?.(shownProgress);
              seekFromPointer(event);
            }}
            onPointerMove={(event) => { if (event.buttons === 1 && seekDragRef.current?.pointerId === event.pointerId) seekFromPointer(event); }}
            onPointerUp={(event) => { if (seekDragRef.current?.pointerId === event.pointerId) seekFromPointer(event, true); }}
            onPointerCancel={(event) => {
              const drag = seekDragRef.current;
              if (!drag || drag.pointerId !== event.pointerId) return;
              seekDragRef.current = null;
              onSeekEnd?.(drag.preview);
              setSeekPreview(null);
            }}
            onKeyDown={onSeekKeyDown}
            style={{ width: "5.25rem", height: "0.3125rem", background: "#333A44", borderRadius: 99,
              overflow: "hidden", flex: "none",
              cursor: "pointer", touchAction: "none" }}>
            <i style={{ display: "block", height: "100%", borderRadius: 99,
              background: safeBackground(progressColor ?? "var(--stackdiorama-coral, #FF5A5F)"), transition: seekPreview === null ? "width .3s" : "none",
              width: `${shownProgress}%` }} />
          </span>
          {content ? (
            <button type="button" className="stackdiorama-island__lyrics"
              style={{ ...iconButton, width: "auto", minWidth: 36, padding: "0 0.625rem", gap: "0.375rem",
                fontSize: 12.5, fontWeight: 700,
                background: safeBackground(isExpanded ? buttonColor ?? "var(--stackdiorama-coral, #FF5A5F)" : "rgba(255,255,255,.12)") }}
              aria-label="Toggle lyrics" aria-pressed={isExpanded} aria-expanded={isExpanded}
              onClick={toggleExpanded}>
              {icon.lyrics}<span className="max-[35rem]:hidden">Lyrics</span>
            </button>
          ) : null}
          {onPrevious ? (
            <button type="button" className="stackdiorama-island__previous" style={iconButton}
              aria-label="Previous track" onClick={onPrevious}>{icon.previous}</button>
          ) : null}
          <button type="button" className="stackdiorama-island__play" style={{ ...iconButton, background: safeBackground(buttonColor ?? "var(--stackdiorama-coral, #FF5A5F)"), color: "#fff", border: "2px solid transparent" }}
            aria-label={buffering ? "Loading" : isPlaying ? "Pause" : "Play"}
            aria-busy={buffering || undefined} onClick={togglePlay}>
            {buffering ? <span className="stackdiorama-spinner w-[1rem] h-[1rem] [border:2px_solid_currentColor] [border-top-color:transparent] rounded-full [animation:stackdiorama-spin_.7s_linear_infinite]" aria-hidden="true" /> : isPlaying ? icon.pause : icon.play}
          </button>
          {onNext ? (
            <button type="button" className="stackdiorama-island__next" style={iconButton}
              aria-label="Next track" onClick={onNext}>{icon.next}</button>
          ) : null}
          {closeVisible ? (
            <button type="button" className="stackdiorama-island__close" style={iconButton}
              aria-label="Close" onClick={close}>{icon.close}</button>
          ) : null}
        </div>
        {src ? (
          <audio ref={audioRef} className="stackdiorama-island__audio" src={src} preload="metadata"
            onLoadStart={(event) => { if (isPlaying && event.currentTarget.readyState < 3) setBufferingState(true); onLoadStart?.(); }}
            onSeeking={(event) => { if (isPlaying && event.currentTarget.readyState < 3) setBufferingState(true); onSeeking?.(event.currentTarget.currentTime); }}
            onSeeked={(event) => { if (!isPlaying || event.currentTarget.readyState >= 3) setBufferingState(false); onSeeked?.(event.currentTarget.currentTime); }}
            onWaiting={(event) => { if (isPlaying && event.currentTarget.readyState < 3) setBufferingState(true); onWaiting?.(); }}
            onCanPlay={() => { setBufferingState(false); onCanPlay?.(); }}
            onPlay={() => { setSessionActive(true); if (!isPlaying) setPlaying(true); }}
            onStalled={(event) => { if (isPlaying && event.currentTarget.readyState < 3) setBufferingState(true); onStalled?.(); }}
            onCanPlayThrough={() => { setBufferingState(false); onCanPlayThrough?.(); }}
            onPause={(event) => {
              setBufferingState(false);
              if (isPlaying && !event.currentTarget.ended) setPlaying(false);
            }}
            onPlaying={() => { setBufferingState(false); onPlaying?.(); }}
            onLoadedMetadata={(event) => onLoadedMetadata?.(event.currentTarget.duration || 0)}
            onLoadedData={() => onLoadedData?.()}
            onDurationChange={(event) => onDurationChange?.(event.currentTarget.duration || 0)}
            onRateChange={(event) => onRateChange?.(event.currentTarget.playbackRate)}
            onProgress={(event) => {
              const ranges: Array<[number, number]> = [];
              const buffered = event.currentTarget.buffered;
              for (let i = 0; i < buffered.length; i += 1) ranges.push([buffered.start(i), buffered.end(i)]);
              onProgress?.(ranges);
            }}
            onTimeUpdate={(event) => {
              const audio = event.currentTarget;
              const duration = audio.duration || 0;
              if (duration > 0) setInnerProgress((audio.currentTime / duration) * 100);
              if (mediaSession && sessionActive && typeof navigator !== "undefined" && "mediaSession" in navigator
                && Number.isFinite(duration) && duration > 0 && typeof navigator.mediaSession.setPositionState === "function") {
                try {
                  navigator.mediaSession.setPositionState({
                    duration, playbackRate: audio.playbackRate,
                    position: Math.min(audio.currentTime, duration),
                  });
                } catch { /* Position state is optional. */ }
              }
              onTimeUpdate?.(audio.currentTime, duration);
            }}
            onEnded={() => {
              setBufferingState(false);
              setInnerProgress(100);
              if (playing === undefined) setInnerPlaying(false);
              if (isPlaying) { onPlayPause?.(false); onPause?.(); }
              onEnded?.();
            }}
            onError={(event) => { setBufferingState(false); onError?.(event.currentTarget.error); }} />
        ) : null}
      </div>
    </div>
  );
}

export default DynamicIsland;
