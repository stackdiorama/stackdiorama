import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { ArrowRightIcon } from "./Icons/ArrowRightIcon";
import { CheckIcon } from "./Icons/CheckIcon";
import { ChevronDownIcon } from "./Icons/ChevronDownIcon";
import { CopyIcon } from "./Icons/CopyIcon";
import { EditIcon } from "./Icons/EditIcon";
import { HeartIcon } from "./Icons/HeartIcon";
import { PlusIcon } from "./Icons/PlusIcon";
import { RefreshIcon } from "./Icons/RefreshIcon";
import { SpinnerIcon } from "./Icons/SpinnerIcon";
import { ZapIcon } from "./Icons/ZapIcon";

import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

export type AiChatRole = "user" | "assistant" | "system";

export interface AiChatMessage {
  id: string;
  role: AiChatRole;
  text: string;
  content?: ReactNode;
  timestamp?: string;
  /** Seconds spent thinking before this answer, shown as a thought toggle. */
  thoughtSeconds?: number;
  /** Model name shown next to the thought toggle. */
  modelName?: string;
  /** Set when generation was stopped before the answer finished. */
  stopped?: boolean;
}

export interface AiChatSuggestion {
  label: string;
  prompt?: string;
  description?: string;
}

export interface AiChatModel {
  id: string;
  name: string;
  tag?: string;
  description?: string;
  note?: string;
  /** Minimum thinking time before streaming starts. */
  thinkMs?: number;
  /** Milliseconds between streamed chunks. */
  tokenMs?: number;
  /** Words revealed per streamed chunk. */
  words?: number;
  /** How many thinking steps this model shows. */
  steps?: number;
}

export const aiChatModels: AiChatModel[] = [
  {
    id: "pro",
    name: "Stack-1 Pro",
    tag: "Deepest",
    description: "Deepest reasoning \u00B7 best pitches and royalty math",
    note: "Deepest reasoning",
    thinkMs: 1700,
    tokenMs: 46,
    words: 2,
    steps: 3,
  },
  {
    id: "fast",
    name: "Stack-1 Fast",
    tag: "Balanced",
    description: "Quick answers with solid detail",
    note: "Fast \u00B7 balanced",
    thinkMs: 850,
    tokenMs: 26,
    words: 3,
    steps: 2,
  },
  {
    id: "mini",
    name: "Stack-1 Mini",
    tag: "Instant",
    description: "Shortest replies, near-instant",
    note: "Instant \u00B7 brief",
    thinkMs: 420,
    tokenMs: 16,
    words: 4,
    steps: 1,
  },
];

const defaultSuggestions: AiChatSuggestion[] = [
  { label: "Write a playlist pitch", description: "For \u201CKawaranai Rizumu\u201D" },
  { label: "Check my metadata", description: "ISRC, credits, explicit flags" },
  { label: "Best release timing", description: "Based on your listener data" },
  { label: "Explain my royalties", description: "Where last month's payout came from" },
];

const defaultThinkingSteps = [
  "Reading your release data",
  "Checking platform rules",
  "Drafting the answer",
];

export type AiChatBoxVariant = "panel" | "floating";
export type AiChatBoxSize = "sm" | "md" | "lg";

export interface AiChatBoxProps {
  messages?: AiChatMessage[];
  defaultMessages?: AiChatMessage[];
  onMessagesChange?: (messages: AiChatMessage[]) => void;
  /**
   * Answer handler. Resolve with the assistant text, or resolve with
   * nothing when the parent streams messages in through the messages prop.
   * The signal aborts when the user presses Stop.
   */
  onSend?: (prompt: string, signal: AbortSignal) => string | void | Promise<string | void>;
  /** Alias of onSend, matching the documented Space usage. */
  onAsk?: (prompt: string, signal: AbortSignal) => string | void | Promise<string | void>;
  onStop?: () => void;
  onRegenerate?: (prompt: string) => void;
  onNewChat?: () => void;
  onAttach?: () => void;
  /** Fired after an assistant answer is copied to the clipboard. */
  onCopy?: (message: AiChatMessage) => void;
  /** Fired when an assistant answer is liked or unliked. */
  onLike?: (message: AiChatMessage, liked: boolean) => void;
  /** Fired when the answer handler rejects, before the fallback message. */
  onError?: (error: unknown, prompt: string) => void;
  /** Panel layout. "floating" shows a launcher with a rising panel. */
  variant?: AiChatBoxVariant;
  /** Panel size: sm 320x440, md 384x560 (default), lg 440x640. */
  size?: AiChatBoxSize;
  /** Floating launcher button with a panel that rises from the bottom. */
  floating?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  launcherLabel?: string;
  /** Selected model id. */
  model?: string;
  models?: AiChatModel[];
  onModelChange?: (model: AiChatModel) => void;
  suggestions?: (string | AiChatSuggestion)[];
  onSuggestionClick?: (suggestion: AiChatSuggestion) => void;
  title?: ReactNode;
  subtitle?: ReactNode;
  modelLabel?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  /** Small print under the composer. Pass false to hide it. */
  disclaimer?: ReactNode | false;
  /** Assistant greeting shown before the first question. */
  greeting?: ReactNode;
  emptyState?: ReactNode;
  composerActions?: ReactNode;
  renderMessage?: (message: AiChatMessage) => ReactNode;
  placeholder?: string;
  sendLabel?: string;
  stopLabel?: string;
  copyLabel?: string;
  likeLabel?: string;
  regenerateLabel?: string;
  attachLabel?: string;
  newChatLabel?: string;
  closeLabel?: string;
  userLabel?: string;
  assistantLabel?: string;
  systemLabel?: string;
  /** Steps shown one by one while waiting for the answer. */
  thinkingSteps?: string[];
  thinkingStepMs?: number;
  /** External thinking state, for parents that drive the answer themselves. */
  isThinking?: boolean;
  /** Alias of isThinking, matching the documented Space usage. */
  thinking?: boolean;
  /** Reveal the answer progressively instead of all at once. */
  streaming?: boolean;
  /** Milliseconds between streamed chunks. */
  streamSpeed?: number;
  /** Answer used when no onSend handler is connected. */
  defaultResponse?: string;
  disabled?: boolean;
  maxLength?: number;
  autoScroll?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  color?: string;
  background?: string;
  radius?: number | string;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

type Phase = "idle" | "thinking" | "streaming";

interface ThoughtMeta {
  seconds: number;
  modelName: string;
  steps: string[];
  stopped?: boolean;
}

const orbClass =
  "inline-flex flex-none items-center justify-center text-white [background:var(--stackdiorama-grad)]";
const iconButtonClass =
  "inline-flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[9px] border-0 bg-transparent text-inherit cursor-pointer transition-[transform,color,border-color] duration-150 hover:-translate-y-[1px] hover:[color:var(--stackdiorama-coral-text)]";
const actionButtonClass =
  "inline-flex h-[32px] min-h-[32px] w-[32px] items-center justify-center rounded-[8px] border-0 bg-transparent p-0 [color:var(--stackdiorama-faint)] cursor-pointer hover:[background:var(--stackdiorama-surface-2)] hover:[color:var(--stackdiorama-text)]";

export function AiChatBox({
  messages,
  defaultMessages = [],
  onMessagesChange,
  onSend,
  onAsk,
  onStop,
  onRegenerate,
  onNewChat,
  onAttach,
  onCopy,
  onLike,
  onError,
  variant,
  size = "md",
  floating: floatingProp = false,
  open,
  defaultOpen = false,
  onOpenChange,
  launcherLabel = "Ask AI",
  model,
  models = aiChatModels,
  onModelChange,
  suggestions = defaultSuggestions,
  onSuggestionClick,
  title = "Stackdio AI",
  subtitle,
  modelLabel,
  header,
  footer,
  disclaimer = "AI can make mistakes \u2014 verify platform rules before submitting.",
  greeting = "Ask me about your release \u2014 metadata, platform rules, playlist pitching, or royalty math.",
  emptyState,
  composerActions,
  renderMessage,
  placeholder = "Ask Stackdio AI\u2026",
  sendLabel = "Send to AI",
  stopLabel = "Stop generating",
  copyLabel = "Copy answer",
  likeLabel = "Good answer",
  regenerateLabel = "Regenerate answer",
  attachLabel = "Attach context",
  newChatLabel = "New chat",
  closeLabel = "Close AI chat",
  userLabel = "You",
  assistantLabel = "Assistant",
  systemLabel = "System",
  thinkingSteps,
  thinkingStepMs,
  isThinking = false,
  thinking = false,
  streaming = true,
  streamSpeed,
  defaultResponse = "No response handler is connected yet. Pass onSend to answer prompts.",
  disabled = false,
  maxLength,
  autoScroll = true,
  value,
  defaultValue = "",
  onValueChange,
  color,
  background,
  radius,
  children,
  attributes,
  className = "",
  style,
  gradient,
  gradientFrom,
  gradientTo,
}: AiChatBoxProps) {
  const [items, setItems] = useState<AiChatMessage[]>(messages ?? defaultMessages);
  const [draft, setDraft] = useState(value ?? defaultValue);
  const [phase, setPhase] = useState<Phase>("idle");
  const [streamed, setStreamed] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [thoughts, setThoughts] = useState<Record<string, ThoughtMeta>>({});
  const [openThoughts, setOpenThoughts] = useState<Record<string, boolean>>({});
  const [showSuggestions, setShowSuggestions] = useState(
    () => !(messages ?? defaultMessages).some((item) => item.role === "user"),
  );
  const [modelId, setModelId] = useState(model ?? models[0]?.id);
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(open ?? defaultOpen);
  const [thinkElapsed, setThinkElapsed] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const modelWrapRef = useRef<HTMLDivElement>(null);
  const counter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const timers = useRef<number[]>([]);
  const lastNotified = useRef<AiChatMessage[] | undefined>(undefined);
  const pendingThought = useRef<ThoughtMeta | null>(null);
  const floating = variant ? variant === "floating" : floatingProp;
  const busy = phase !== "idle" || isThinking || thinking;
  const currentModel = models.find((entry) => entry.id === (model ?? modelId)) ?? models[0];
  const steps = (thinkingSteps ?? defaultThinkingSteps).slice(
    0,
    thinkingSteps ? undefined : currentModel?.steps,
  );
  const thinkMs = thinkingStepMs ?? currentModel?.thinkMs ?? 900;

  useEffect(() => {
    if (messages !== undefined) {
      lastNotified.current = messages;
      setItems(messages);
    }
  }, [messages]);

  useEffect(() => {
    if (lastNotified.current === undefined) {
      lastNotified.current = items;
      return;
    }
    if (items !== lastNotified.current) {
      lastNotified.current = items;
      onMessagesChange?.(items);
    }
  }, [items]);

  useEffect(() => {
    if (value !== undefined) setDraft(value);
  }, [value]);

  useEffect(() => {
    if (open !== undefined) setPanelOpen(open);
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (autoScroll && list) list.scrollTop = list.scrollHeight;
  }, [items, streamed, phase, isThinking, thinking, autoScroll, panelOpen]);

  useEffect(() => {
    if (phase !== "thinking") return;
    setThinkElapsed(0);
    const started = Date.now();
    const timer = window.setInterval(() => setThinkElapsed(Date.now() - started), 100);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (!modelMenuOpen) return;
    function onDocumentClick(event: MouseEvent) {
      if (!modelWrapRef.current?.contains(event.target as Node)) setModelMenuOpen(false);
    }
    function onEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setModelMenuOpen(false);
    }
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, [modelMenuOpen]);

  useEffect(() => {
    if (!floating || !panelOpen) return;
    function onEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape" && !modelMenuOpen) setOpen(false);
    }
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  });

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((timer) => window.clearInterval(timer));
      abortRef.current?.abort();
    };
  }, []);

  function setOpen(next: boolean) {
    setPanelOpen(next);
    onOpenChange?.(next);
    if (!next) setModelMenuOpen(false);
    if (next) window.setTimeout(() => textareaRef.current?.focus(), 380);
  }

  function nextId(prefix: string): string {
    counter.current += 1;
    return `${prefix}-${Date.now()}-${counter.current}`;
  }

  function updateDraft(next: string) {
    // Controlled composer: the parent owns the text, so a rejected
    // value must not stick in local state.
    if (value === undefined) setDraft(next);
    onValueChange?.(next);
  }

  function finishAnswer(text: string, stopped = false) {
    timers.current.forEach((timer) => window.clearInterval(timer));
    timers.current = [];
    setStreamed("");
    setPhase("idle");
    abortRef.current = null;
    const thought = pendingThought.current;
    pendingThought.current = null;
    if (text) {
      const id = nextId("assistant");
      if (thought) {
        setThoughts((current) => ({ ...current, [id]: { ...thought, stopped } }));
      }
      setItems((current) => [
        ...current,
        {
          id,
          role: "assistant",
          text,
          thoughtSeconds: thought?.seconds,
          modelName: thought?.modelName,
          stopped,
        },
      ]);
    }
  }

  function streamAnswer(fullText: string) {
    if (!streaming || fullText.length === 0) {
      finishAnswer(fullText);
      return;
    }
    setPhase("streaming");
    const words = fullText.split(/(\s+)/);
    const perTick = (currentModel?.words ?? 2) * 2 - 1;
    let shown = 0;
    const timer = window.setInterval(
      () => {
        shown += perTick;
        setStreamed(words.slice(0, shown).join(""));
        if (shown >= words.length) finishAnswer(fullText);
      },
      Math.max(4, streamSpeed ?? currentModel?.tokenMs ?? 24),
    );
    timers.current.push(timer);
  }

  async function ask(prompt: string, appendUser = true) {
    const text = prompt.trim();
    if (!text || disabled || busy) return;
    if (appendUser) {
      setItems((current) => [...current, { id: nextId("user"), role: "user", text }]);
    }
    setShowSuggestions(false);
    updateDraft("");
    setPhase("thinking");
    const started = Date.now();
    const controller = new AbortController();
    abortRef.current = controller;
    const handler = onSend ?? onAsk;
    try {
      const [answer] = await Promise.all([
        handler ? handler(text, controller.signal) : defaultResponse,
        new Promise((resolve) => window.setTimeout(resolve, thinkMs)),
      ]);
      if (controller.signal.aborted) return;
      pendingThought.current = {
        seconds: Math.max((Date.now() - started) / 1000, thinkMs / 1000),
        modelName: currentModel?.name ?? "",
        steps,
      };
      if (typeof answer === "string") {
        streamAnswer(answer);
      } else {
        pendingThought.current = null;
        setPhase("idle");
        abortRef.current = null;
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      onError?.(error, text);
      pendingThought.current = {
        seconds: Math.max((Date.now() - started) / 1000, thinkMs / 1000),
        modelName: currentModel?.name ?? "",
        steps,
      };
      finishAnswer("Something went wrong while generating a response. Try again.");
    }
  }

  function stop() {
    abortRef.current?.abort();
    onStop?.();
    // External thinking state is owned by the parent: stopping it must
    // not invent a stopped assistant message in the thread.
    if (phase === "idle") return;
    if (!pendingThought.current) {
      pendingThought.current = {
        seconds: thinkElapsed / 1000,
        modelName: currentModel?.name ?? "",
        steps,
      };
    }
    finishAnswer(streamed || "Stopped before answering.", true);
  }

  function regenerate() {
    const lastPrompt = [...items].reverse().find((item) => item.role === "user");
    if (!lastPrompt || busy) return;
    if (onRegenerate) onRegenerate(lastPrompt.text);
    setItems((current) => {
      const index = current.map((item) => item.role).lastIndexOf("assistant");
      return index >= 0 ? current.filter((_, i) => i !== index) : current;
    });
    void ask(lastPrompt.text, false);
  }

  function newChat() {
    if (busy) stop();
    setItems([]);
    setShowSuggestions(true);
    setModelMenuOpen(false);
    onNewChat?.();
  }

  async function copy(message: AiChatMessage) {
    try {
      await navigator.clipboard.writeText(message.text);
      onCopy?.(message);
      setCopiedId(message.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  }

  function selectModel(next: AiChatModel) {
    setModelId(next.id);
    setModelMenuOpen(false);
    onModelChange?.(next);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (busy) {
      stop();
      return;
    }
    void ask(draft);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void ask(draft);
    }
  }

  // Accent surfaces (orb, user bubble, send, launcher) follow the same
  // customization as the panel: color wins, then the gradient switch.
  // Undefined leaves the themed default gradient from the class untouched.
  const accentBackground =
    color ??
    (gradient
      ? safeGradient(`linear-gradient(135deg, ${gradientFrom ?? "#ff5a5f"}, ${gradientTo ?? "#ff8a47"})`)
      : gradient === false
        ? "var(--stackdiorama-coral)"
        : undefined);
  const panelSize = {
    sm: { width: 320, height: 440 },
    md: { width: 384, height: 560 },
    lg: { width: 440, height: 640 },
  }[size];
  // A custom root background or gradient must show through the inner
  // panels instead of being covered by their opaque surface colors.
  const customBackground =
    background !== undefined ||
    gradient === true ||
    style?.background !== undefined ||
    style?.backgroundColor !== undefined ||
    attributes?.style?.background !== undefined ||
    attributes?.style?.backgroundColor !== undefined;
  const innerStyle: CSSProperties | undefined = customBackground
    ? { background: "transparent" }
    : undefined;
  const normalizedSuggestions = suggestions.map((suggestion) =>
    typeof suggestion === "string" ? { label: suggestion, prompt: suggestion } : suggestion,
  );
  const lastAssistantId = [...items].reverse().find((item) => item.role === "assistant")?.id;
  const stepIndex = Math.min(
    steps.length - 1,
    Math.floor((thinkElapsed / Math.max(thinkMs, 1)) * (steps.length + 0.4)),
  );

  function thoughtToggle(meta: ThoughtMeta, id: string) {
    const expanded = Boolean(openThoughts[id]);
    return (
      <>
        <button
          type="button"
          className="inline-flex items-center gap-[6px] whitespace-nowrap border-0 bg-transparent p-0 [padding:2px_0] [color:var(--stackdiorama-faint)] [font:inherit] [font-size:12px] [font-weight:700] cursor-pointer hover:[color:var(--stackdiorama-muted)]"
          aria-expanded={expanded}
          onClick={() => setOpenThoughts((current) => ({ ...current, [id]: !expanded }))}
        >
          <ZapIcon size={13} />
          Thought for {meta.seconds.toFixed(1)}s {"\u00B7"} {meta.modelName}
          <ChevronDownIcon
            size={13}
            style={{ transform: expanded ? "rotate(180deg)" : undefined, transition: "transform .2s" }}
          />
        </button>
        {expanded ? (
          <div className="flex flex-col gap-[7px]">
            <div className="flex items-center gap-[8px] [font-size:13px] [font-weight:800]">
              <SpinnerIcon size={17} className="[color:var(--stackdiorama-coral-text)]" />
              <span>Thought process</span>
              <span className="ml-auto [color:var(--stackdiorama-faint)] [font-size:11.5px] [font-weight:700]">
                {meta.seconds.toFixed(1)}s
              </span>
            </div>
            <ol className="m-0 flex list-none flex-col gap-[4px] p-0">
              {meta.steps.map((step) => (
                <li
                  key={step}
                  className="flex items-center gap-[7px] [color:var(--stackdiorama-faint)] [font-size:12px] [font-weight:600]"
                >
                  <CheckIcon size={13} className="flex-none" />
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </>
    );
  }

  const panel = (
    <section
      {...attributes}
      className={`stackdiorama-ai-chat flex h-full flex-col overflow-hidden [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] ${floating ? "rounded-[18px] [box-shadow:var(--stackdiorama-shadow-lg)]" : "rounded-[14px]"} ${className} ${attributes?.className ?? ""}`.trim()}
      data-variant={floating ? "floating" : "panel"}
      data-size={size}
      style={customStyle(
        {
          ...attributes?.style,
          ...(floating || size === "md" ? {} : { height: panelSize.height }),
        },
        { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
      aria-label={attributes?.["aria-label"] ?? (typeof title === "string" ? title : "AI chat")}
    >
      {header ?? (
        <header className="flex flex-none items-center gap-[11px] [padding:13px_16px] [border-bottom:1px_solid_var(--stackdiorama-border)]">
          <span
            aria-hidden="true"
            className={`${orbClass} h-[40px] w-[40px] rounded-[12px] [box-shadow:0_8px_18px_-6px_rgba(255,90,95,.6)]`} style={{ background: safeBackground(accentBackground) }}
          >
            <ZapIcon size={20} />
          </span>
          <div className="min-w-[0]">
            <b className="block [font-size:14.5px] [font-weight:700] [line-height:1.25]">{title}</b>
            <small className="flex items-center gap-[5px] [color:var(--stackdiorama-muted)] [font-size:12px]">
              <span
                aria-hidden="true"
                className="inline-block h-[8px] w-[8px] flex-none rounded-full [background:var(--stackdiorama-teal-light)]"
              />
              {subtitle ?? `Copilot \u00B7 ${currentModel?.name ?? ""}`}
            </small>
          </div>
          <span className="flex-1" />
          <button type="button" className={iconButtonClass} aria-label={newChatLabel} onClick={newChat}>
            <EditIcon size={20} />
          </button>
          {floating ? (
            <button
              type="button"
              className={iconButtonClass}
              aria-label={closeLabel}
              onClick={() => setOpen(false)}
            >
              <ChevronDownIcon size={20} />
            </button>
          ) : null}
        </header>
      )}
      {models.length > 0 ? (
        <div className="relative z-[3] flex flex-none items-center gap-[8px] [padding:10px_14px] [border-bottom:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]" style={innerStyle}>
          <div className="relative" ref={modelWrapRef}>
            <button
              type="button"
              className={`inline-flex min-h-[34px] items-center gap-[6px] rounded-[8px] [border:1px_solid_var(--stackdiorama-border-2)] [padding:6px_10px] [background:var(--stackdiorama-surface-2)] [color:inherit] [font:inherit] [font-size:12px] [font-weight:800] cursor-pointer ${modelMenuOpen ? "[border-color:var(--stackdiorama-orange)]" : ""}`}
              aria-label="Switch AI model"
              aria-haspopup="listbox"
              aria-expanded={modelMenuOpen}
              onClick={() => setModelMenuOpen((current) => !current)}
            >
              <span>{modelLabel ?? currentModel?.name}</span>
              <ChevronDownIcon
                size={13}
                className="[color:var(--stackdiorama-muted)]"
                style={{
                  transform: modelMenuOpen ? "rotate(180deg)" : undefined,
                  transition: "transform .2s",
                }}
              />
            </button>
            <div
              className={`absolute left-0 top-[calc(100%+8px)] z-[8] w-[min(302px,calc(100vw-64px))] origin-top-left rounded-[14px] [border:1px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [padding:6px] [box-shadow:var(--stackdiorama-shadow-lg)] transition-[opacity,transform,visibility] duration-[180ms] ${modelMenuOpen ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-[6px] scale-[.97] opacity-0 pointer-events-none"}`}
              role="listbox"
              aria-label="AI models"
            >
              {models.map((entry) => {
                const selected = entry.id === currentModel?.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    className="flex min-h-[52px] w-full items-start gap-[10px] rounded-[10px] border-0 bg-transparent [padding:10px_11px] text-left [color:inherit] [font:inherit] cursor-pointer hover:[background:var(--stackdiorama-surface-2)]"
                    onClick={() => selectModel(entry)}
                  >
                    <span aria-hidden="true" className={`${orbClass} h-[32px] w-[32px] rounded-[10px]`} style={{ background: safeBackground(accentBackground) }}>
                      <ZapIcon size={16} />
                    </span>
                    <span className="min-w-[0] flex-1">
                      <b className="flex items-center gap-[7px] [font-size:13.5px]">
                        {entry.name}
                        {entry.tag ? (
                          <span className="rounded-full [background:color-mix(in_srgb,var(--stackdiorama-coral)_12%,transparent)] [padding:2px_7px] [color:var(--stackdiorama-coral-text)] [font-size:9.5px] [font-weight:800] [letter-spacing:.04em] uppercase">
                            {entry.tag}
                          </span>
                        ) : null}
                      </b>
                      {entry.description ? (
                        <small className="mt-[1px] block [color:var(--stackdiorama-muted)] [font-size:11.5px] [line-height:1.45]">
                          {entry.description}
                        </small>
                      ) : null}
                    </span>
                    {selected ? (
                      <span className="ml-auto flex-none self-center [color:var(--stackdiorama-coral-text)]">
                        <CheckIcon size={17} />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
          {currentModel?.note ? (
            <span className="ml-auto text-right [color:var(--stackdiorama-faint)] [font-size:11px] [font-weight:600]">
              {currentModel.note}
            </span>
          ) : null}
        </div>
      ) : null}
      <div
        className="stackdiorama-ai-chat__messages m-0 flex min-h-[0] flex-1 flex-col gap-[10px] overflow-y-auto [padding:16px] [background:var(--stackdiorama-surface)] [scroll-behavior:smooth]"
        ref={listRef}
        style={innerStyle}
        role="log"
        aria-live="polite"
      >
        {items.length === 0 && !busy ? (
          emptyState ? (
            <div className="[color:var(--stackdiorama-muted)] [font-size:13.5px]">{emptyState}</div>
          ) : greeting ? (
            <div className="flex max-w-[92%] items-start gap-[8px] self-start">
              <span aria-hidden="true" className={`${orbClass} h-[28px] w-[28px] rounded-[9px]`} style={{ background: safeBackground(accentBackground) }}>
                <ZapIcon size={15} />
              </span>
              <div>
                <div className="[padding:10px_13px] rounded-[13px] [border:1px_solid_var(--stackdiorama-border)] [border-bottom-left-radius:4px] [background:var(--stackdiorama-bg)] [font-size:13.5px] [line-height:1.55] [word-break:break-word]">
                  {greeting}
                </div>
              </div>
            </div>
          ) : null
        ) : null}
        {items.map((message) =>
          renderMessage ? (
            <div key={message.id}>{renderMessage(message)}</div>
          ) : (
            <article
              key={message.id}
              className={`flex max-w-[92%] items-start gap-[8px] ${message.role === "user" ? "self-end flex-row-reverse" : "self-start"}`}
            >
              {message.role === "assistant" ? (
                <span aria-hidden="true" className={`${orbClass} h-[28px] w-[28px] rounded-[9px]`} style={{ background: safeBackground(accentBackground) }}>
                  <ZapIcon size={15} />
                </span>
              ) : null}
              <span className="sr-only">
                {message.role === "user"
                  ? userLabel
                  : message.role === "assistant"
                    ? assistantLabel
                    : systemLabel}
              </span>
              <div className="min-w-[0] flex-1">
                <div
                  className={`m-0 [padding:10px_13px] rounded-[13px] [font-size:13.5px] [line-height:1.55] [word-break:break-word] ${
                    message.role === "user"
                      ? "text-white [border-bottom-right-radius:4px] [background:var(--stackdiorama-grad)]"
                      : "[border:1px_solid_var(--stackdiorama-border)] [border-bottom-left-radius:4px] [background:var(--stackdiorama-bg)]"
                  }`}
                  style={{
                    background: safeBackground(message.role === "user" ? accentBackground : undefined),
                  }}
                >
                  {message.role === "assistant" && thoughts[message.id]
                    ? thoughtToggle(thoughts[message.id], message.id)
                    : null}
                  {message.content ?? message.text}
                  {message.stopped ? (
                    <div className="mt-[6px] [color:var(--stackdiorama-faint)] [font-size:11.5px] [font-weight:700]">
                      Generation stopped
                    </div>
                  ) : null}
                </div>
                {message.role === "assistant" ? (
                  <span className="mt-[7px] flex gap-[2px]">
                    <button
                      type="button"
                      className={actionButtonClass}
                      onClick={() => void copy(message)}
                      aria-label={copyLabel}
                    >
                      {copiedId === message.id ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                    </button>
                    <button
                      type="button"
                      className={`${actionButtonClass} ${liked[message.id] ? "[color:var(--stackdiorama-coral-text)] [background:color-mix(in_srgb,var(--stackdiorama-coral)_10%,transparent)]" : ""}`}
                      aria-label={likeLabel}
                      aria-pressed={Boolean(liked[message.id])}
                      onClick={() => {
                        const next = !liked[message.id];
                        setLiked((current) => ({ ...current, [message.id]: next }));
                        onLike?.(message, next);
                      }}
                    >
                      <HeartIcon size={15} />
                    </button>
                    {message.id === lastAssistantId && !busy ? (
                      <button
                        type="button"
                        className={actionButtonClass}
                        onClick={regenerate}
                        aria-label={regenerateLabel}
                      >
                        <RefreshIcon size={15} />
                      </button>
                    ) : null}
                  </span>
                ) : null}
              </div>
            </article>
          ),
        )}
        {showSuggestions && normalizedSuggestions.length > 0 && !busy ? (
          <div className="grid grid-cols-2 gap-[8px] [padding:4px_0]">
            {normalizedSuggestions.map((suggestion, suggestionIndex) => (
              <button
                key={`${suggestion.label}-${suggestionIndex}`}
                type="button"
                className="min-h-[52px] [border:1.5px_solid_var(--stackdiorama-border-2)] rounded-[11px] [padding:11px_13px] text-left [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font:inherit] [font-size:13px] [font-weight:600] [line-height:1.45] cursor-pointer hover:[border-color:var(--stackdiorama-orange)] disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={disabled}
                onClick={() => {
                  onSuggestionClick?.(suggestion);
                  void ask(suggestion.prompt ?? suggestion.label);
                }}
              >
                {suggestion.label}
                {suggestion.description ? (
                  <small className="mt-[2px] block [color:var(--stackdiorama-muted)] [font-size:11.5px] [font-weight:500]">
                    {suggestion.description}
                  </small>
                ) : null}
              </button>
            ))}
          </div>
        ) : null}
        {busy && phase !== "streaming" ? (
          <div className="flex max-w-[92%] items-start gap-[8px] self-start" role="status">
            <span aria-hidden="true" className={`${orbClass} h-[28px] w-[28px] rounded-[9px]`} style={{ background: safeBackground(accentBackground) }}>
              <ZapIcon size={15} />
            </span>
            <div className="min-w-[0] flex-1">
              <div className="[padding:10px_13px] rounded-[13px] [border:1px_solid_var(--stackdiorama-border)] [border-bottom-left-radius:4px] [background:var(--stackdiorama-bg)] [font-size:13.5px] [line-height:1.55]">
                <div className="flex flex-col gap-[7px]">
                  <div className="flex items-center gap-[8px] [font-size:13px] [font-weight:800]">
                    <SpinnerIcon
                      size={17}
                      className="[color:var(--stackdiorama-coral-text)] [animation:stackdiorama-spin_1s_linear_infinite]"
                    />
                    <span className="[background:linear-gradient(90deg,var(--stackdiorama-muted)_25%,var(--stackdiorama-text)_50%,var(--stackdiorama-muted)_75%)] [background-size:200%_100%] [background-clip:text] text-transparent [animation:stackdiorama-shimmer_1.3s_linear_infinite]">
                      Thinking{"\u2026"}
                    </span>
                    <span className="ml-auto [color:var(--stackdiorama-faint)] [font-size:11.5px] [font-weight:700]">
                      {(thinkElapsed / 1000).toFixed(1)}s
                    </span>
                  </div>
                  <ol className="m-0 flex list-none flex-col gap-[4px] p-0">
                    {steps.map((step, index) => (
                      <li
                        key={`${step}-${index}`}
                        className={`flex items-center gap-[7px] [font-size:12px] [font-weight:600] transition-[opacity,transform] duration-300 ${
                          index <= stepIndex
                            ? "translate-y-0 opacity-100"
                            : "translate-y-[3px] opacity-0"
                        } ${index < stepIndex ? "[color:var(--stackdiorama-faint)]" : "[color:var(--stackdiorama-muted)]"}`}
                        aria-current={index === stepIndex ? "step" : undefined}
                      >
                        {index < stepIndex ? (
                          <CheckIcon size={13} className="flex-none" />
                        ) : (
                          <SpinnerIcon
                            size={13}
                            className="flex-none [animation:stackdiorama-spin_1s_linear_infinite]"
                          />
                        )}
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        ) : null}
        {phase === "streaming" ? (
          <article
            className="flex max-w-[92%] items-start gap-[8px] self-start"
            aria-live="off"
          >
            <span aria-hidden="true" className={`${orbClass} h-[28px] w-[28px] rounded-[9px]`} style={{ background: safeBackground(accentBackground) }}>
              <ZapIcon size={15} />
            </span>
            <span className="sr-only">{assistantLabel}</span>
            <div className="min-w-[0] flex-1">
              <div className="[padding:10px_13px] rounded-[13px] [border:1px_solid_var(--stackdiorama-border)] [border-bottom-left-radius:4px] [background:var(--stackdiorama-bg)] [font-size:13.5px] [line-height:1.55] [word-break:break-word]">
                {pendingThought.current ? thoughtToggle(pendingThought.current, "streaming") : null}
                <span>{streamed}</span>
                <span
                  className="ml-[2px] inline-block h-[15px] w-[8px] rounded-[2px] align-[-2px] [background:var(--stackdiorama-coral)] [animation:stackdiorama-pulse_.8s_infinite]"
                  aria-hidden="true"
                  style={{ background: safeBackground(accentBackground) }}
                />
              </div>
            </div>
          </article>
        ) : null}
      </div>
      <form
        className="flex flex-none items-end gap-[8px] [padding:12px_14px] [border-top:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]"
        style={innerStyle}
        onSubmit={onSubmit}
      >
        {composerActions ?? (
          <button
            type="button"
            className="inline-flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full border-0 bg-transparent [color:var(--stackdiorama-muted)] cursor-pointer transition-[transform,color] duration-150 hover:-translate-y-[1px] hover:[color:var(--stackdiorama-coral-text)]"
            aria-label={attachLabel}
            onClick={onAttach}
          >
            <PlusIcon size={20} />
          </button>
        )}
        <label className="flex min-w-[0] flex-1">
          <span className="sr-only">{placeholder}</span>
          <textarea
            ref={textareaRef}
            className="m-0 min-h-[44px] max-h-[110px] min-w-[0] flex-1 resize-none [border:1.5px_solid_var(--stackdiorama-border-2)] rounded-[12px] [padding:11px_14px] [font:inherit] [font-size:14px] [line-height:1.45] [background:var(--stackdiorama-bg)] text-inherit outline-none focus:[border-color:var(--stackdiorama-orange)] focus:[box-shadow:0_0_0_3px_rgba(255,138,71,.2)]"
            value={draft}
            rows={1}
            placeholder={placeholder}
            disabled={disabled}
            maxLength={maxLength}
            onChange={(event) => updateDraft(event.target.value)}
            onKeyDown={onKeyDown}
          />
        </label>
        <button
          type={busy ? "button" : "submit"}
          className={`inline-flex h-[44px] w-[44px] flex-none items-center justify-center rounded-full border-0 text-white shadow-none cursor-pointer [font:inherit] transition-transform duration-150 ${
            busy
              ? "[background:var(--stackdiorama-text)]"
              : "[background:var(--stackdiorama-coral)] hover:scale-[1.06] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
          }`}
          disabled={!busy && (disabled || draft.trim().length === 0)}
          aria-label={busy ? stopLabel : sendLabel}
          onClick={busy ? stop : undefined}
          style={{ background: safeBackground(accentBackground) }}
        >
          {busy ? (
            <span aria-hidden="true" className="block h-[15px] w-[15px] rounded-[3.5px] bg-white" />
          ) : (
            <ArrowRightIcon size={20} />
          )}
        </button>
      </form>
      {children}
      {footer ??
        (disclaimer ? (
          <div className="[padding:0_16px_10px] text-center [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-faint)] [font-size:11px]" style={innerStyle}>
            {disclaimer}
          </div>
        ) : null)}
    </section>
  );

  if (!floating) return panel;

  return (
    <div className="stackdiorama-ai-chat-floating fixed right-[18px] bottom-[18px] z-[60] [font-family:var(--stackdiorama-font)]">
      <div
        style={{
          height: `min(${panelSize.height}px, calc(100dvh - 108px))`,
          width: `min(${panelSize.width}px, calc(100vw - 36px))`,
        }}
        className={`absolute right-0 bottom-[72px] origin-bottom-right transition-[transform,opacity,visibility] duration-[380ms] [transition-timing-function:cubic-bezier(.2,.9,.25,1.12)] ${
          panelOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible translate-y-[34px] scale-[.95] opacity-0 pointer-events-none"
        }`}
        aria-hidden={!panelOpen}
        {...(!panelOpen ? { inert: true } : {})}
      >
        {panel}
      </div>
      <button
        type="button"
        className="relative inline-flex h-[58px] items-center gap-[9px] rounded-full border-0 [padding:0_20px_0_14px] text-white [background:var(--stackdiorama-coral)] [font:inherit] [font-size:14.5px] [font-weight:800] [box-shadow:var(--stackdiorama-shadow-lg)] cursor-pointer transition-transform duration-200 hover:-translate-y-[2px] hover:scale-[1.03]"
        style={{ background: safeBackground(accentBackground) }}
        aria-label={panelOpen ? closeLabel : "Open AI chat"}
        aria-expanded={panelOpen}
        onClick={() => setOpen(!panelOpen)}
      >
        {!panelOpen ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full [border:2px_solid_var(--stackdiorama-coral)] [animation:stackdiorama-pulse_2.2s_ease-out_infinite]"
            style={{ borderColor: optionalColor(color) }}
          />
        ) : null}
        {panelOpen ? <ChevronDownIcon size={24} /> : <ZapIcon size={24} />}
        <span>{panelOpen ? "Close" : launcherLabel}</span>
      </button>
    </div>
  );
}

export default AiChatBox;
