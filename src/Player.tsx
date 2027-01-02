import { useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEventHandler, PointerEvent, ReactNode } from "react";
import { AudioTrackBar } from "./AudioTrackBar";
import type { AudioTrackBarLegacyStyle, AudioTrackBarStyle } from "./AudioTrackBar";
import { HeartIcon } from "./Icons/HeartIcon";
import { PauseIcon } from "./Icons/PauseIcon";
import { PlayIcon } from "./Icons/PlayIcon";
import { StopIcon } from "./Icons/StopIcon";
import { NextIcon } from "./Icons/NextIcon";
import { PreviousIcon } from "./Icons/PreviousIcon";
import { ShuffleIcon } from "./Icons/ShuffleIcon";
import { RepeatIcon } from "./Icons/RepeatIcon";
import { VolumeIcon } from "./Icons/VolumeIcon";
import { VolumeMuteIcon } from "./Icons/VolumeMuteIcon";
import { FloatingIcon } from "./Icons/FloatingIcon";
import { MusicIcon } from "./Icons/MusicIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { ChevronDownIcon } from "./Icons/ChevronDownIcon";
import { ChevronUpIcon } from "./Icons/ChevronUpIcon";
import { GripIcon } from "./Icons/GripIcon";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
const stackdioramaPlayerClasses: Record<string, string> = { "floating": "rounded-[1.25rem] [padding:0.625rem_0.75rem] [max-width:min(42.5rem,100%)] [margin-inline:auto] [backdrop-filter:blur(1rem)]", "mini": "[padding:0.625rem_0.75rem] rounded-[0.75rem]" };

export type PlayerVariant = "full" | "mini" | "floating";
export type PlayerButtonVariant = "solid" | "outline" | "ghost" | "gradient";
export type PlayerButtonSize = "sm" | "md" | "lg";
/** Floating panel offset in pixels from its in-flow position. */
export interface FloatingPlayerPosition { x: number; y: number; }

export interface PlayerIcons {
  play?: ReactNode;
  pause?: ReactNode;
  stop?: ReactNode;
  next?: ReactNode;
  previous?: ReactNode;
  /** Alias for `previous`. */
  prev?: ReactNode;
  shuffle?: ReactNode;
  repeat?: ReactNode;
  volume?: ReactNode;
  volumeMute?: ReactNode;
  like?: ReactNode;
  floating?: ReactNode;
  close?: ReactNode;
  expand?: ReactNode;
  collapse?: ReactNode;
  move?: ReactNode;
}

export interface PlayerTrack {
  id?: string;
  title: string;
  artist?: string;
  album?: string;
  artwork?: string;
  /** Audio file URL. `url` and `audioSrc` are aliases. */
  src?: string;
  url?: string;
  audioSrc?: string;
  duration?: string | number;
  badge?: ReactNode;
  peaks?: number[];
}

export interface PlayerProps {
  /** Optional when `tracks` or `playlist` supplies the current track. */
  title?: string;
  artist?: string;
  artwork?: string;
  artworkAlt?: string;
  variant?: PlayerVariant;
  playing?: boolean;
  defaultPlaying?: boolean;
  loading?: boolean;
  liked?: boolean;
  defaultLiked?: boolean;
  /** Seek position, 0 to 100. */
  progress?: number;
  defaultProgress?: number;
  currentLabel?: string;
  durationLabel?: string;
  badge?: ReactNode;
  onPlayPause?: (playing: boolean) => void;
  onSeek?: (progress: number) => void;
  /** Alias for `onSeek`; both fire with the 0 to 100 seek position. */
  onChange?: (progress: number) => void;
  /** Seek gesture started on the track (pointer down or keyboard). */
  onSeekStart?: (progress: number) => void;
  /** Live drag preview; `onSeek` commits only on release. */
  onSeekPreview?: (progress: number) => void;
  /** Seek gesture ended (pointer up/cancel or keyboard). */
  onSeekEnd?: (progress: number) => void;
  onLike?: (liked: boolean) => void;
  onNext?: (track?: PlayerTrack, index?: number) => void;
  onPrevious?: (track?: PlayerTrack, index?: number) => void;
  /** Single audio file URL. Played by the built-in audio element. */
  src?: string;
  /** Add songs here. The current track drives title, artist, artwork, audio, and Up Next. */
  tracks?: PlayerTrack[];
  /** Alias for `tracks`. */
  playlist?: PlayerTrack[];
  currentTrackIndex?: number;
  defaultCurrentTrackIndex?: number;
  onTrackChange?: (track: PlayerTrack, index: number) => void;
  onTrackSelect?: (track: PlayerTrack, index: number) => void;
  onEnded?: (track?: PlayerTrack, index?: number) => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  /** Fired when playback starts (button, Media Session, or the audio element). */
  onPlay?: (track?: PlayerTrack, index?: number) => void;
  /** Fired when playback pauses. */
  onPause?: (track?: PlayerTrack, index?: number) => void;
  /** Fired when the audio element actually starts rendering audio. */
  onPlaying?: (track?: PlayerTrack, index?: number) => void;
  /** Buffering state changes. `onBuffer` is an alias; both fire. */
  onBuffering?: (buffering: boolean, track?: PlayerTrack, index?: number) => void;
  onBuffer?: (buffering: boolean, track?: PlayerTrack, index?: number) => void;
  /** Audio element is waiting for data (buffering). */
  onWaiting?: (track?: PlayerTrack, index?: number) => void;
  onCanPlay?: (track?: PlayerTrack, index?: number) => void;
  onCanPlayThrough?: (track?: PlayerTrack, index?: number) => void;
  onLoadedMetadata?: (duration: number, track?: PlayerTrack, index?: number) => void;
  onLoadedData?: (track?: PlayerTrack, index?: number) => void;
  onDurationChange?: (duration: number, track?: PlayerTrack, index?: number) => void;
  /** Buffered ranges as [start, end] seconds, from the audio element progress event. */
  onProgress?: (buffered: Array<[number, number]>, track?: PlayerTrack, index?: number) => void;
  onError?: (error: MediaError | null, track?: PlayerTrack, index?: number) => void;
  onStalled?: (track?: PlayerTrack, index?: number) => void;
  onSeeking?: (currentTime: number, track?: PlayerTrack, index?: number) => void;
  onSeeked?: (currentTime: number, track?: PlayerTrack, index?: number) => void;
  onRateChange?: (playbackRate: number, track?: PlayerTrack, index?: number) => void;
  onLoadStart?: (track?: PlayerTrack, index?: number) => void;
  onSuspend?: (track?: PlayerTrack, index?: number) => void;
  onAbort?: (track?: PlayerTrack, index?: number) => void;
  onEmptied?: (track?: PlayerTrack, index?: number) => void;
  /** Browser Media Session notification and controls. Enabled by default. */
  mediaSession?: boolean;
  /** Up Next queue. Shown by default when more than one track is supplied. */
  showUpNext?: boolean;
  upNextLabel?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  /** AudioTrackBar style. Tall waveform in full, short track in floating. */
  trackStyle?: AudioTrackBarStyle | AudioTrackBarLegacyStyle;
  /** Track played color. `progressColor` and `color` are aliases. */
  trackColor?: string;
  /** Progress/track color. Solid unless the track style itself is a gradient style. */
  progressColor?: string;
  /** Volume slider color. Defaults to the progress color. */
  volumeColor?: string;
  /** Root text color. Also the track color when `trackColor`/`progressColor` are unset. */
  color?: string;
  /** Track secondary color. */
  secondaryColor?: string;
  trackSecondaryColor?: string;
  trackBackground?: string;
  /** Track height in pixels. Defaults to 52 in full and 4 in mini/floating. `height` is an alias. */
  trackHeight?: number;
  height?: number;
  peaks?: number[];
  /** Live analyser driving the track waveform. Without it peaks stay static. */
  analyser?: AnalyserNode | null;
  /** Animate live analyser peaks while playing. Default true. */
  animated?: boolean;
  /** Track envelope seed. Defaults to the current track index, as in the Space. */
  seed?: number;
  /** Beat energy 0 to 1. Defaults to the live analyser beat while playing. */
  energy?: number;
  /** Beat energy at which onBeat fires on a rising edge. Default 0.6. */
  beatThreshold?: number;
  /** Fired when live beat energy crosses beatThreshold upward. */
  onBeat?: (beat: number) => void;
  /** Track played-bar gradient. Default: on for the preset style, off when a single track color is set. */
  trackGradient?: boolean;
  trackGradientFrom?: string;
  trackGradientTo?: string;
  /** Drag or tap the track to seek. Enabled by default. */
  draggable?: boolean;
  /** Custom icons. Individual icon props below override this object. */
  icons?: PlayerIcons;
  playIcon?: ReactNode;
  pauseIcon?: ReactNode;
  stopIcon?: ReactNode;
  nextIcon?: ReactNode;
  previousIcon?: ReactNode;
  /** Alias for `previousIcon`. */
  prevIcon?: ReactNode;
  shuffleIcon?: ReactNode;
  repeatIcon?: ReactNode;
  volumeIcon?: ReactNode;
  volumeMuteIcon?: ReactNode;
  likeIcon?: ReactNode;
  floatingIcon?: ReactNode;
  /** Floating panel icons. Each overrides the matching `icons` slot. */
  closeIcon?: ReactNode;
  expandIcon?: ReactNode;
  collapseIcon?: ReactNode;
  moveIcon?: ReactNode;
  /** Play button style. Solid by default. */
  buttonVariant?: PlayerButtonVariant;
  buttonColor?: string;
  /** Button icon/text color. */
  textColor?: string;
  buttonTextColor?: string;
  /** Play button size: a named size or pixels. `size` is an alias. */
  buttonSize?: PlayerButtonSize | number;
  size?: PlayerButtonSize | number;
  /** Button corner radius in pixels. */
  buttonRadius?: number | string;
  buttonGradientFrom?: string;
  buttonGradientTo?: string;
  /** Player background. Ignored while `gradient` is enabled. */
  background?: string;
  /** Enable the background gradient. Disabled by default. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Player corner radius in pixels. */
  radius?: number | string;
  /** Extra controls. Each defaults to shown when its callback is supplied. */
  showPrevious?: boolean;
  showNext?: boolean;
  showLike?: boolean;
  showStop?: boolean;
  showShuffle?: boolean;
  showRepeat?: boolean;
  showVolume?: boolean;
  showFloating?: boolean;
  onStop?: () => void;
  shuffle?: boolean;
  defaultShuffle?: boolean;
  onShuffle?: (shuffle: boolean) => void;
  repeat?: boolean;
  defaultRepeat?: boolean;
  onRepeat?: (repeat: boolean) => void;
  /** Volume, 0 to 100. The volume button mutes and unmutes. */
  volume?: number;
  defaultVolume?: number;
  onVolumeChange?: (volume: number) => void;
  onVolume?: (volume: number) => void;
  floating?: boolean;
  defaultFloating?: boolean;
  onFloating?: (floating: boolean) => void;
  onFloat?: (floating: boolean) => void;
  /** Root click, for example to open the full player. Fires after `attributes.onClick`. */
  onClick?: MouseEventHandler<HTMLElement>;
  /**
   * Floating panel only (`FloatingPlayer` / `variant="floating"`): expanded
   * shows the track, sub-row, queue, and children; collapsed keeps the
   * header and playback controls. Expanded by default.
   */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpand?: () => void;
  onCollapse?: () => void;
  onExpandedChange?: (expanded: boolean) => void;
  /** Floating panel only: closing hides the panel. Open by default. */
  open?: boolean;
  defaultOpen?: boolean;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  /**
   * Floating panel only: pixel offset from its in-flow position, applied as
   * a transform. Drag the grip (or focus it and use the arrow keys) to move.
   */
  position?: FloatingPlayerPosition;
  defaultPosition?: FloatingPlayerPosition;
  /** Allow moving the floating panel by its grip. Enabled by default. */
  movable?: boolean;
  onMoveStart?: (position: FloatingPlayerPosition) => void;
  onMove?: (position: FloatingPlayerPosition) => void;
  onMoveEnd?: (position: FloatingPlayerPosition) => void;
  /** Alias for `onMove`; both fire with the new offset. */
  onPositionChange?: (position: FloatingPlayerPosition) => void;
  /** Floating panel toolbar buttons. Each is shown by default. */
  showMove?: boolean;
  showExpand?: boolean;
  showClose?: boolean;
  moveLabel?: string;
  expandLabel?: string;
  collapseLabel?: string;
  closeLabel?: string;
}

const sizePixels: Record<PlayerButtonSize, number> = { sm: 56, md: 64, lg: 72 };

export function Player({
  title, artist, artwork, artworkAlt = "", variant: variantProp = "full", playing, defaultPlaying = false,
  loading = false, liked, defaultLiked = false, progress, defaultProgress = 0,
  currentLabel, durationLabel, badge, onPlayPause, onSeek, onChange, onSeekStart, onSeekPreview, onSeekEnd, onLike, onNext, onPrevious,
  className = "", style, children, attributes,
  trackStyle, trackColor, progressColor, volumeColor, color, secondaryColor, trackSecondaryColor, trackBackground,
  trackHeight, height, peaks, analyser, animated, seed, energy, beatThreshold, onBeat, trackGradient,
  trackGradientFrom, trackGradientTo, draggable = true,
  icons, playIcon, pauseIcon, stopIcon, nextIcon, previousIcon, prevIcon, shuffleIcon,
  repeatIcon, volumeIcon, volumeMuteIcon, likeIcon, floatingIcon,
  closeIcon, expandIcon, collapseIcon, moveIcon,
  buttonVariant: buttonVariantProp = "solid", buttonColor, textColor, buttonTextColor,
  buttonSize, size, buttonRadius, buttonGradientFrom = "#ff5a5f", buttonGradientTo = "#ffc145",
  background, gradient = false, gradientFrom = "#ff5a5f", gradientTo = "#ff8a47", radius,
  showPrevious, showNext, showLike, showStop, showShuffle, showRepeat,
  showVolume, showFloating, onStop,
  shuffle, defaultShuffle = false, onShuffle,
  repeat, defaultRepeat = false, onRepeat,
  volume, defaultVolume = 80, onVolumeChange, onVolume,
  floating, defaultFloating = false, onFloating, onFloat, onClick,
  expanded, defaultExpanded = true, onExpand, onCollapse, onExpandedChange,
  open, defaultOpen = true, onClose, onOpenChange,
  position, defaultPosition, movable = true,
  onMoveStart, onMove, onMoveEnd, onPositionChange,
  showMove, showExpand, showClose,
  moveLabel = "Move player", expandLabel = "Expand player",
  collapseLabel = "Collapse player", closeLabel = "Close player",
  src, tracks, playlist, currentTrackIndex, defaultCurrentTrackIndex = 0,
  onTrackChange, onTrackSelect, onEnded, onTimeUpdate,
  onPlay, onPause, onPlaying, onBuffering, onBuffer, onWaiting, onCanPlay,
  onCanPlayThrough, onLoadedMetadata, onLoadedData, onDurationChange,
  onProgress, onError, onStalled, onSeeking, onSeeked, onRateChange, onLoadStart,
  onSuspend, onAbort, onEmptied,
  mediaSession = true, showUpNext, upNextLabel = "Up Next",
}: PlayerProps) {
  /* Unknown variants from plain JS fall back to the Space defaults
     (full player, solid button) instead of a half-mini layout. */
  const variant: PlayerVariant =
    variantProp === "mini" || variantProp === "floating" ? variantProp : "full";
  const buttonVariant: PlayerButtonVariant =
    buttonVariantProp === "outline" || buttonVariantProp === "ghost"
      || buttonVariantProp === "gradient" ? buttonVariantProp : "solid";
  const [innerPlaying, setInnerPlaying] = useState(defaultPlaying);
  const [innerLiked, setInnerLiked] = useState(defaultLiked);
  const [innerProgress, setInnerProgress] = useState(defaultProgress);
  const [innerShuffle, setInnerShuffle] = useState(defaultShuffle);
  const [innerRepeat, setInnerRepeat] = useState(defaultRepeat);
  const [innerVolume, setInnerVolume] = useState(defaultVolume);
  const [volumeBeforeMute, setVolumeBeforeMute] = useState(defaultVolume || 80);
  const [innerFloating, setInnerFloating] = useState(defaultFloating);
  const [innerExpanded, setInnerExpanded] = useState(defaultExpanded);
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [innerPosition, setInnerPosition] = useState<FloatingPlayerPosition>(
    defaultPosition ?? { x: 0, y: 0 },
  );
  const [moving, setMoving] = useState(false);
  const moveStart = useRef<{ pointerId: number; pointerX: number; pointerY: number; position: FloatingPlayerPosition } | null>(null);
  const [innerTrackIndex, setInnerTrackIndex] = useState(defaultCurrentTrackIndex);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [buffering, setBuffering] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);
  const bufferingRef = useRef(false);
  /* Track the last buffering report named, so a track switch while
     buffering stays on still reports the new track instead of leaving
     the consumer with the previous track marked as buffering. */
  const bufferingTrackRef = useRef<{ track?: PlayerTrack; index: number } | null>(null);
  const lastPlayPauseRef = useRef<boolean | null>(null);
  const lastPlayEventRef = useRef<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  /* Seek committed before metadata loads: duration is still unknown,
     so the percent is held here (tagged with its source) and applied
     when loadedmetadata/durationchange makes the duration known.
     Without this the seek is silently dropped and playback starts
     from 0 while the UI shows the seeked position. */
  const pendingSeekRef = useRef<{ src: string; percent: number } | null>(null);
  const queue = tracks ?? playlist ?? [];
  const rawTrackIndex = currentTrackIndex ?? innerTrackIndex;
  const trackIndex = queue.length
    ? Math.max(0, Math.min(queue.length - 1,
      Number.isFinite(rawTrackIndex) ? Math.floor(rawTrackIndex) : 0))
    : 0;
  const currentTrack = queue[trackIndex];
  const currentTitle = currentTrack?.title ?? title ?? "";
  const currentArtist = currentTrack?.artist ?? artist;
  const currentArtwork = currentTrack?.artwork ?? artwork;
  const currentBadge = badge ?? currentTrack?.badge;
  const audioSrc = currentTrack?.src ?? currentTrack?.url ?? currentTrack?.audioSrc ?? src;
  const upNext = queue.slice(trackIndex + 1);
  const isPlaying = playing ?? innerPlaying;
  const isLiked = liked ?? innerLiked;
  const [seekPreview, setSeekPreview] = useState<number | null>(null);
  const rawSeek = seekPreview ?? progress ?? innerProgress;
  const seek = Number.isFinite(rawSeek)
    ? Math.max(0, Math.min(100, rawSeek)) : 0;
  const isShuffle = shuffle ?? innerShuffle;
  const isRepeat = repeat ?? innerRepeat;
  const [volumePreview, setVolumePreview] = useState<number | null>(null);
  const rawLevel = volumePreview ?? volume ?? innerVolume;
  // A non-finite level would render value="NaN" and assigning it to
  // audio.volume throws; fall back to the default level.
  const level = Number.isFinite(rawLevel)
    ? Math.max(0, Math.min(100, rawLevel)) : 80;
  const isFloating = floating ?? innerFloating;
  const isFloatingPanel = variant === "floating";
  const isExpanded = expanded ?? innerExpanded;
  const isOpen = open ?? innerOpen;
  const panelPosition = position ?? innerPosition;

  /* Space default: waveform sits directly on the player surface.
     A track background is painted only when explicitly supplied. */
  const explicitTrackStyle = trackStyle !== undefined;
  const rawTrackHeight = trackHeight ?? height
    ?? (variant === "full" ? 52 : explicitTrackStyle ? 30 : 4);
  const resolvedTrackHeight = Number.isFinite(rawTrackHeight) && rawTrackHeight > 0
    ? rawTrackHeight : variant === "full" ? 52 : explicitTrackStyle ? 30 : 4;
  const namedPlaySize = sizePixels[(buttonSize ?? size) as PlayerButtonSize] ?? 64;
  const rawPlaySize = typeof (buttonSize ?? size) === "number"
    ? (buttonSize ?? size) as number
    : namedPlaySize;
  const playSize = Number.isFinite(rawPlaySize) && rawPlaySize > 0
    ? rawPlaySize : 64;
  const buttonRadiusValue = typeof buttonRadius === "number"
    ? Number.isFinite(buttonRadius) ? `${buttonRadius / 16}rem` : "62.4375rem"
    : buttonRadius ?? "62.4375rem";
  const controlSize = variant === "full"
    ? Math.max(32, Math.round(playSize * 0.72))
    : Math.max(42, Math.round(playSize * 0.72));
  const buttonText = buttonTextColor ?? textColor;
  const solidColor = buttonColor ?? "#ff5a5f";

  const rootStyle = customStyle(
    { borderRadius: variant === "floating" ? "1.25rem" : variant === "mini" ? "0.75rem" : "0.875rem",
      boxShadow: safeStyleValue(variant === "mini" ? undefined : "var(--stackdiorama-shadow-lg)"),
      ...(variant === "floating" && !background && !gradient
        ? { background: "color-mix(in srgb, var(--stackdiorama-player-bg) 94%, transparent)" } : {}),
      ...attributes?.style },
    { color: optionalColor(color), background: safeBackground(background), radius: typeof radius === "number" ? (Number.isFinite(radius) ? `${radius / 16}rem` : undefined) : radius, gradient, gradientFrom, gradientTo },
    style,
  );
  if (
    isFloatingPanel &&
    (panelPosition.x !== 0 || panelPosition.y !== 0) &&
    style?.transform === undefined &&
    attributes?.style?.transform === undefined
  ) {
    rootStyle.transform = `translate(${(Number.isFinite(panelPosition.x) ? panelPosition.x : 0) / 16}rem, ${(Number.isFinite(panelPosition.y) ? panelPosition.y : 0) / 16}rem)`;
  }

  function playButtonStyle(): CSSProperties {
    const base: CSSProperties = {
      width: `${playSize / 16}rem`, height: `${playSize / 16}rem`, flex: "none",
      borderRadius: buttonRadiusValue, color: optionalColor(buttonText),
      display: "grid", placeItems: "center", cursor: safeStyleValue(loading || buffering ? "wait" : "pointer"),
      fontSize: `${(playSize * 0.4375) / 16}rem`,
    };
    if (buttonVariant === "gradient") {
      return { ...base, background: safeGradient(`linear-gradient(120deg, ${buttonGradientFrom}, ${buttonGradientTo})`),
        border: "0.125rem solid transparent", color: optionalColor(buttonText ?? "#fff"),
        boxShadow: safeStyleValue(`0 0.625rem 1.375rem -0.625rem color-mix(in srgb, ${buttonGradientFrom} 75%, transparent)`) };
    }
    if (buttonVariant === "outline") {
      return { ...base, background: "transparent", border: safeStyleValue(`0.125rem solid ${solidColor}`),
        color: optionalColor(buttonText ?? (buttonColor ?? "var(--stackdiorama-coral-text, #C22E35)")) };
    }
    if (buttonVariant === "ghost") {
      return { ...base, background: "transparent", border: "0.125rem solid transparent",
        color: optionalColor(buttonText ?? solidColor) };
    }
    return { ...base, background: safeBackground(buttonColor ?? "var(--stackdiorama-coral, #FF5A5F)"), border: "0.125rem solid transparent",
      color: optionalColor(buttonText ?? "#fff") };
  }

  function controlStyle(active = false): CSSProperties {
    const base: CSSProperties = {
      width: `${controlSize / 16}rem`, height: `${controlSize / 16}rem`, flex: "none",
      borderRadius: buttonRadiusValue, display: "inline-flex",
      alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "1.25rem",
    };
    if (active) {
      return { ...base, background: "rgba(127,140,160,.16)",
        border: "0.09375rem solid transparent", color: optionalColor(buttonText ?? "var(--stackdiorama-player-on)") };
    }
    if (buttonVariant === "outline") {
      return { ...base, background: "transparent", border: "0.09375rem solid rgba(127,140,160,.5)",
        color: optionalColor(buttonText ?? "var(--stackdiorama-player-muted)") };
    }
    if (buttonVariant === "ghost") {
      return { ...base, background: "transparent", border: "0.09375rem solid transparent",
        color: optionalColor(buttonText ?? "var(--stackdiorama-player-muted)") };
    }
    return { ...base, background: "rgba(127,140,160,.16)", border: "0.09375rem solid transparent",
      color: optionalColor(buttonText ?? "var(--stackdiorama-player-muted)") };
  }

  function subrowStyle(active = false): CSSProperties {
    return { width: "2.625rem", height: "2.625rem", flex: "none", borderRadius: buttonRadiusValue,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      cursor: "pointer", fontSize: "1.25rem", transition: ".15s",
      border: safeStyleValue(`0.0625rem solid ${active ? "var(--stackdiorama-coral)" : "var(--stackdiorama-player-line)"}`),
      background: safeBackground(active ? "color-mix(in srgb, var(--stackdiorama-coral) 10%, transparent)" : "transparent"),
      color: optionalColor(active ? "var(--stackdiorama-coral)" : "var(--stackdiorama-player-muted)") };
  }
  /* onPlayPause is the request/state callback: user actions always send
     it (a controlled parent may reject and be asked again), while native
     audio events only send it when it differs from the last value sent,
     so an OS pause syncs the UI without double-firing after a click.
     onPlay/onPause report real playback: with an audio element they fire
     from its native events, never optimistically from a click that the
     browser may refuse; without one they fire here, deduped per track. */
  function notifyPlayEvent(next: boolean, track = currentTrack, index = trackIndex) {
    const key = `${next}:${index}:${track?.src ?? track?.url ?? track?.audioSrc ?? src ?? ""}`;
    if (lastPlayEventRef.current === key) return;
    lastPlayEventRef.current = key;
    if (next) onPlay?.(track, index);
    else onPause?.(track, index);
  }
  function setPlaying(next: boolean, track = currentTrack, index = trackIndex) {
    /* Spinner immediately on play click, until playing/canplay. */
    if (audioSrc) setBufferingState(next && (audioRef.current?.readyState ?? 0) < 3, track, index);
    if (playing === undefined) setInnerPlaying(next);
    lastPlayPauseRef.current = next;
    onPlayPause?.(next);
    if (!audioSrc) notifyPlayEvent(next, track, index);
  }
  function syncNativePlaying(next: boolean) {
    if (playing === undefined) setInnerPlaying(next);
    if (lastPlayPauseRef.current !== next) {
      lastPlayPauseRef.current = next;
      onPlayPause?.(next);
    }
    notifyPlayEvent(next);
  }
  function setBufferingState(next: boolean, track = currentTrack, index = trackIndex) {
    const reported = bufferingTrackRef.current;
    const sameTrack = reported?.track === track && reported?.index === index;
    if (bufferingRef.current === next && (sameTrack || !next)) {
      if (!next) bufferingTrackRef.current = { track, index };
      return;
    }
    bufferingRef.current = next;
    bufferingTrackRef.current = { track, index };
    setBuffering(next);
    onBuffering?.(next, track, index);
    onBuffer?.(next, track, index);
  }
  function togglePlay() { setPlaying(!isPlaying); }
  function stop() {
    if (playing === undefined) setInnerPlaying(false);
    if (progress === undefined) setInnerProgress(0);
    pendingSeekRef.current = null;
    if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0; }
    setAudioTime(0);
    setBufferingState(false);
    if (isPlaying) {
      lastPlayPauseRef.current = false;
      onPlayPause?.(false);
      if (!audioSrc) notifyPlayEvent(false);
    }
    onSeek?.(0);
    onChange?.(0);
    onStop?.();
  }
  function toggleLike() {
    const next = !isLiked;
    if (liked === undefined) setInnerLiked(next);
    onLike?.(next);
  }
  function changeSeek(value: number, elementAlreadySeeked = false) {
    const next = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
    if (progress === undefined) setInnerProgress(next);
    const audio = audioRef.current;
    if (!elementAlreadySeeked && audio && Number.isFinite(audio.duration) && audio.duration > 0) {
      pendingSeekRef.current = null;
      audio.currentTime = (next / 100) * audio.duration;
      setAudioTime(audio.currentTime);
    } else if (!elementAlreadySeeked && audio && audioSrc) {
      /* Duration unknown yet (metadata not loaded): hold the seek
         instead of dropping it. onSeek still fires now, exactly as
         a post-metadata seek; only the element position waits. */
      pendingSeekRef.current = { src: audioSrc, percent: next };
    }
    onSeek?.(next);
    onChange?.(next);
  }
  function applyPendingSeek(audio: HTMLAudioElement) {
    const pending = pendingSeekRef.current;
    if (!pending || pending.src !== audioSrc) return;
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    pendingSeekRef.current = null;
    audio.currentTime = (pending.percent / 100) * audio.duration;
    setAudioTime(audio.currentTime);
    if (progress === undefined) setInnerProgress(pending.percent);
  }
  function toggleShuffle() {
    const next = !isShuffle;
    if (shuffle === undefined) setInnerShuffle(next);
    onShuffle?.(next);
  }
  function toggleRepeat() {
    const next = !isRepeat;
    if (repeat === undefined) setInnerRepeat(next);
    onRepeat?.(next);
  }
  function changeVolume(value: number) {
    const next = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : level;
    if (volume === undefined) setInnerVolume(next);
    if (next > 0) setVolumeBeforeMute(next);
    onVolumeChange?.(next);
    onVolume?.(next);
  }
  function toggleMute() {
    changeVolume(level > 0 ? 0 : volumeBeforeMute || 80);
  }
  function toggleFloating() {
    const next = !isFloating;
    if (floating === undefined) setInnerFloating(next);
    onFloating?.(next);
    onFloat?.(next);
  }
  function toggleExpanded() {
    const next = !isExpanded;
    if (expanded === undefined) setInnerExpanded(next);
    if (next) onExpand?.();
    else onCollapse?.();
    onExpandedChange?.(next);
  }
  function closePanel() {
    // Closing unmounts the audio element; pause first and sync state so
    // reopening does not resume playback the user already dismissed.
    audioRef.current?.pause();
    if (isPlaying) syncNativePlaying(false);
    if (open === undefined) setInnerOpen(false);
    onClose?.();
    onOpenChange?.(false);
  }
  function changePosition(next: FloatingPlayerPosition) {
    if (position === undefined) setInnerPosition(next);
    onMove?.(next);
    onPositionChange?.(next);
  }
  function onGripPointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (!movable || event.button !== 0 || moveStart.current) return;
    moveStart.current = {
      pointerId: event.pointerId,
      pointerX: event.clientX, pointerY: event.clientY, position: panelPosition,
    };
    setMoving(true);
    onMoveStart?.(panelPosition);
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* capture is best effort */ }
  }
  function onGripPointerMove(event: PointerEvent<HTMLButtonElement>) {
    const start = moveStart.current;
    if (!start || event.pointerId !== start.pointerId) return;
    if (event.pointerType === "mouse" && event.buttons === 0) return;
    changePosition({
      x: start.position.x + event.clientX - start.pointerX,
      y: start.position.y + event.clientY - start.pointerY,
    });
  }
  function onGripPointerUp(event: PointerEvent<HTMLButtonElement>) {
    const start = moveStart.current;
    if (!start || event.pointerId !== start.pointerId) return;
    moveStart.current = null;
    setMoving(false);
    // Report the drop point from the gesture itself; a controlled
    // position prop may not have caught up with the last move.
    onMoveEnd?.({
      x: start.position.x + event.clientX - start.pointerX,
      y: start.position.y + event.clientY - start.pointerY,
    });
  }
  function onGripKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!movable) return;
    const step = event.shiftKey ? 32 : 8;
    const delta: Record<string, FloatingPlayerPosition> = {
      ArrowLeft: { x: -step, y: 0 }, ArrowRight: { x: step, y: 0 },
      ArrowUp: { x: 0, y: -step }, ArrowDown: { x: 0, y: step },
    };
    if (event.key === "Home") {
      event.preventDefault();
      onMoveStart?.(panelPosition);
      changePosition({ x: 0, y: 0 });
      onMoveEnd?.({ x: 0, y: 0 });
      return;
    }
    const move = delta[event.key];
    if (!move) return;
    event.preventDefault();
    const next = { x: panelPosition.x + move.x, y: panelPosition.y + move.y };
    onMoveStart?.(panelPosition);
    changePosition(next);
    onMoveEnd?.(next);
  }


  function formatTime(seconds: number) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const total = Math.floor(seconds);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  }
  function selectTrack(index: number, autoplay = true) {
    if (!queue.length) return;
    const nextIndex = Math.max(0, Math.min(queue.length - 1, index));
    if (currentTrackIndex === undefined) setInnerTrackIndex(nextIndex);
    /* Re-selecting the current track (previous on track 1, repeat wrap
       on a single track) keeps the same src, so the element itself
       must rewind or playback continues from the old position while
       the UI shows 0. */
    if (nextIndex === trackIndex && audioRef.current) audioRef.current.currentTime = 0;
    pendingSeekRef.current = null;
    setAudioTime(0);
    if (progress === undefined) setInnerProgress(0);
    onTrackChange?.(queue[nextIndex], nextIndex);
    onTrackSelect?.(queue[nextIndex], nextIndex);
    if (autoplay) {
      setPlaying(true, queue[nextIndex], nextIndex);
      /* The element still holds the previous track, so its readyState
         says nothing about the new source: show buffering now, until
         canplay/playing for the selected track clears it. */
      const nextSrc =
        queue[nextIndex]?.src ?? queue[nextIndex]?.url ??
        queue[nextIndex]?.audioSrc ?? src;
      if (nextSrc && nextIndex !== trackIndex) setBufferingState(true, queue[nextIndex], nextIndex);
    }
  }
  function nextTrack() {
    if (!queue.length) { onNext?.(); return; }
    let nextIndex = trackIndex + 1;
    if (isShuffle && queue.length > 1) {
      do { nextIndex = Math.floor(Math.random() * queue.length); } while (nextIndex === trackIndex);
    }
    if (nextIndex >= queue.length) {
      if (isRepeat) nextIndex = 0;
      else { if (isPlaying) setPlaying(false); onNext?.(undefined, trackIndex); return; }
    }
    onNext?.(queue[nextIndex], nextIndex);
    selectTrack(nextIndex);
  }
  function previousTrack() {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      pendingSeekRef.current = null;
      audio.currentTime = 0;
      setAudioTime(0);
      if (progress === undefined) setInnerProgress(0);
      onSeek?.(0);
      onChange?.(0);
      onPrevious?.(currentTrack, trackIndex);
      return;
    }
    if (!queue.length) { onPrevious?.(); return; }
    const previousIndex = Math.max(0, trackIndex - 1);
    onPrevious?.(queue[previousIndex], previousIndex);
    selectTrack(previousIndex);
  }
  function handleEnded() {
    onEnded?.(currentTrack, trackIndex);
    if (isRepeat && audioRef.current) {
      lastPlayEventRef.current = null;
      audioRef.current.currentTime = 0;
      void audioRef.current.play().catch((error: unknown) => {
        if (error instanceof DOMException
          && (error.name === "NotAllowedError" || error.name === "NotSupportedError")) {
          setBufferingState(false);
          syncNativePlaying(false);
        }
      });
      return;
    }
    if (queue.length && trackIndex < queue.length - 1) nextTrack();
    else if (isPlaying) setPlaying(false);
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioSrc) return;
    audio.volume = Math.max(0, Math.min(100, level)) / 100;
  }, [audioSrc, level]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!isOpen || !audioSrc) { setBufferingState(false); return; }
    if (!audio) return;
    if (isPlaying) {
      if (audio.readyState < 3) setBufferingState(true);
      void audio.play().catch((error: unknown) => {
        /* AbortError is a superseded play/load request; the newer effect
           run owns playback. A refusal must sync the UI to paused. */
        if (error instanceof DOMException
          && (error.name === "NotAllowedError" || error.name === "NotSupportedError")) {
          setBufferingState(false);
          syncNativePlaying(false);
        }
      });
    } else audio.pause();
    // syncNativePlaying reads the current track and callbacks.
  }, [audioSrc, isPlaying, trackIndex, isOpen]);

  /* A new track starts at 0 with unknown duration; stale time/duration
     from the previous track must not drive labels or Media Session. */
  const seenSrcRef = useRef(audioSrc);
  useEffect(() => {
    if (seenSrcRef.current === audioSrc) return;
    seenSrcRef.current = audioSrc;
    pendingSeekRef.current = null;
    setAudioTime(0);
    setAudioDuration(0);
    if (!isPlaying || !audioSrc) setBufferingState(false);
    // isPlaying/setBufferingState read the render that changed the track.
  }, [audioSrc]);

  /* Controlled progress changed from outside (for example a lyrics line
     click) seeks the audio; timeupdate feedback stays within the
     threshold and never fights the element. */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioSrc || progress === undefined) return;
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const target = (Math.max(0, Math.min(100, progress)) / 100) * audio.duration;
    if (Math.abs(audio.currentTime - target) > 1.5) {
      audio.currentTime = target;
      setAudioTime(target);
    }
  }, [progress, audioSrc, audioDuration]);

  /* Latest actions for media session handlers, which outlive a render. */
  const mediaActionsRef = useRef({ setPlaying, nextTrack, previousTrack, stop, changeSeek });
  mediaActionsRef.current = { setPlaying, nextTrack, previousTrack, stop, changeSeek };
  /* Publish to the OS only after playback first starts, so rendering a
     paused player (for example a docs preview) never hijacks another
     app's media session. Once active it stays, so OS resume works. */
  const mediaActive = isOpen && mediaSession && sessionActive && Boolean(audioSrc);
  const mediaOwnedRef = useRef<MediaMetadata | null>(null);
  useEffect(() => {
    if (!mediaActive || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    if (typeof MediaMetadata !== "undefined") {
      const metadata = new MediaMetadata({
        title: currentTitle,
        artist: currentArtist ?? "",
        album: currentTrack?.album ?? "",
        artwork: currentArtwork ? [{ src: currentArtwork }] : [],
      });
      mediaOwnedRef.current = metadata;
      session.metadata = metadata;
    }
    const seekBy = (offset: number) => {
      const audio = audioRef.current;
      if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
      const target = Math.max(0, Math.min(audio.duration, audio.currentTime + offset));
      setAudioTime(target);
      mediaActionsRef.current.changeSeek((target / audio.duration) * 100);
    };
    const handlers: Array<[MediaSessionAction, MediaSessionActionHandler | null]> = [
      ["play", () => mediaActionsRef.current.setPlaying(true)],
      ["pause", () => mediaActionsRef.current.setPlaying(false)],
      ["stop", () => mediaActionsRef.current.stop()],
      ["nexttrack", queue.length > 1 ? () => mediaActionsRef.current.nextTrack() : null],
      ["previoustrack", queue.length > 1 ? () => mediaActionsRef.current.previousTrack() : null],
      ["seekbackward", (details) => seekBy(-(details.seekOffset ?? 10))],
      ["seekforward", (details) => seekBy(details.seekOffset ?? 10)],
      ["seekto", (details) => {
        const audio = audioRef.current;
        if (details.seekTime === undefined || !audio) return;
        const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
        const target = Math.max(0, duration ? Math.min(duration, details.seekTime) : details.seekTime);
        if (details.fastSeek && typeof audio.fastSeek === "function") {
          audio.fastSeek(target);
          setAudioTime(target);
          if (duration) mediaActionsRef.current.changeSeek((target / duration) * 100, true);
        } else if (duration) {
          setAudioTime(target);
          mediaActionsRef.current.changeSeek((target / duration) * 100);
        } else {
          audio.currentTime = target;
          setAudioTime(target);
        }
      }],
    ];
    handlers.forEach(([action, handler]) => {
      try { session.setActionHandler(action, handler); } catch { /* Unsupported action. */ }
    });
    return () => {
      /* Another player may have taken over the session since this effect
         ran; clearing then would kill its metadata and controls. */
      if (mediaOwnedRef.current && session.metadata !== mediaOwnedRef.current) return;
      mediaOwnedRef.current = null;
      handlers.forEach(([action]) => {
        try { session.setActionHandler(action, null); } catch { /* Unsupported action. */ }
      });
      session.metadata = null;
      session.playbackState = "none";
    };
  }, [mediaActive, currentTitle, currentArtist, currentTrack?.album, currentArtwork, queue.length]);
  /* Playback/position state update in place; tearing the session down on
     every play, pause, or time update flickers the OS media controls. */
  useEffect(() => {
    if (!mediaActive || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    if (mediaOwnedRef.current && session.metadata !== mediaOwnedRef.current) return;
    session.playbackState = isPlaying ? "playing" : "paused";
    if (audioDuration > 0 && typeof session.setPositionState === "function") {
      try {
        session.setPositionState({
          duration: audioDuration,
          playbackRate: audioRef.current?.playbackRate ?? 1,
          position: Math.max(0, Math.min(audioTime, audioDuration)),
        });
      } catch { /* Position state is optional. */ }
    }
  }, [mediaActive, isPlaying, audioTime, audioDuration]);

  const icon = {
    play: playIcon ?? icons?.play ?? <PlayIcon />,
    pause: pauseIcon ?? icons?.pause ?? <PauseIcon />,
    stop: stopIcon ?? icons?.stop ?? <StopIcon />,
    next: nextIcon ?? icons?.next ?? <NextIcon />,
    previous: previousIcon ?? prevIcon ?? icons?.previous ?? icons?.prev ?? <PreviousIcon />,
    shuffle: shuffleIcon ?? icons?.shuffle ?? <ShuffleIcon />,
    repeat: repeatIcon ?? icons?.repeat ?? <RepeatIcon />,
    volume: level > 0
      ? volumeIcon ?? icons?.volume ?? <VolumeIcon />
      : volumeMuteIcon ?? icons?.volumeMute ?? volumeIcon ?? icons?.volume ?? <VolumeMuteIcon />,
    like: likeIcon ?? icons?.like ?? <HeartIcon />,
    floating: floatingIcon ?? icons?.floating ?? <FloatingIcon />,
    close: closeIcon ?? icons?.close ?? <CloseIcon />,
    expand: expandIcon ?? icons?.expand ?? <ChevronDownIcon />,
    collapse: collapseIcon ?? icons?.collapse ?? <ChevronUpIcon />,
    move: moveIcon ?? icons?.move ?? <GripIcon />,
  };
  const visible = {
    previous: showPrevious ?? Boolean(onPrevious || queue.length > 1),
    next: showNext ?? Boolean(onNext || queue.length > 1),
    stop: showStop ?? Boolean(onStop),
    shuffle: showShuffle ?? Boolean(onShuffle),
    repeat: showRepeat ?? Boolean(onRepeat),
    volume: showVolume ?? Boolean(onVolumeChange ?? onVolume),
    floating: showFloating ?? Boolean(onFloating ?? onFloat),
  };

  const likeVisible = showLike ?? variant === "full";
  const artSize = variant === "full" ? "w-[5.25rem] h-[5.25rem] rounded-[0.6875rem]"
    : variant === "floating" ? "w-[2.875rem] h-[2.875rem] rounded-[0.5625rem]" : "w-[2.75rem] h-[2.75rem] rounded-[0.5625rem]";
  const header = (
    <div className={`flex items-center min-w-[0] ${variant === "full" ? "gap-[1rem]" : "gap-[0.75rem] flex-1"}`}>
      {currentArtwork
        ? <img className={`stackdiorama-player__art object-cover flex-none ${artSize}`} src={currentArtwork} alt={artworkAlt} />
        : <span className={`stackdiorama-player__art flex-none grid [place-items:center] [background:var(--stackdiorama-coral)] text-white ${artSize} ${variant === "full" ? "text-[1.5rem]" : "text-[1.125rem]"}`} aria-hidden="true"><MusicIcon /></span>}
      <div className="stackdiorama-player__meta grid min-w-[0] flex-1">
        {currentBadge && variant === "full" ? <span style={{ justifySelf: "start", marginBottom: "0.5rem" }}>{currentBadge}</span> : null}
        <strong style={variant === "full" ? undefined : { fontSize: "0.875rem" }}>{currentTitle}</strong>
        {currentArtist ? <small style={variant === "full" ? undefined : { fontSize: "0.75rem", marginTop: 0 }}>{currentArtist}</small> : null}
      </div>
      {currentBadge && variant !== "full" ? <span className="[margin-left:auto]">{currentBadge}</span> : null}
    </div>
  );
  const track = (
    <div className="stackdiorama-player__track"
      style={{ display: "grid", minWidth: 0, marginTop: variant === "full" ? "1rem" : "0.5625rem" }}>
      <AudioTrackBar
        value={seek}
        variant={trackStyle ?? "standard"}
        height={resolvedTrackHeight}
        color={trackColor ?? progressColor ?? color
          ?? (explicitTrackStyle && trackStyle !== "standard" && trackStyle !== "default" && trackStyle !== "waveform" ? undefined : "#FF5A5F")}
        secondaryColor={secondaryColor ?? trackSecondaryColor
          ?? (explicitTrackStyle && trackStyle !== "standard" && trackStyle !== "default" && trackStyle !== "waveform" ? undefined : "#FF5A5F")}
        background={trackBackground ?? "transparent"}
        radius={trackBackground ? 10 : undefined}
        peaks={currentTrack?.peaks ?? peaks} seed={seed ?? trackIndex}
        analyser={analyser} animated={animated} energy={energy}
        beatThreshold={beatThreshold} onBeat={onBeat}
        gradient={trackGradient ?? ((trackColor ?? progressColor ?? color)
          && !(secondaryColor ?? trackSecondaryColor) ? false : undefined)}
        gradientFrom={trackGradientFrom} gradientTo={trackGradientTo}
        playing={isPlaying}
        draggable={draggable}
        onSeek={(value) => { setSeekPreview(null); changeSeek(value); }}
        onSeekStart={onSeekStart}
        onSeekPreview={(value) => { setSeekPreview(value); onSeekPreview?.(value); }}
        onSeekEnd={(value) => { setSeekPreview(null); onSeekEnd?.(value); }}
        label={`Seek ${currentTitle}`}
        style={{ width: "100%", display: "block" }}
      />
      {currentLabel || durationLabel || audioSrc ? (
        <div className="flex justify-between [font-family:var(--stackdiorama-font-mono)] text-[0.71875rem] [margin-top:0.25rem]"
          style={{ color: "var(--stackdiorama-player-faint)" }}><span>{currentLabel ?? formatTime(seekPreview !== null && audioDuration > 0 ? seekPreview / 100 * audioDuration : audioTime)}</span><span>{durationLabel ?? (audioDuration > 0 ? formatTime(audioDuration) : typeof currentTrack?.duration === "string" ? currentTrack.duration : typeof currentTrack?.duration === "number" ? formatTime(currentTrack.duration) : formatTime(audioDuration))}</span></div>
      ) : null}
    </div>
  );
  const controls = (
    <div
      className="stackdiorama-player__controls flex items-center justify-center gap-[0.375rem]"
      style={{ display: "flex", alignItems: "center", justifyContent: "center",
        gap: "0.375rem", flexWrap: "wrap", minWidth: 0, flex: "none",
        marginTop: variant === "full" ? "0.625rem" : 0 }}
    >
      {visible.shuffle ? (
        <button type="button" className={`stackdiorama-player__shuffle${isShuffle ? " is-active" : ""}`}
          style={controlStyle(isShuffle)} aria-label="Shuffle" aria-pressed={isShuffle}
          onClick={toggleShuffle}>{icon.shuffle}</button>
      ) : null}
      {visible.previous ? (
        <button type="button" className="stackdiorama-player__previous"
          style={{ ...controlStyle(), fontSize: "1.5rem" }}
          aria-label="Previous track" onClick={previousTrack}>{icon.previous}</button>
      ) : null}
      <button
        type="button" className="stackdiorama-player__play grid [place-items:center] border-0 rounded-full text-white cursor-pointer flex-none" style={playButtonStyle()} disabled={loading}
        aria-label={loading || buffering ? "Loading" : isPlaying ? "Pause" : "Play"} aria-busy={loading || buffering || undefined}
        onClick={togglePlay}
      >
        {loading || buffering ? <span className={`stackdiorama-spinner w-[1.3125rem] h-[1.3125rem] [border-width:0.1640625rem] border-solid [border-color:color-mix(in_srgb,currentColor_28%,transparent)] [border-top-color:currentColor] rounded-full [animation:stackdiorama-spin_.7s_linear_infinite]`} aria-hidden="true" /> : isPlaying ? icon.pause : icon.play}
      </button>
      {visible.next ? (
        <button type="button" className="stackdiorama-player__next"
          style={{ ...controlStyle(), fontSize: "1.5rem" }}
          aria-label="Next track" onClick={nextTrack}>{icon.next}</button>
      ) : null}
      {visible.repeat ? (
        <button type="button" className={`stackdiorama-player__repeat${isRepeat ? " is-active" : ""}`}
          style={controlStyle(isRepeat)} aria-label="Repeat" aria-pressed={isRepeat}
          onClick={toggleRepeat}>{icon.repeat}</button>
      ) : null}
    </div>
  );
  const subrow = (visible.stop || likeVisible || visible.volume || visible.floating) ? (
    <div className="stackdiorama-player__subrow flex items-center gap-[0.875rem] flex-wrap"
      style={{ marginTop: "0.75rem" }}>
      {visible.stop ? (
        <button type="button" className="stackdiorama-player__stop" style={subrowStyle()}
          aria-label="Stop" title="Stop" onClick={stop}>{icon.stop}</button>
      ) : null}
      {likeVisible ? (
        <button
          type="button" className={`stackdiorama-player__like${isLiked ? " is-liked" : ""}`}
          style={subrowStyle(isLiked)}
          aria-label={isLiked ? "Unlike" : "Like"} title="Like" aria-pressed={isLiked} onClick={toggleLike}
        >
          {icon.like}
        </button>
      ) : null}
      {visible.volume ? (
        <span className="stackdiorama-player__volume"
          style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", flex: "1 1 9.375rem", minWidth: "9.375rem",
            color: "var(--stackdiorama-player-muted)" }}>
          <button type="button"
            style={{ width: "1.75rem", height: "2.625rem", flex: "none", display: "inline-flex", alignItems: "center",
              justifyContent: "center", border: 0, background: "transparent", padding: 0,
              color: optionalColor(level === 0 ? "var(--stackdiorama-player-on)" : "inherit"), cursor: "pointer", fontSize: "1rem" }}
            aria-label={level > 0 ? "Mute" : "Unmute"} aria-pressed={level === 0}
            onClick={toggleMute}>{icon.volume}</button>
          <input type="range" min="0" max="100" step="1" value={level}
            className="stackdiorama-slider w-full [accent-color:var(--stackdiorama-coral)] [touch-action:none] cursor-pointer stackdiorama-player__volume-slider" aria-label="Volume"
            style={{ flex: "1 1 auto", minWidth: 0, height: "2.25rem",
              accentColor: optionalColor(volumeColor ?? progressColor ?? trackColor ?? color ?? "var(--stackdiorama-coral)"),
              ["--fill" as string]: `calc(0.75rem + (100% - 1.5rem) * ${level / 100})`,
              ["--stackdiorama-slider-from" as string]: safeBackground(volumeColor ?? progressColor ?? trackColor ?? color ?? "var(--stackdiorama-coral)"),
              ["--stackdiorama-slider-to" as string]: safeBackground(volumeColor ?? progressColor ?? trackColor ?? color ?? "var(--stackdiorama-coral)") }}
            onChange={(event) => { setVolumePreview(Number(event.target.value)); changeVolume(Number(event.target.value)); }} onPointerUp={() => setVolumePreview(null)} onPointerCancel={() => setVolumePreview(null)} onKeyUp={() => setVolumePreview(null)} onBlur={() => setVolumePreview(null)} />
        </span>
      ) : null}
      {visible.floating ? (
        <button type="button" className={`stackdiorama-player__floating${isFloating ? " is-active" : ""}`}
          style={{ border: safeStyleValue(`0.0625rem solid ${isFloating ? "var(--stackdiorama-orange)" : "var(--stackdiorama-player-line)"}`),
            background: "transparent", color: "var(--stackdiorama-player-muted)",
            borderRadius: "min(var(--stackdiorama-radius, 0.875rem), 0.875rem)", padding: "0.3125rem 0.625rem",
            fontFamily: "var(--stackdiorama-font-mono)", fontSize: "0.75rem", fontWeight: 700, minHeight: "2.125rem",
            display: "inline-flex", alignItems: "center", gap: "0.375rem", cursor: "pointer", flex: "none" }}
          aria-label="Floating player" aria-pressed={isFloating}
          onClick={toggleFloating}>{icon.floating}<span>Floating</span></button>
      ) : null}
    </div>
  ) : null;

  const panelCollapsed = isFloatingPanel && !isExpanded;
  const panelButtonStyle: CSSProperties = {
    width: "1.75rem", height: "1.75rem", flex: "none", display: "inline-flex",
    alignItems: "center", justifyContent: "center", border: 0,
    background: "transparent", padding: 0, cursor: "pointer",
    borderRadius: buttonRadius ?? 8, color: "var(--stackdiorama-player-muted)",
    fontSize: "1rem",
  };
  const panelToolbar = isFloatingPanel &&
    ((showMove ?? movable) || (showExpand ?? true) || (showClose ?? true)) ? (
    <div className="stackdiorama-player__panel-bar"
      style={{ display: "flex", alignItems: "center", gap: "0.125rem", marginBottom: "0.375rem" }}>
      {(showMove ?? movable) ? (
        <button type="button" className="stackdiorama-player__move"
          style={{ ...panelButtonStyle, cursor: safeStyleValue(movable ? (moving ? "grabbing" : "grab") : "default"),
            touchAction: "none" }}
          aria-label={moveLabel} title={moveLabel} disabled={!movable}
          onPointerDown={onGripPointerDown} onPointerMove={onGripPointerMove}
          onPointerUp={onGripPointerUp} onPointerCancel={onGripPointerUp}
          onLostPointerCapture={onGripPointerUp}
          onKeyDown={onGripKeyDown}>{icon.move}</button>
      ) : null}
      <span style={{ flex: 1 }} />
      {(showExpand ?? true) ? (
        <button type="button" className="stackdiorama-player__expand"
          style={panelButtonStyle} aria-expanded={isExpanded}
          aria-label={isExpanded ? collapseLabel : expandLabel}
          title={isExpanded ? collapseLabel : expandLabel}
          onClick={toggleExpanded}>{isExpanded ? icon.collapse : icon.expand}</button>
      ) : null}
      {(showClose ?? true) ? (
        <button type="button" className="stackdiorama-player__close"
          style={panelButtonStyle} aria-label={closeLabel} title={closeLabel}
          onClick={closePanel}>{icon.close}</button>
      ) : null}
    </div>
  ) : null;

  if (isFloatingPanel && !isOpen) return null;

  return (
    <div
      {...attributes}
      className={`stackdiorama-player stackdiorama-player--${variant}${panelCollapsed ? " is-collapsed" : isFloatingPanel ? " is-expanded" : ""} [border:0.0625rem_solid_var(--stackdiorama-player-border)] rounded-[0.875rem] p-[1.25rem] [background:var(--stackdiorama-player-bg)] [color:var(--stackdiorama-player-ink)] w-full [box-sizing:border-box] [font-family:var(--stackdiorama-font)] ${stackdioramaPlayerClasses[variant] ?? ""} stackdiorama-player--button-${buttonVariant} ${attributes?.className ?? ""} ${className}`.trim()}
      data-playing={isPlaying || undefined}
      data-floating={isFloating || undefined}
      data-expanded={isFloatingPanel ? isExpanded : undefined}
      style={rootStyle}
      onClick={(event) => { attributes?.onClick?.(event); onClick?.(event); }}
    >
      {panelToolbar}
      {variant === "full" ? (
        <>{header}{track}{controls}{subrow}</>
      ) : (
        <>
          <div className="flex items-center gap-[0.75rem] min-w-[0]">{header}{controls}</div>
          {panelCollapsed ? null : <>{track}{subrow}</>}
        </>
      )}

      {!panelCollapsed && (showUpNext ?? queue.length > 1) && upNext.length ? (
        <div className="stackdiorama-player__up-next" style={{ marginTop: "0.875rem", borderTop: "0.0625rem solid var(--stackdiorama-player-line)", paddingTop: "0.5rem" }}>
          <div style={{ fontSize: "0.6875rem", fontWeight: 800, letterSpacing: ".07em", textTransform: "uppercase", color: "var(--stackdiorama-player-faint)", margin: "0.125rem 0 -0.125rem" }}>{upNextLabel}</div>
          {upNext.map((track, offset) => {
            const index = trackIndex + offset + 1;
            return (
              <button key={track.id ?? `${track.title}-${index}`} type="button"
                className="stackdiorama-player__up-next-track"
                style={{ display: "flex", alignItems: "center", gap: "0.75rem", width: "100%", padding: "0.5625rem 0.625rem", minHeight: "3.25rem", border: 0, borderRadius: "0.5625rem", background: "transparent", color: "inherit", textAlign: "left", cursor: "pointer", fontFamily: "inherit" }}
                aria-label={`Play ${track.title}`} onClick={() => selectTrack(index)}>
                {track.artwork ? <img src={track.artwork} alt="" style={{ width: "2.375rem", height: "2.375rem", borderRadius: "0.5625rem", objectFit: "cover", flex: "none" }} /> : null}
                <span style={{ display: "grid", minWidth: 0, flex: 1 }}>
                  <strong style={{ fontSize: "0.875rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{track.title}</strong>
                  {track.artist || track.album ? <small style={{ fontSize: "0.75rem", color: "var(--stackdiorama-player-faint)" }}>{[track.artist, track.album].filter(Boolean).join(" - ")}</small> : null}
                </span>
                {track.duration !== undefined ? <span style={{ fontFamily: "var(--stackdiorama-font-mono)", fontSize: "0.71875rem", marginLeft: "auto", color: "var(--stackdiorama-player-faint)" }}>{typeof track.duration === "number" ? formatTime(track.duration) : track.duration}</span> : null}
              </button>
            );
          })}
        </div>
      ) : null}
      {audioSrc ? (
        <audio ref={audioRef} src={audioSrc} preload="metadata"
          onLoadStart={(event) => { if (isPlaying && event.currentTarget.readyState < 3) setBufferingState(true); onLoadStart?.(currentTrack, trackIndex); }}
          onLoadedMetadata={(event) => {
            const duration = event.currentTarget.duration || 0;
            setAudioDuration(duration);
            applyPendingSeek(event.currentTarget);
            onLoadedMetadata?.(duration, currentTrack, trackIndex);
          }}
          onLoadedData={() => onLoadedData?.(currentTrack, trackIndex)}
          onDurationChange={(event) => {
            const duration = event.currentTarget.duration || 0;
            setAudioDuration(duration);
            applyPendingSeek(event.currentTarget);
            onDurationChange?.(duration, currentTrack, trackIndex);
          }}
          onCanPlay={() => { setBufferingState(false); onCanPlay?.(currentTrack, trackIndex); }}
          onCanPlayThrough={() => { setBufferingState(false); onCanPlayThrough?.(currentTrack, trackIndex); }}
          onWaiting={(event) => { if (isPlaying && event.currentTarget.readyState < 3) setBufferingState(true); onWaiting?.(currentTrack, trackIndex); }}
          onPlaying={() => { setBufferingState(false); onPlaying?.(currentTrack, trackIndex); }}
          onStalled={(event) => { if (isPlaying && event.currentTarget.readyState < 3) setBufferingState(true); onStalled?.(currentTrack, trackIndex); }}
          onProgress={(event) => {
            const ranges: Array<[number, number]> = [];
            const buffered = event.currentTarget.buffered;
            for (let i = 0; i < buffered.length; i += 1) ranges.push([buffered.start(i), buffered.end(i)]);
            onProgress?.(ranges, currentTrack, trackIndex);
          }}
          onError={(event) => {
            setBufferingState(false);
            if (isPlaying) syncNativePlaying(false);
            onError?.(event.currentTarget.error, currentTrack, trackIndex);
          }}
          onSeeking={(event) => { if (isPlaying && event.currentTarget.readyState < 3) setBufferingState(true); onSeeking?.(event.currentTarget.currentTime, currentTrack, trackIndex); }}
          onSeeked={(event) => { if (!isPlaying || event.currentTarget.readyState >= 3) setBufferingState(false); onSeeked?.(event.currentTarget.currentTime, currentTrack, trackIndex); }}
          onRateChange={(event) => onRateChange?.(event.currentTarget.playbackRate, currentTrack, trackIndex)}
          onSuspend={() => onSuspend?.(currentTrack, trackIndex)}
          onAbort={() => onAbort?.(currentTrack, trackIndex)}
          onEmptied={() => onEmptied?.(currentTrack, trackIndex)}
          onTimeUpdate={(event) => {
            const audio = event.currentTarget;
            setAudioTime(audio.currentTime);
            if (audio.duration > 0 && progress === undefined) setInnerProgress((audio.currentTime / audio.duration) * 100);
            onTimeUpdate?.(audio.currentTime, audio.duration || 0);
          }}
          onPlay={() => { setSessionActive(true); syncNativePlaying(true); }}
          onPause={(event) => {
            setBufferingState(false);
            /* Ended is handled by onEnded (advance/repeat/stop); firing
               onPause here would report a pause before the next track. */
            if (!event.currentTarget.ended) syncNativePlaying(false);
          }}
          onEnded={handleEnded} />
      ) : null}
      {panelCollapsed ? null : children}
    </div>
  );
}

export type MiniPlayerBarProps = Omit<PlayerProps, "variant">;

export function MiniPlayer(props: MiniPlayerBarProps) {
  return <Player {...props} variant="mini" />;
}

export type FloatingPlayerProps = Omit<PlayerProps, "variant">;

export function FloatingPlayer(props: FloatingPlayerProps) {
  return <Player {...props} variant="floating" />;
}

export interface FullPlayerProps extends Omit<PlayerProps, "variant"> {
  /**
   * Side content, usually Lyrics. Children are used as the side content
   * when this is omitted; when both are supplied, children render inside
   * the player instead of being dropped.
   */
  lyrics?: ReactNode;
  wrapperClassName?: string;
  wrapperStyle?: CSSProperties;
  wrapperAttributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

export function FullPlayer({ children, lyrics, wrapperClassName = "", wrapperStyle, wrapperAttributes, ...props }: FullPlayerProps) {
  const side = lyrics ?? children;
  return (
    <div {...wrapperAttributes}
      className={`stackdiorama-full-player grid gap-[1rem] items-stretch [grid-template-columns:minmax(0,1fr)] ${side ? "min-[56.2501rem]:[grid-template-columns:minmax(0,1.02fr)_minmax(20rem,.98fr)]" : ""} ${wrapperClassName} ${wrapperAttributes?.className ?? ""}`.trim()}
      style={{ ...wrapperAttributes?.style, ...wrapperStyle }}>
      <Player {...props} variant="full">{lyrics ? children : null}</Player>
      {side ? <div className="relative flex min-h-0 min-w-0 flex-col h-[27.5rem] min-[56.2501rem]:h-auto">{side}</div> : null}
    </div>
  );
}

/** Space name for MiniPlayer. */
export const MiniPlayerBar = MiniPlayer;

export default Player;
