import { AudioTrackBar } from "./AudioTrackBar";
import type { AudioTrackBarLegacyStyle, AudioTrackBarProps, AudioTrackBarStyle } from "./AudioTrackBar";
import { useEffect, useRef, useState } from "react";
import { MusicIcon } from "./Icons/MusicIcon";
import { NextIcon } from "./Icons/NextIcon";
import { PreviousIcon } from "./Icons/PreviousIcon";
import { PauseIcon } from "./Icons/PauseIcon";
import { PlayIcon } from "./Icons/PlayIcon";
import { VolumeIcon } from "./Icons/VolumeIcon";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

export interface AudioBarTrack {
  title?: ReactNode;
  artist?: ReactNode;
  album?: ReactNode;
  artwork?: string;
  artworkAlt?: string;
  /** Duration label shown until audio metadata loads. */
  duration?: string;
  /** Audio file URL. An explicit `src` prop wins. */
  src?: string;
}
export type AudioBarButtonVariant = "solid" | "outline" | "ghost" | "gradient";
export type AudioBarButtonSize = "sm" | "md" | "lg";
export interface AudioBarProps extends Omit<Partial<AudioTrackBarProps>, "children" | "attributes" | "className" | "style" | "color" | "background" | "gradient" | "gradientFrom" | "gradientTo" | "radius" | "onSeek" | "onChange" | "size"> {
  /** Space track object; explicit title/artist/artwork/src props win. */
  track?: AudioBarTrack;
  /** Progress track style. `progressVariant` wins when both are set. */
  variant?: AudioTrackBarStyle | AudioTrackBarLegacyStyle;
  progressVariant?: AudioTrackBarStyle | AudioTrackBarLegacyStyle;
  buttonVariant?: AudioBarButtonVariant;
  buttonColorB?: string;
  /** Play button gradient colors; fall back to buttonColor/buttonColorB. */
  buttonGradientFrom?: string;
  buttonGradientTo?: string;
  /** Play button icon/text color. */
  buttonTextColor?: string;
  progressColor?: string;
  progressFill?: "solid" | "gradient";
  volumeColor?: string;
  /** Root text color. Use progressColor for the track fill. */
  color?: string;
  /** Root background, used while the gradient is disabled. */
  background?: string;
  /** Enable the root background gradient. Disabled by default. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Root corner radius. Use buttonRadius for the play button. */
  radius?: number | string;
  /** Initial playing state when `playing` is not controlled. */
  defaultPlaying?: boolean;
  onTogglePlay?: (playing: boolean) => void;
  title?: ReactNode;
  artist?: ReactNode;
  artwork?: string;
  artworkAlt?: string;
  showArtwork?: boolean;
  onPlayPause?: (playing: boolean) => void;
  /** Audio file URL. When set, a built-in audio element plays it and fires the audio events below. */
  src?: string;
  onPlay?: () => void;
  onPause?: () => void;
  onPlaying?: () => void;
  onEnded?: () => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  onBuffering?: (buffering: boolean) => void;
  /** Alias for onBuffering; both fire. */
  onBuffer?: (buffering: boolean) => void;
  onWaiting?: () => void;
  onCanPlay?: () => void;
  onCanPlayThrough?: () => void;
  onLoadedMetadata?: (duration: number) => void;
  onLoadedData?: () => void;
  onDurationChange?: (duration: number) => void;
  /** Buffered ranges as [start, end] seconds pairs. */
  onProgress?: (buffered: Array<[number, number]>) => void;
  onStalled?: () => void;
  onSeeking?: (currentTime: number) => void;
  onSeeked?: (currentTime: number) => void;
  onRateChange?: (playbackRate: number) => void;
  onLoadStart?: () => void;
  onError?: (error: MediaError | null) => void;
  /** Browser Media Session notification and controls. Enabled by default when src plays. */
  mediaSession?: boolean;
  /** Album name for the media session metadata. */
  album?: string;
  /** Next/previous buttons render only when these handlers are supplied. */
  onNext?: () => void;
  onPrevious?: () => void;
  nextIcon?: ReactNode;
  previousIcon?: ReactNode;
  playIcon?: ReactNode;
  pauseIcon?: ReactNode;
  volumeIcon?: ReactNode;
  /** Placeholder icon shown when no artwork is set. */
  artworkIcon?: ReactNode;
  /** Seek from the progress track; value uses the max scale (default 0 to 100). */
  onSeek?: (value: number) => void;
  onChange?: (value: number) => void;
  onSeekStart?: (value: number) => void;
  onSeekPreview?: (value: number) => void;
  onSeekEnd?: (value: number) => void;
  volume?: number;
  defaultVolume?: number;
  onVolumeChange?: (volume: number) => void;
  /** Alias for onVolumeChange; both fire. */
  onVolume?: (volume: number) => void;
  showVolume?: boolean;
  currentTime?: string;
  duration?: string;
  formatLabel?: ReactNode;
  buttonColor?: string;
  buttonRadius?: number | string;
  buttonSize?: number | AudioBarButtonSize;
  /** Alias for buttonSize; buttonSize wins when both are set. */
  size?: number | AudioBarButtonSize;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
}

export function AudioBar({
  track, progressVariant, buttonVariant = "solid", buttonColorB,
  buttonGradientFrom, buttonGradientTo, buttonTextColor,
  progressColor, progressFill = "solid", volumeColor, onTogglePlay, defaultPlaying = false,
  title: titleProp, artist: artistProp, artwork: artworkProp, artworkAlt: artworkAltProp, showArtwork = true,
  onPlayPause, src: srcProp, onPlay, onPause, onPlaying, onEnded, onTimeUpdate, onBuffering, onBuffer,
  onWaiting, onCanPlay, onCanPlayThrough, onLoadedMetadata, onLoadedData, onDurationChange,
  onProgress, onStalled, onSeeking, onSeeked, onRateChange, onLoadStart, onError,
  mediaSession = true, album,
  onNext, onPrevious, nextIcon, previousIcon,
  playIcon, pauseIcon, volumeIcon, artworkIcon,
  volume, defaultVolume = 70, onVolumeChange, onVolume, showVolume = true,
  currentTime, duration, formatLabel,
  buttonColor, buttonRadius, buttonSize, size: sizeProp,
  height = 28, value: valueProp, playing: playingProp, background, color, radius,
  gradient, gradientFrom, gradientTo, children, attributes, className = "", style,
  ...trackProps
}: AudioBarProps) {
  const title = titleProp ?? track?.title;
  const artist = artistProp ?? (track?.album ? <>{track.artist} {"\u00b7"} {track.album}</> : track?.artist);
  const artwork = artworkProp ?? track?.artwork;
  const artworkAlt = artworkAltProp ?? track?.artworkAlt ?? "";
  const src = srcProp ?? track?.src;
  const resolvedButtonSize = buttonSize ?? sizeProp ?? "md";
  const size = typeof resolvedButtonSize === "number" ? resolvedButtonSize : { sm: 40, md: 48, lg: 56 }[resolvedButtonSize];
  const btnRadius = buttonRadius === "pill" ? 999 : buttonRadius ?? 999;
  const btnColor = buttonColor ?? "var(--stackdiorama-coral-strong)";
  const [innerPlaying, setInnerPlaying] = useState(defaultPlaying);
  // Live position from the built-in audio element, used when `value`,
  // `currentTime`, or `duration` are not controlled by the caller, so the
  // progress track and time labels move during playback on their own.
  const [liveTime, setLiveTime] = useState(0);
  const [liveDuration, setLiveDuration] = useState(0);
  const [innerVolume, setInnerVolume] = useState(defaultVolume);
  const [volumePreview, setVolumePreview] = useState<number | null>(null);
  const rawLevel = volumePreview ?? volume ?? innerVolume;
  const level = Number.isFinite(rawLevel) ? Math.max(0, Math.min(100, rawLevel)) : 70;
  const [seekPreview, setSeekPreview] = useState<number | null>(null);
  const [buffering, setBuffering] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);
  const bufferingRef = useRef(false);
  const notifiedPlayingRef = useRef(playingProp ?? defaultPlaying);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playing = playingProp ?? innerPlaying;
  const { className: attributesClassName, style: attributesStyle, ...restAttributes } = attributes ?? {};
  function setBufferingState(next: boolean) {
    if (bufferingRef.current === next) return;
    bufferingRef.current = next;
    setBuffering(next);
    onBuffering?.(next);
    onBuffer?.(next);
  }
  // Fires onPlay/onPause once per state change, whether the change came
  // from the button or from the audio element itself.
  function notifyPlaying(next: boolean) {
    if (notifiedPlayingRef.current === next) return;
    notifiedPlayingRef.current = next;
    if (next) onPlay?.();
    else onPause?.();
  }
  function togglePlay() {
    const next = !playing;
    if (playingProp === undefined) setInnerPlaying(next);
    onTogglePlay?.(next);
    onPlayPause?.(next);
    // onPlay/onPause fire from the playing effect below, so a controlled
    // parent that rejects the toggle never sees a false play/pause event.
  }
  useEffect(() => { notifyPlaying(playing); }, [playing]);
  useEffect(() => {
    const audio = audioRef.current;
    if (!src) { setBufferingState(false); return; }
    if (!audio) return;
    if (playing) {
      if (audio.readyState < 3) setBufferingState(true);
      void audio.play().catch((error: unknown) => {
        // A pause interrupting a pending play is not a playback error.
        if (error instanceof DOMException && error.name === "AbortError") return;
        setBufferingState(false);
        if (playingProp === undefined) setInnerPlaying(false);
        // Autoplay rejection is not a media error; only real load/decode
        // failures surface through onError.
        if (!(error instanceof DOMException && error.name === "NotAllowedError")) onError?.(audio.error);
      });
    } else audio.pause();
  }, [src, playing]);
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = level / 100;
    }
  }, [src, level]);
  /* Publish to the OS only after playback first starts, so rendering a
     paused bar never hijacks another app's media session. */
  const asText = (value: unknown): string => typeof value === "string" ? value : "";
  const mediaTitle = asText(title);
  const mediaArtist = asText(artist) || asText(track?.artist);
  const mediaAlbum = album ?? asText(track?.album);
  const mediaActionsRef = useRef({ togglePlay, onNext, onPrevious, playing });
  mediaActionsRef.current = { togglePlay, onNext, onPrevious, playing };
  const mediaOwnedRef = useRef<MediaMetadata | null>(null);
  const mediaActive = mediaSession && sessionActive && Boolean(src);
  useEffect(() => {
    if (!mediaActive || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    if (typeof MediaMetadata !== "undefined") {
      const metadata = new MediaMetadata({
        title: mediaTitle, artist: mediaArtist, album: mediaAlbum,
        artwork: artwork ? [{ src: artwork }] : [],
      });
      mediaOwnedRef.current = metadata;
      session.metadata = metadata;
    }
    const seekBy = (offset: number) => {
      const audio = audioRef.current;
      if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
      audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + offset));
      setLiveTime(audio.currentTime);
    };
    const handlers: Array<[MediaSessionAction, MediaSessionActionHandler | null]> = [
      ["play", () => { if (!mediaActionsRef.current.playing) mediaActionsRef.current.togglePlay(); }],
      ["pause", () => { if (mediaActionsRef.current.playing) mediaActionsRef.current.togglePlay(); }],
      ["stop", () => {
        if (mediaActionsRef.current.playing) mediaActionsRef.current.togglePlay();
        if (audioRef.current) audioRef.current.currentTime = 0;
        setLiveTime(0);
      }],
      ["nexttrack", onNext ? () => mediaActionsRef.current.onNext?.() : null],
      ["previoustrack", onPrevious ? () => mediaActionsRef.current.onPrevious?.() : null],
      ["seekbackward", (details) => seekBy(-(details.seekOffset ?? 10))],
      ["seekforward", (details) => seekBy(details.seekOffset ?? 10)],
      ["seekto", (details) => {
        const audio = audioRef.current;
        if (details.seekTime === undefined || !audio) return;
        const target = Number.isFinite(audio.duration) && audio.duration > 0
          ? Math.max(0, Math.min(audio.duration, details.seekTime)) : details.seekTime;
        if (details.fastSeek && typeof audio.fastSeek === "function") audio.fastSeek(target);
        else audio.currentTime = target;
        setLiveTime(target);
      }],
    ];
    handlers.forEach(([action, handler]) => {
      try { session.setActionHandler(action, handler); } catch { /* Unsupported action. */ }
    });
    return () => {
      if (mediaOwnedRef.current && session.metadata !== mediaOwnedRef.current) return;
      mediaOwnedRef.current = null;
      handlers.forEach(([action]) => {
        try { session.setActionHandler(action, null); } catch { /* Unsupported action. */ }
      });
      session.metadata = null;
      session.playbackState = "none";
    };
  }, [mediaActive, mediaTitle, mediaArtist, mediaAlbum, artwork, Boolean(onNext), Boolean(onPrevious)]);
  useEffect(() => {
    if (!mediaActive || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    if (mediaOwnedRef.current && session.metadata !== mediaOwnedRef.current) return;
    session.playbackState = playing ? "playing" : "paused";
    if (liveDuration > 0 && typeof session.setPositionState === "function") {
      try {
        session.setPositionState({
          duration: liveDuration,
          playbackRate: audioRef.current?.playbackRate ?? 1,
          position: Math.max(0, Math.min(liveTime, liveDuration)),
        });
      } catch { /* Position state is optional. */ }
    }
  }, [mediaActive, playing, liveTime, liveDuration]);
  const seekMax = trackProps.max !== undefined && trackProps.max > 0 ? trackProps.max : 100;
  const value = seekPreview ?? valueProp ?? (liveDuration > 0 ? (liveTime / liveDuration) * seekMax : 0);
  const formatTime = (seconds: number) => {
    const total = Math.max(0, Math.floor(seconds));
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  };
  const currentLabel = currentTime ?? (seekPreview !== null && liveDuration > 0 ? formatTime((seekPreview / seekMax) * liveDuration) : src ? formatTime(liveTime) : undefined);
  const durationLabel = duration ?? track?.duration ?? (liveDuration > 0 ? formatTime(liveDuration) : src ? "--:--" : undefined);
  const buttonStyle: CSSProperties = buttonVariant === "gradient"
    ? { background: safeGradient(`linear-gradient(120deg, ${buttonGradientFrom ?? btnColor}, ${buttonGradientTo ?? buttonColorB ?? "var(--stackdiorama-gold)"})`), color: optionalColor(buttonTextColor ?? "#282D35"), borderColor: "transparent" }
    : buttonVariant === "outline"
      ? { background: "transparent", color: optionalColor(buttonTextColor ?? btnColor), borderColor: optionalColor(btnColor) }
      : buttonVariant === "ghost"
        ? { background: "transparent", color: optionalColor(buttonTextColor ?? btnColor), borderColor: "transparent" }
        : { background: safeBackground(btnColor), color: optionalColor(buttonTextColor ?? "#fff"), borderColor: "transparent" };
  return (
    <div
      {...restAttributes}
      className={`stackdiorama-audio-bar flex flex-wrap items-center gap-[0.875rem] [border:1px_solid_var(--stackdiorama-border)] rounded-[0.875rem] [padding:0.875rem_1rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${attributesClassName ?? ""} ${className}`.trim()}
      style={customStyle(attributesStyle, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}
    >
      {showArtwork ? (
        artwork ? (
          <img src={artwork} alt={artworkAlt} loading="lazy" decoding="async"
            className="stackdiorama-audio-bar__artwork h-[3.625rem] w-[3.625rem] flex-none rounded-[0.625rem] object-cover" />
        ) : (
          <span aria-hidden="true"
            className="stackdiorama-audio-bar__artwork inline-flex h-[3.625rem] w-[3.625rem] flex-none items-center justify-center rounded-[0.625rem] [background:color-mix(in_srgb,var(--stackdiorama-coral)_12%,transparent)] [color:var(--stackdiorama-coral-text)] [font-size:1.5rem]">
            {artworkIcon ?? <MusicIcon />}
          </span>
        )
      ) : null}
      {title || artist ? (
        <div className="min-w-[9.375rem] flex-1">
          {title ? <b className="block [font-size:0.9375rem]">{title}</b> : null}
          {artist ? <small className="[color:var(--stackdiorama-muted)] [font-size:0.78125rem]">{artist}</small> : null}
        </div>
      ) : null}
      {onPrevious ? (
        <button type="button" onClick={onPrevious} aria-label="Previous track"
          className="inline-flex flex-none items-center justify-center border-0 bg-transparent cursor-pointer [font-size:1.25rem] [color:var(--stackdiorama-muted)]"
          style={{ width: size, height: size }}>{previousIcon ?? <PreviousIcon />}</button>
      ) : null}
      <button type="button" onClick={togglePlay} aria-label={buffering ? "Loading" : playing ? "Pause" : "Play"} aria-busy={buffering || undefined} data-buffering={buffering || undefined}
        className="inline-flex flex-none items-center justify-center border-2 shadow-none cursor-pointer [font-size:1.25rem]"
        style={{ width: size, height: size, borderRadius: btnRadius, ...buttonStyle }}>
        {buffering ? <span className="stackdiorama-spinner w-[1rem] h-[1rem] [border:2px_solid_currentColor] [border-top-color:transparent] rounded-full [animation:stackdiorama-spin_.7s_linear_infinite]" aria-hidden="true" /> : playing ? pauseIcon ?? <PauseIcon /> : playIcon ?? <PlayIcon />}
      </button>
      {onNext ? (
        <button type="button" onClick={onNext} aria-label="Next track"
          className="inline-flex flex-none items-center justify-center border-0 bg-transparent cursor-pointer [font-size:1.25rem] [color:var(--stackdiorama-muted)]"
          style={{ width: size, height: size }}>{nextIcon ?? <NextIcon />}</button>
      ) : null}
      <div className="min-w-[13.75rem] flex-[2_1_16.25rem]">
        <AudioTrackBar
          {...trackProps}
          value={value} height={height} playing={playing}
          variant={progressVariant ?? trackProps.variant}
          colorA={trackProps.colorA ?? progressColor}
          colorB={trackProps.colorB ?? (progressFill === "gradient" ? buttonColorB : progressColor)}
          onSeek={(next) => {
            // AudioTrackBar also fires onChange itself, so only onSeek
            // is forwarded here to avoid a duplicate onChange call.
            const audio = audioRef.current;
            const ratio = Math.max(0, Math.min(seekMax, next)) / seekMax;
            if (liveDuration > 0) setLiveTime(ratio * liveDuration);
            if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
              audio.currentTime = ratio * audio.duration;
            }
            setSeekPreview(null);
            trackProps.onSeek?.(next);
          }}
          onSeekPreview={(next) => { setSeekPreview(next); trackProps.onSeekPreview?.(next); }}
          onSeekEnd={(next) => { setSeekPreview(null); trackProps.onSeekEnd?.(next); }} />
        {currentLabel || durationLabel || formatLabel ? (
          <div className="mt-[0.3125rem] flex items-center justify-between [color:var(--stackdiorama-muted)] [font-size:0.75rem] [font-variant-numeric:tabular-nums]">
            <span>{currentLabel}</span>
            {formatLabel ? <span>{formatLabel}</span> : null}
            <span>{durationLabel}</span>
          </div>
        ) : null}
      </div>
      {showVolume ? (
        <div className="flex w-[9.375rem] items-center gap-[0.5rem] [color:var(--stackdiorama-muted)] max-[45rem]:w-[8.125rem]">
          <span aria-hidden="true" className="inline-flex flex-none [font-size:1rem]">
            {volumeIcon ?? <VolumeIcon />}
          </span>
          <input type="range" min={0} max={100} aria-label="Audio bar volume"
            className="stackdiorama-slider stackdiorama-player__volume-slider min-w-[0] flex-1 [touch-action:none] cursor-pointer" style={{ accentColor: optionalColor(volumeColor ?? progressColor ?? "var(--stackdiorama-coral)"), ["--fill" as string]: `calc(0.75rem + (100% - 1.5rem) * ${level / 100})`, ["--stackdiorama-slider-from" as string]: safeBackground(volumeColor ?? progressColor ?? "var(--stackdiorama-coral)"), ["--stackdiorama-slider-to" as string]: safeBackground(volumeColor ?? progressColor ?? "var(--stackdiorama-coral)") }}
            value={level}
            onChange={(event) => {
              const next = Number(event.target.value);
              setVolumePreview(next);
              setInnerVolume(next);
              if (audioRef.current) audioRef.current.volume = Math.max(0, Math.min(100, next)) / 100;
              onVolumeChange?.(next);
              onVolume?.(next);
            }}
            onPointerUp={() => setVolumePreview(null)}
            onPointerCancel={() => setVolumePreview(null)}
            onKeyUp={() => setVolumePreview(null)}
            onBlur={() => setVolumePreview(null)} />
        </div>
      ) : null}
      {src ? (
        <audio ref={audioRef} src={src} preload="metadata"
          onPlay={() => { setSessionActive(true); if (playingProp === undefined) setInnerPlaying(true); notifyPlaying(true); }}
          onPause={(event) => {
            setBufferingState(false);
            if (playingProp === undefined) setInnerPlaying(false);
            // Ending playback also pauses the element; onEnded covers it.
            if (event.currentTarget.ended) notifiedPlayingRef.current = false;
            else notifyPlaying(false);
          }}
          onWaiting={(event) => { if (playing && event.currentTarget.readyState < 3) setBufferingState(true); onWaiting?.(); }}
          onStalled={(event) => { if (playing && event.currentTarget.readyState < 3) setBufferingState(true); onStalled?.(); }}
          onCanPlay={() => { setBufferingState(false); onCanPlay?.(); }}
          onPlaying={() => { setBufferingState(false); onPlaying?.(); }}
          onLoadStart={(event) => { setLiveTime(0); setLiveDuration(0); if (playing && event.currentTarget.readyState < 3) setBufferingState(true); onLoadStart?.(); }}
          onLoadedMetadata={(event) => { setLiveDuration(event.currentTarget.duration || 0); onLoadedMetadata?.(event.currentTarget.duration || 0); }}
          onLoadedData={() => onLoadedData?.()}
          onDurationChange={(event) => { setLiveDuration(event.currentTarget.duration || 0); onDurationChange?.(event.currentTarget.duration || 0); }}
          onCanPlayThrough={() => { setBufferingState(false); onCanPlayThrough?.(); }}
          onProgress={(event) => {
            const ranges: Array<[number, number]> = [];
            const buffered = event.currentTarget.buffered;
            for (let i = 0; i < buffered.length; i += 1) ranges.push([buffered.start(i), buffered.end(i)]);
            onProgress?.(ranges);
          }}
          onSeeking={(event) => { if (playing && event.currentTarget.readyState < 3) setBufferingState(true); onSeeking?.(event.currentTarget.currentTime); }}
          onSeeked={(event) => { if (!playing || event.currentTarget.readyState >= 3) setBufferingState(false); setLiveTime(event.currentTarget.currentTime); onSeeked?.(event.currentTarget.currentTime); }}
          onRateChange={(event) => onRateChange?.(event.currentTarget.playbackRate)}
          onTimeUpdate={(event) => { setLiveTime(event.currentTarget.currentTime); if (event.currentTarget.duration) setLiveDuration(event.currentTarget.duration); onTimeUpdate?.(event.currentTarget.currentTime, event.currentTarget.duration || 0); }}
          onEnded={() => {
            setBufferingState(false);
            notifiedPlayingRef.current = false;
            if (playingProp === undefined) setInnerPlaying(false);
            onEnded?.();
          }}
          onError={(event) => { setBufferingState(false); onError?.(event.currentTarget.error); }} />
      ) : null}
      {children}
    </div>
  );
}

export default AudioBar;
