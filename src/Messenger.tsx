import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, FormEvent, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { Avatar } from "./Avatar";
import type { ChatMessage, ChatPresence } from "./ChatBox";
import { ArrowLeftIcon } from "./Icons/ArrowLeftIcon";
import { ArrowRightIcon } from "./Icons/ArrowRightIcon";
import { CheckIcon } from "./Icons/CheckIcon";
import { EditIcon } from "./Icons/EditIcon";
import { HeadphonesIcon } from "./Icons/HeadphonesIcon";
import { HeartIcon } from "./Icons/HeartIcon";
import { ImageIcon } from "./Icons/ImageIcon";
import { InfoIcon } from "./Icons/InfoIcon";
import { MusicIcon } from "./Icons/MusicIcon";
import { SearchIcon } from "./Icons/SearchIcon";
import { VideoIcon } from "./Icons/VideoIcon";
import { customStyle, safeBackground, safeGradient } from "./customize";

export interface MessengerConversation {
  id: string;
  name: string;
  avatar?: string;
  avatarFallback?: string;
  avatarBackground?: string;
  preview?: string;
  timestamp?: string;
  unread?: number;
  online?: boolean;
  presence?: ChatPresence;
  status?: string;
  messages: ChatMessage[];
}

/** default = bordered panel with shadow; flat = borderless, for embedding. */
export type MessengerVariant = "default" | "flat";
export type MessengerSize = "sm" | "md" | "lg";

export interface MessengerProps {
  conversations?: MessengerConversation[];
  defaultConversations?: MessengerConversation[];
  onConversationsChange?: (conversations: MessengerConversation[]) => void;
  activeId?: string;
  defaultActiveId?: string;
  onActiveChange?: (id: string) => void;
  onSend?: (conversationId: string, text: string) => void | Promise<void>;
  onSearchChange?: (query: string) => void;
  onNewMessage?: () => void;
  onVoiceCall?: (conversationId?: string) => void;
  onVideoCall?: (conversationId?: string) => void;
  onInfo?: (conversationId?: string) => void;
  onAttach?: (conversationId?: string) => void;
  onShareTrack?: (conversationId?: string) => void;
  onLike?: (conversationId?: string) => void;
  /** Back action in the thread header; the button renders only when set. */
  onBack?: (conversationId?: string) => void;
  /** Click on the root; attributes.onClick also fires when both are set. */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** Controlled composer text. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Alias of onValueChange; both fire when both are set. */
  onChange?: (value: string) => void;
  title?: ReactNode;
  header?: ReactNode;
  threadHeader?: ReactNode;
  footer?: ReactNode;
  emptyState?: ReactNode;
  noResultsState?: ReactNode;
  composerActions?: ReactNode;
  renderConversation?: (conversation: MessengerConversation, active: boolean) => ReactNode;
  renderMessage?: (message: ChatMessage) => ReactNode;
  searchable?: boolean;
  searchPlaceholder?: string;
  placeholder?: string;
  sendLabel?: string;
  backLabel?: string;
  daySeparator?: ReactNode;
  currentUser?: string;
  currentUserAvatar?: string;
  isTyping?: boolean;
  typingLabel?: string;
  disabled?: boolean;
  maxLength?: number;
  variant?: MessengerVariant;
  size?: MessengerSize;
  /** Accent color for own bubbles, the send button, and unread badges. */
  color?: string;
  background?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

const presenceColor: Record<ChatPresence, string> = {
  online: "var(--stackdiorama-teal-light)",
  away: "var(--stackdiorama-gold)",
  offline: "var(--stackdiorama-faint)",
};

function presenceOf(conversation: MessengerConversation): ChatPresence {
  return conversation.presence ?? (conversation.online === false ? "offline" : "online");
}

function previewOf(conversation: MessengerConversation): string {
  if (conversation.preview) return conversation.preview;
  const last = conversation.messages[conversation.messages.length - 1];
  if (!last) return "No messages yet";
  const body = last.text ?? "Attachment";
  return last.own ? `You: ${body}` : body;
}

export function Messenger({
  conversations,
  defaultConversations = [],
  onConversationsChange,
  activeId,
  defaultActiveId,
  onActiveChange,
  onSend,
  onSearchChange,
  onNewMessage,
  onVoiceCall,
  onVideoCall,
  onInfo,
  onAttach,
  onShareTrack,
  onLike,
  onBack,
  onClick,
  value,
  defaultValue = "",
  onValueChange,
  onChange,
  title = "Messages",
  header,
  threadHeader,
  footer,
  emptyState,
  noResultsState,
  composerActions,
  renderConversation,
  renderMessage,
  searchable = true,
  searchPlaceholder = "Search conversations",
  placeholder,
  sendLabel = "Send message",
  backLabel = "Back",
  daySeparator = "Today",
  currentUser = "You",
  currentUserAvatar,
  isTyping = false,
  typingLabel = "Typing",
  disabled = false,
  maxLength,
  variant = "default",
  size = "md",
  color,
  background,
  radius,
  className = "",
  style,
  children,
  attributes,
  gradient,
  gradientFrom,
  gradientTo,
}: MessengerProps) {
  const [items, setItems] = useState<MessengerConversation[]>(
    conversations ?? defaultConversations,
  );
  const [innerActiveId, setInnerActiveId] = useState<string | undefined>(
    activeId ?? defaultActiveId ?? (conversations ?? defaultConversations)[0]?.id,
  );
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [innerDraft, setInnerDraft] = useState(defaultValue);
  const draft = value ?? innerDraft;
  function updateDraft(next: string) {
    if (value === undefined) setInnerDraft(next);
    onValueChange?.(next);
    onChange?.(next);
  }
  const [sending, setSending] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const counter = useRef(0);
  const searchGen = useRef(0);
  const lastNotified = useRef<MessengerConversation[] | undefined>(undefined);
  const currentActiveId = activeId ?? innerActiveId;
  const active = items.find((item) => item.id === currentActiveId) ?? items[0];

  useEffect(() => {
    if (conversations !== undefined) {
      lastNotified.current = conversations;
      setItems(conversations);
    }
  }, [conversations]);

  useEffect(() => {
    if (lastNotified.current === undefined) {
      lastNotified.current = items;
      return;
    }
    if (items !== lastNotified.current) {
      lastNotified.current = items;
      onConversationsChange?.(items);
    }
  }, [items, onConversationsChange]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [active?.id, active?.messages.length, isTyping]);

  /* Space search: 120ms debounce with a generation token, IME-safe. */
  useEffect(() => {
    const gen = ++searchGen.current;
    const timer = setTimeout(() => {
      if (searchGen.current === gen) setFilter(query);
    }, 120);
    return () => clearTimeout(timer);
  }, [query]);

  const visible = useMemo(() => {
    const needle = filter.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      item.name.toLowerCase().includes(needle)
      || previewOf(item).toLowerCase().includes(needle)
      || item.messages.some((message) =>
        (message.text ?? "").toLowerCase().includes(needle)));
  }, [items, filter]);

  function select(id: string) {
    const changed = id !== currentActiveId;
    if (activeId === undefined) setInnerActiveId(id);
    if (changed) onActiveChange?.(id);
    setItems((current) =>
      current.map((item) => (item.id === id && item.unread ? { ...item, unread: 0 } : item)),
    );
  }

  async function sendText(raw: string) {
    const text = raw.trim();
    if (!text || !active || disabled || sending) return;
    const conversationId = active.id;
    counter.current += 1;
    const id = `message-${Date.now()}-${counter.current}`;
    setItems((current) =>
      current.map((item) =>
        item.id === conversationId
          ? {
              ...item,
              preview: undefined,
              timestamp: "Now",
              messages: [
                ...item.messages,
                {
                  id,
                  text,
                  author: currentUser,
                  avatar: currentUserAvatar,
                  own: true,
                  status: onSend ? ("sending" as const) : ("read" as const),
                },
              ],
            }
          : item,
      ),
    );
    if (!onSend) return;
    setSending(true);
    try {
      await onSend(conversationId, text);
      setItems((current) =>
        current.map((item) =>
          item.id === conversationId
            ? {
                ...item,
                messages: item.messages.map((message) =>
                  message.id === id ? { ...message, status: "sent" as const } : message,
                ),
              }
            : item,
        ),
      );
    } catch {
      setItems((current) =>
        current.map((item) =>
          item.id === conversationId
            ? {
                ...item,
                messages: item.messages.map((message) =>
                  message.id === id ? { ...message, status: "error" as const } : message,
                ),
              }
            : item,
        ),
      );
    } finally {
      setSending(false);
    }
  }

  function submitDraft() {
    if (!draft.trim() || !active || disabled || sending) return;
    const text = draft;
    updateDraft("");
    void sendText(text);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    submitDraft();
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submitDraft();
    }
  }

  const iconBtn =
    "inline-flex h-[2.375rem] w-[2.375rem] flex-none cursor-pointer items-center justify-center rounded-[0.75rem] border-0 bg-transparent text-inherit transition hover:-translate-y-px hover:[color:var(--stackdiorama-coral-text)]";
  const composerBtn =
    "inline-flex h-[2.625rem] w-[2.625rem] flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent [color:var(--stackdiorama-muted)] transition hover:-translate-y-px hover:[color:var(--stackdiorama-coral-text)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0";
  const threadPlaceholder = placeholder ?? (active ? `Message ${active.name}\u2026` : "Message\u2026");
  const sizeVars = {
    sm: { sidebar: "15rem", minHeight: "27.5rem" },
    md: { sidebar: "18.25rem", minHeight: "35rem" },
    lg: { sidebar: "21.25rem", minHeight: "42.5rem" },
  }[size];
  const customBackground = background !== undefined || gradient === true;
  const ownBubbleBackground = color
    ?? (gradient === false
      ? "var(--stackdiorama-coral)"
      : gradient
        ? safeGradient(`linear-gradient(135deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}, ${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`)
        : undefined);
  const handleClick = attributes?.onClick || onClick
    ? (event: MouseEvent<HTMLElement>) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }
    : undefined;

  return (
    <section
      {...attributes}
      aria-label={attributes?.["aria-label"] ?? (typeof title === "string" ? title : "Messenger")}
      onClick={handleClick}
      className={`grid min-h-[var(--stackdiorama-messenger-min-height)] grid-cols-[var(--stackdiorama-messenger-sidebar)_minmax(0,1fr)] overflow-hidden [border-radius:0.875rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] max-[57.5rem]:min-h-0 max-[57.5rem]:grid-cols-[minmax(0,1fr)] ${variant === "flat" ? "[border:none] shadow-none" : "[border:1px_solid_var(--stackdiorama-border)] [box-shadow:var(--stackdiorama-shadow)]"} ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle(
        {
          "--stackdiorama-messenger-sidebar": sizeVars.sidebar,
          "--stackdiorama-messenger-min-height": sizeVars.minHeight,
          ...attributes?.style,
        } as CSSProperties,
        { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      <aside className={`flex min-h-0 min-w-0 flex-col [border-right:1px_solid_var(--stackdiorama-border)] max-[57.5rem]:[border-right:none] max-[57.5rem]:[border-bottom:1px_solid_var(--stackdiorama-border)] ${customBackground ? "bg-transparent" : "[background:var(--stackdiorama-surface)]"}`}>
        {header ?? (
          <div className="[border-bottom:1px_solid_var(--stackdiorama-border)] px-[0.875rem] pb-[0.625rem] pt-[0.875rem]">
            <div className="mb-[0.6875rem] flex items-center justify-between">
              <b className="text-[1rem] tracking-[-0.01em]">{title}</b>
              <button type="button" className={iconBtn} aria-label="New message" onClick={onNewMessage}>
                <EditIcon size={20} />
              </button>
            </div>
            {searchable ? (
              <label className="flex h-[2.5rem] items-center gap-[0.5rem] rounded-[0.625rem] [background:var(--stackdiorama-surface-2)] px-[0.75rem] [color:var(--stackdiorama-faint)]">
                <SearchIcon size={16} />
                <span className="sr-only">{searchPlaceholder}</span>
                <input
                  type="search"
                  value={query}
                  placeholder={searchPlaceholder}
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="search"
                  aria-label={searchPlaceholder}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    onSearchChange?.(event.target.value);
                  }}
                  className="min-w-0 flex-1 border-0 bg-transparent text-[0.84375rem] text-[var(--stackdiorama-text)] outline-none [font:inherit]"
                />
              </label>
            ) : null}
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto max-[57.5rem]:max-h-[14.75rem]">
          {visible.length === 0 ? (
            <p className="p-[1.125rem] text-[0.8125rem] [color:var(--stackdiorama-muted)]">
              {items.length === 0
                ? emptyState ?? "No conversations yet."
                : noResultsState ?? "No conversations match."}
            </p>
          ) : (
            visible.map((conversation) => {
              const isActive = conversation.id === active?.id;
              const presence = presenceOf(conversation);
              return (
                <button
                  key={conversation.id}
                  type="button"
                  aria-current={isActive || undefined}
                  onClick={() => select(conversation.id)}
                  style={isActive && color ? { background: safeBackground(`color-mix(in srgb, ${color} 7%, var(--stackdiorama-surface))`) } : undefined}
                  className={`relative flex min-h-[4.125rem] w-full cursor-pointer items-center gap-[0.6875rem] border-0 bg-transparent px-[0.875rem] py-[0.6875rem] text-left text-inherit [font:inherit] hover:[background:var(--stackdiorama-surface-2)] ${
                    isActive ? "[background:color-mix(in_srgb,var(--stackdiorama-coral)_7%,var(--stackdiorama-surface))]" : ""
                  }`}
                >
                  {renderConversation ? (
                    renderConversation(conversation, isActive)
                  ) : (
                    <>
                      <span className="relative flex-none">
                        <Avatar
                          src={conversation.avatar}
                          alt={conversation.name}
                          fallback={conversation.avatarFallback}
                          background={conversation.avatarBackground}
                          size={44}
                          style={{ fontSize: "0.8125rem", border: "none" }}
                        />
                        <span
                          className="absolute bottom-[1px] right-0 h-[0.75rem] w-[0.75rem] rounded-full [border:0.125rem_solid_var(--stackdiorama-surface)]"
                          style={{ background: safeBackground(presenceColor[presence]) }}
                          role="img"
                          aria-label={presence}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-[0.5rem]">
                          <b className="overflow-hidden text-ellipsis whitespace-nowrap text-[0.875rem]">
                            {conversation.name}
                          </b>
                          {conversation.timestamp ? (
                            <time className="ml-auto flex-none text-[0.6875rem] font-bold [color:var(--stackdiorama-faint)]">
                              {conversation.timestamp}
                            </time>
                          ) : null}
                        </span>
                        <span
                          className={`mt-[0.125rem] block overflow-hidden text-ellipsis whitespace-nowrap text-[0.78125rem] ${
                            conversation.unread
                              ? "font-bold [color:var(--stackdiorama-text)]"
                              : "[color:var(--stackdiorama-muted)]"
                          }`}
                        >
                          {previewOf(conversation)}
                        </span>
                      </span>
                      {conversation.unread ? (
                        <span
                          className="inline-flex h-[1.25rem] min-w-[1.25rem] flex-none items-center justify-center rounded-full px-[0.375rem] text-[0.65625rem] font-extrabold text-white [background:var(--stackdiorama-coral)]"
                          style={color ? { background: safeBackground(color) } : undefined}
                          aria-label={`${conversation.unread} unread messages`}
                        >
                          {conversation.unread}
                        </span>
                      ) : null}
                    </>
                  )}
                </button>
              );
            })
          )}
        </div>
      </aside>
      <div className="flex min-h-0 min-w-0 flex-col">
        {active ? (
          <>
            {threadHeader ?? (
              <header className="flex flex-none items-center gap-[0.6875rem] [border-bottom:1px_solid_var(--stackdiorama-border)] px-[1rem] py-[0.8125rem]">
                {onBack ? (
                  <button type="button" className={iconBtn} aria-label={backLabel} onClick={() => onBack(active.id)}>
                    <ArrowLeftIcon size={20} />
                  </button>
                ) : null}
                <Avatar
                  src={active.avatar}
                  alt={active.name}
                  fallback={active.avatarFallback}
                  background={active.avatarBackground}
                  size={40}
                  style={{ fontSize: "0.8125rem" }}
                />
                <div className="min-w-0">
                  <b className="block overflow-hidden text-ellipsis whitespace-nowrap text-[0.90625rem] leading-[1.25]">
                    {active.name}
                  </b>
                  <small className="flex items-center gap-[0.3125rem] text-[0.75rem] [color:var(--stackdiorama-muted)]">
                    <span
                      className="inline-block h-[0.5rem] w-[0.5rem] flex-none rounded-full"
                      style={{ background: safeBackground(presenceColor[presenceOf(active)]) }}
                      aria-hidden="true"
                    />
                    {active.status ??
                      (presenceOf(active) === "online"
                        ? "Active now"
                        : presenceOf(active) === "away"
                          ? "Away"
                          : "Offline")}
                  </small>
                </div>
                <span className="flex-1" />
                <button type="button" className={iconBtn} aria-label="Voice call" onClick={() => onVoiceCall?.(active.id)}>
                  <HeadphonesIcon size={20} />
                </button>
                <button type="button" className={iconBtn} aria-label="Video call" onClick={() => onVideoCall?.(active.id)}>
                  <VideoIcon size={20} />
                </button>
                <button type="button" className={iconBtn} aria-label="Conversation info" onClick={() => onInfo?.(active.id)}>
                  <InfoIcon size={20} />
                </button>
              </header>
            )}
            <div
              className={`flex max-h-[27.5rem] min-h-0 flex-1 flex-col gap-[0.625rem] overflow-y-auto scroll-smooth p-[1rem] max-[57.5rem]:max-h-[23.75rem] max-[35rem]:p-[0.8125rem] ${customBackground ? "[background:radial-gradient(circle,var(--stackdiorama-border)_1px,transparent_1px)_0_0/1.25rem_1.25rem]" : "[background:radial-gradient(circle,var(--stackdiorama-border)_1px,transparent_1px)_0_0/1.25rem_1.25rem,var(--stackdiorama-bg)]"}`}
              ref={listRef}
              role="log"
              aria-live="polite"
            >
              {active.messages.length === 0 ? (
                <div className="p-[1.125rem] text-center [color:var(--stackdiorama-muted)]">
                  {emptyState ?? `No messages with ${active.name} yet.`}
                </div>
              ) : (
                <>
                  {daySeparator ? (
                    <div className="self-center rounded-full [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] px-[0.75rem] py-[0.25rem] text-[0.6875rem] font-extrabold [color:var(--stackdiorama-muted)]">
                      {daySeparator}
                    </div>
                  ) : null}
                  {active.messages.map((message) =>
                    renderMessage ? (
                      <div key={message.id} className="contents">
                        {renderMessage(message)}
                      </div>
                    ) : (
                      <article
                        key={message.id}
                        className={`flex max-w-[84%] items-end gap-[0.5rem] max-[57.5rem]:max-w-[92%] ${message.own ? "flex-row-reverse self-end" : "self-start"}`}
                      >
                        {!message.own ? (
                          <Avatar
                            src={message.avatar ?? active.avatar}
                            alt={message.author ?? active.name}
                            fallback={message.avatarFallback ?? active.avatarFallback}
                            background={message.avatarBackground ?? active.avatarBackground}
                            size={28}
                            style={{ fontSize: "0.625rem", border: "none" }}
                          />
                        ) : null}
                        <div className="min-w-0">
                          <div
                            className={`relative [word-break:break-word] px-[0.8125rem] py-[0.625rem] text-[0.84375rem] leading-[1.55] ${
                              message.own
                                ? "rounded-[0.8125rem] rounded-br-[0.25rem] text-white [background:var(--stackdiorama-grad)]"
                                : "rounded-[0.8125rem] rounded-bl-[0.25rem] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]"
                            }`}
                            style={message.own && ownBubbleBackground ? { background: safeBackground(ownBubbleBackground) } : undefined}
                          >
                            {message.content ?? message.text}
                          </div>
                          {message.timestamp || (message.own && message.status) ? (
                            <div
                              className={`mt-[0.25rem] flex items-center gap-[0.25rem] text-[0.65625rem] font-semibold [color:var(--stackdiorama-faint)] ${message.own ? "justify-end" : ""}`}
                            >
                              {message.timestamp}
                              {message.own && message.status === "sending" ? (
                                <span className="sr-only">Sending</span>
                              ) : message.own && message.status === "error" ? (
                                <span>Failed to send</span>
                              ) : message.own && message.status && message.status !== "sending" ? (
                                <span
                                  className="inline-flex [color:var(--stackdiorama-teal-light)]"
                                  aria-label={message.status}
                                >
                                  <CheckIcon size={13} />
                                  {message.status === "read" || message.status === "delivered" ? (
                                    <span className="-ml-[0.5625rem] inline-flex">
                                      <CheckIcon size={13} />
                                    </span>
                                  ) : null}
                                </span>
                              ) : null}
                            </div>
                          ) : null}
                        </div>
                      </article>
                    ),
                  )}
                </>
              )}
              {isTyping ? (
                <div
                  className="inline-flex items-center gap-[0.25rem] self-start rounded-[0.8125rem] rounded-bl-[0.25rem] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] px-[0.9375rem] py-[0.8125rem]"
                  role="status"
                  aria-label={typingLabel}
                >
                  {[0, 180, 360].map((delay) => (
                    <span
                      key={delay}
                      className="h-[0.4375rem] w-[0.4375rem] animate-bounce rounded-full [background:var(--stackdiorama-faint)]"
                      style={{ animationDelay: `${delay}ms` }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              ) : null}
            </div>
            <form
              className={`flex flex-none items-end gap-[0.5rem] [border-top:1px_solid_var(--stackdiorama-border)] px-[0.875rem] py-[0.75rem] ${customBackground ? "bg-transparent" : "[background:var(--stackdiorama-surface)]"}`}
              onSubmit={onSubmit}
            >
              {composerActions ?? (
                <>
                  <button type="button" className={composerBtn} aria-label="Attach photo" disabled={disabled} onClick={() => onAttach?.(active.id)}>
                    <ImageIcon size={20} />
                  </button>
                  <button type="button" className={composerBtn} aria-label="Send a track" disabled={disabled} onClick={() => onShareTrack?.(active.id)}>
                    <MusicIcon size={20} />
                  </button>
                </>
              )}
              <label className="flex min-w-0 flex-1">
                <span className="sr-only">{threadPlaceholder}</span>
                <textarea
                  className="max-h-[6.875rem] min-h-[2.75rem] min-w-0 flex-1 resize-none rounded-[0.75rem] [border:1.5px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-bg)] px-[0.875rem] py-[0.6875rem] text-[0.875rem] leading-[1.45] text-inherit outline-none [font:inherit] focus:[border-color:var(--stackdiorama-orange)] focus:[box-shadow:0_0_0_0.1875rem_color-mix(in_srgb,var(--stackdiorama-orange)_20%,transparent)]"
                  value={draft}
                  rows={1}
                  placeholder={threadPlaceholder}
                  aria-label={threadPlaceholder}
                  disabled={disabled}
                  maxLength={maxLength}
                  onChange={(event) => updateDraft(event.target.value)}
                  onKeyDown={onKeyDown}
                />
              </label>
              <button
                type="button"
                className={composerBtn}
                aria-label="Like"
                disabled={disabled || (!onLike && sending)}
                onClick={() => {
                  if (onLike) onLike(active.id);
                  else void sendText("\u2764\uFE0F");
                }}
              >
                <HeartIcon size={20} />
              </button>
              <button
                type="submit"
                className="inline-flex h-[2.75rem] w-[2.75rem] flex-none cursor-pointer items-center justify-center rounded-full border-0 text-white [background:var(--stackdiorama-coral)] transition hover:scale-[1.06] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                disabled={disabled || sending || draft.trim().length === 0}
                style={color ? { background: safeBackground(color) } : undefined}
                aria-label={sendLabel}
                aria-busy={sending || undefined}
              >
                <ArrowRightIcon size={20} />
              </button>
            </form>
          </>
        ) : (
          <div className="p-[1.125rem] text-center [color:var(--stackdiorama-muted)]">
            {emptyState ?? "Select a conversation."}
          </div>
        )}
        {footer ? <div className="[border-top:1px_solid_var(--stackdiorama-border)]">{footer}</div> : null}
      </div>
      {children ? <div className="col-span-full min-w-0">{children}</div> : null}
    </section>
  );
}

/** Space name for Messenger. */
export const MessengerChat = Messenger;
export type MessengerChatProps = MessengerProps;

export default Messenger;
