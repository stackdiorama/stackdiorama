import { useEffect, useRef, useState } from "react";
import type {
  CSSProperties,
  FormEvent,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import { Avatar } from "./Avatar";
import { ArrowRightIcon } from "./Icons/ArrowRightIcon";
import { CheckIcon } from "./Icons/CheckIcon";
import { HeadphonesIcon } from "./Icons/HeadphonesIcon";
import { MoreIcon } from "./Icons/MoreIcon";
import { PlusIcon } from "./Icons/PlusIcon";
import { customStyle, safeBackground, safeGradient } from "./customize";

export type ChatMessageStatus = "sending" | "sent" | "delivered" | "read" | "error";
export type ChatPresence = "online" | "away" | "offline";
/** card: bordered with shadow (default). outline: bordered, no shadow. flat: no border or shadow. */
export type ChatBoxVariant = "card" | "outline" | "flat";
/** Height preset when height is not set: sm 26.25rem, md 35rem (default), lg 45rem. */
export type ChatBoxSize = "sm" | "md" | "lg";

export interface ChatAttachment {
  name: string;
  meta?: string;
  image?: string;
}

export interface ChatMessage {
  id: string;
  text?: string;
  content?: ReactNode;
  author?: string;
  avatar?: string;
  avatarFallback?: string;
  avatarBackground?: string;
  timestamp?: string;
  own?: boolean;
  status?: ChatMessageStatus;
  /** Day separator label shown before this message, for example "Today". */
  day?: string;
  attachment?: ChatAttachment;
}

export interface ChatAgent {
  name?: string;
  avatar?: string;
  avatarFallback?: string;
  avatarBackground?: string;
  status?: ReactNode;
  presence?: ChatPresence;
}

export interface ChatBoxProps {
  messages?: ChatMessage[];
  defaultMessages?: ChatMessage[];
  onMessagesChange?: (messages: ChatMessage[]) => void;
  onSend?: (text: string) => void | Promise<void>;
  /** Called when a failed message is retried. Without it, retry resends through onSend. */
  onRetry?: (message: ChatMessage) => void;
  /** Space header identity: avatar, name, presence status. */
  agent?: ChatAgent | string;
  title?: ReactNode;
  subtitle?: ReactNode;
  presence?: ChatPresence;
  header?: ReactNode;
  headerActions?: ReactNode;
  onVoiceCall?: () => void;
  onOptions?: () => void;
  footer?: ReactNode;
  emptyState?: ReactNode;
  composerActions?: ReactNode;
  onAttach?: () => void;
  quickReplies?: string[];
  onQuickReply?: (reply: string) => void;
  /** Fired when a message row is clicked (default rendering only). */
  onMessageClick?: (message: ChatMessage, event: MouseEvent<HTMLElement>) => void;
  /** Fired when a message attachment is clicked. */
  onAttachmentClick?: (message: ChatMessage, attachment: ChatAttachment, event: MouseEvent<HTMLElement>) => void;
  renderMessage?: (message: ChatMessage) => ReactNode;
  placeholder?: string;
  sendLabel?: string;
  voiceCallLabel?: string;
  optionsLabel?: string;
  attachLabel?: string;
  emptyLabel?: ReactNode;
  failedLabel?: ReactNode;
  retryLabel?: string;
  ariaLabel?: string;
  currentUser?: string;
  currentUserAvatar?: string;
  isTyping?: boolean;
  typingLabel?: string;
  showAvatars?: boolean;
  showOwnAvatar?: boolean;
  showAuthor?: boolean;
  showStatus?: boolean;
  disabled?: boolean;
  maxLength?: number;
  autoScroll?: boolean;
  height?: number | string;
  variant?: ChatBoxVariant;
  size?: ChatBoxSize;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Alias of onValueChange, called with the composer text on every change. */
  onChange?: (value: string) => void;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** Accent color for own message bubbles and the send button. */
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

const presenceColor: Record<ChatPresence, string> = {
  online: "var(--stackdiorama-teal-light)",
  away: "var(--stackdiorama-gold)",
  offline: "var(--stackdiorama-faint)",
};

export function ChatBox({
  messages,
  defaultMessages = [],
  onMessagesChange,
  onSend,
  onRetry,
  agent,
  title,
  subtitle,
  presence,
  header,
  headerActions,
  onVoiceCall,
  onOptions,
  footer,
  emptyState,
  composerActions,
  onAttach,
  quickReplies,
  onQuickReply,
  onMessageClick,
  onAttachmentClick,
  renderMessage,
  placeholder = "Message support\u2026",
  sendLabel = "Send message",
  voiceCallLabel = "Voice call",
  optionsLabel = "Chat options",
  attachLabel = "Attach file",
  emptyLabel = "No messages yet.",
  failedLabel = "Failed to send",
  retryLabel = "Retry",
  ariaLabel,
  currentUser = "You",
  currentUserAvatar,
  isTyping = false,
  typingLabel = "Typing",
  showAvatars = true,
  showOwnAvatar = false,
  showAuthor = false,
  showStatus = true,
  disabled = false,
  maxLength,
  autoScroll = true,
  height,
  variant = "card",
  size = "md",
  value,
  defaultValue = "",
  onValueChange,
  onChange,
  onClick,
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
}: ChatBoxProps) {
  const [items, setItems] = useState<ChatMessage[]>(messages ?? defaultMessages);
  const [draft, setDraft] = useState(value ?? defaultValue);
  const [sending, setSending] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const counter = useRef(0);
  const lastNotified = useRef<ChatMessage[] | undefined>(undefined);
  const nearBottomRef = useRef(true);
  const messagesChangeRef = useRef(onMessagesChange);
  messagesChangeRef.current = onMessagesChange;
  const agentInfo: ChatAgent = typeof agent === "string" ? { name: agent } : agent ?? {};
  const headTitle = title ?? agentInfo.name;
  const headStatus = subtitle ?? agentInfo.status;
  const headPresence = presence ?? agentInfo.presence ?? (headStatus ? "online" : undefined);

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
      messagesChangeRef.current?.(items);
    }
  }, [items]);

  useEffect(() => {
    if (value !== undefined) setDraft(value);
  }, [value]);

  useEffect(() => {
    const list = listRef.current;
    // Never yank a reader who scrolled up to history back to the bottom.
    if (autoScroll && list && nearBottomRef.current) list.scrollTop = list.scrollHeight;
  }, [items, isTyping, autoScroll]);

  function updateDraft(next: string) {
    // Controlled composer: the parent owns the text, so a rejected
    // value must not stick in local state.
    if (value === undefined) setDraft(next);
    onValueChange?.(next);
    onChange?.(next);
  }

  async function deliver(id: string, text: string) {
    if (!onSend) return;
    setSending(true);
    try {
      await onSend(text);
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, status: "sent" } : item)),
      );
    } catch {
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, status: "error" } : item)),
      );
    } finally {
      setSending(false);
    }
  }

  function sendText(raw: string) {
    const text = raw.trim();
    if (!text || disabled || sending) return;
    nearBottomRef.current = true;
    counter.current += 1;
    const id = `message-${Date.now()}-${counter.current}`;
    setItems((current) => [
      ...current,
      {
        id,
        text,
        author: currentUser,
        avatar: currentUserAvatar,
        own: true,
        status: onSend ? "sending" : "read",
      },
    ]);
    void deliver(id, text);
  }

  function retryMessage(message: ChatMessage) {
    if (disabled || sending) return;
    if (onRetry) {
      onRetry(message);
      return;
    }
    if (!message.text || !onSend) return;
    setItems((current) =>
      current.map((item) => (item.id === message.id ? { ...item, status: "sending" } : item)),
    );
    void deliver(message.id, message.text);
  }

  function submitDraft() {
    if (!draft.trim() || disabled || sending) return;
    const text = draft;
    updateDraft("");
    sendText(text);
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

  const resolvedHeight = height ?? { sm: "26.25rem", md: "35rem", lg: "45rem" }[size];
  const ownBubbleBackground =
    color ??
    (gradient === false
      ? "var(--stackdiorama-coral)"
      : gradient
        ? safeGradient(`linear-gradient(135deg, ${gradientFrom ?? "#ff5a5f"}, ${gradientTo ?? "#ff8a47"})`)
        : undefined);
  const focusRing =
    "focus-visible:[outline:2px_solid_var(--stackdiorama-orange)] focus-visible:[outline-offset:2px]";
  const iconBtn = `inline-flex h-[2.375rem] w-[2.375rem] flex-none cursor-pointer items-center justify-center rounded-[0.75rem] border-0 bg-transparent text-inherit transition hover:-translate-y-px hover:[color:var(--stackdiorama-coral-dark)] ${focusRing}`;
  const composerBtn = `inline-flex h-[2.625rem] w-[2.625rem] flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent [color:var(--stackdiorama-muted)] transition hover:-translate-y-px hover:[color:var(--stackdiorama-coral-dark)] ${focusRing}`;
  // A custom root background or gradient must show through the inner
  // panels instead of being covered by their opaque surface colors.
  const customBackground =
    background !== undefined ||
    gradient === true ||
    style?.background !== undefined ||
    style?.backgroundColor !== undefined ||
    attributes?.style?.background !== undefined ||
    attributes?.style?.backgroundColor !== undefined;
  const panelStyle: CSSProperties | undefined = customBackground
    ? { background: "transparent" }
    : undefined;

  return (
    <section
      {...attributes}
      data-variant={variant}
      data-size={size}
      className={`stackdiorama-chat flex flex-col overflow-hidden [border-radius:0.875rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${variant === "flat" ? "" : "[border:1px_solid_var(--stackdiorama-border)]"} ${variant === "card" ? "[box-shadow:var(--stackdiorama-shadow)]" : ""} ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle(
        { height: resolvedHeight, ...attributes?.style },
        { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
      aria-label={
        ariaLabel ?? attributes?.["aria-label"] ?? (typeof headTitle === "string" ? headTitle : "Chat")
      }
      onClick={(event) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }}
    >
      {header ??
        (headTitle || headStatus ? (
          <header className="flex flex-none items-center gap-[0.6875rem] [border-bottom:1px_solid_var(--stackdiorama-border)] px-[1rem] py-[0.8125rem]">
            <Avatar
              src={agentInfo.avatar}
              alt={typeof headTitle === "string" ? headTitle : "Agent"}
              fallback={agentInfo.avatarFallback}
              background={agentInfo.avatarBackground}
              size={40}
              style={{ fontSize: "0.8125rem" }}
            />
            <div className="min-w-0">
              {headTitle ? (
                <b className="block text-[0.90625rem] leading-[1.25]">{headTitle}</b>
              ) : null}
              {headStatus ? (
                <small className="flex items-center gap-[0.3125rem] text-[0.75rem] [color:var(--stackdiorama-muted)]">
                  {headPresence ? (
                    <span
                      className="inline-block h-[0.5rem] w-[0.5rem] flex-none rounded-full"
                      style={{ background: safeBackground(presenceColor[headPresence]) }}
                      aria-hidden="true"
                    />
                  ) : null}
                  {headStatus}
                </small>
              ) : null}
            </div>
            <span className="flex-1" />
            {headerActions ?? (
              <>
                {onVoiceCall ? (
                  <button
                    type="button"
                    className={iconBtn}
                    aria-label={voiceCallLabel}
                    disabled={disabled}
                    onClick={onVoiceCall}
                  >
                    <HeadphonesIcon size={20} />
                  </button>
                ) : null}
                {onOptions ? (
                  <button
                    type="button"
                    className={iconBtn}
                    aria-label={optionsLabel}
                    disabled={disabled}
                    onClick={onOptions}
                  >
                    <MoreIcon size={20} />
                  </button>
                ) : null}
              </>
            )}
          </header>
        ) : null)}
      <div
        className="flex min-h-0 flex-1 flex-col gap-[0.625rem] overflow-y-auto scroll-smooth p-[1rem] max-[560px]:p-[0.8125rem] [background:radial-gradient(circle,var(--stackdiorama-border)_1px,transparent_1px)_0_0/1.25rem_1.25rem,var(--stackdiorama-bg)]"
        ref={listRef}
        onScroll={(event) => {
          const el = event.currentTarget;
          nearBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}
        role="log"
        aria-live="polite"
        style={
          customBackground
            ? {
                background:
                  "radial-gradient(circle, var(--stackdiorama-border) 1px, transparent 1px) 0 0 / 20px 1.25rem",
              }
            : undefined
        }
      >
        {items.length === 0 ? (
          <div className="p-[1.125rem] text-center [color:var(--stackdiorama-muted)]">
            {emptyState ?? emptyLabel}
          </div>
        ) : (
          items.map((message, index) => {
            const showDay = message.day && message.day !== items[index - 1]?.day;
            return (
              <div key={message.id} className="contents">
                {showDay ? (
                  <div className="self-center rounded-full [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] px-[0.75rem] py-[0.25rem] text-[0.6875rem] font-extrabold [color:var(--stackdiorama-muted)]">
                    {message.day}
                  </div>
                ) : null}
                {renderMessage ? (
                  renderMessage(message)
                ) : (
                  <article
                    className={`flex max-w-[84%] items-end gap-[0.5rem] max-[920px]:max-w-[92%] ${message.own ? "flex-row-reverse self-end" : "self-start"} ${onMessageClick ? "cursor-pointer" : ""}`}
                    onClick={onMessageClick ? (event) => onMessageClick(message, event) : undefined}
                  >
                    {showAvatars && !message.own ? (
                      <Avatar
                        src={message.avatar ?? agentInfo.avatar}
                        alt={message.author ?? agentInfo.name ?? "Sender"}
                        fallback={message.avatarFallback ?? agentInfo.avatarFallback}
                        background={message.avatarBackground ?? agentInfo.avatarBackground}
                        size={28}
                        style={{ fontSize: "0.625rem", border: "none" }}
                      />
                    ) : null}
                    <div className="min-w-0">
                      {showAuthor && message.author && !message.own ? (
                        <span className="mb-[0.125rem] block text-[0.75rem] font-semibold [color:var(--stackdiorama-muted)]">
                          {message.author}
                        </span>
                      ) : null}
                      <div
                        className={`relative [word-break:break-word] px-[0.8125rem] py-[0.625rem] text-[0.84375rem] leading-[1.55] ${
                          message.own
                            ? "rounded-[0.8125rem] rounded-br-[0.25rem] text-white [background:var(--stackdiorama-grad)]"
                            : "rounded-[0.8125rem] rounded-bl-[0.25rem] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]"
                        }`}
                        style={message.own && ownBubbleBackground ? { background: safeBackground(ownBubbleBackground) } : undefined}
                      >
                        {message.content ?? message.text}
                        {message.attachment ? (
                          <span
                            className={`mt-[0.5rem] flex items-center gap-[0.625rem] rounded-[0.6875rem] px-[0.6875rem] py-[0.5625rem] [color:var(--stackdiorama-text)] [background:var(--stackdiorama-surface)] ${message.own ? "" : "[border:1px_solid_var(--stackdiorama-border)]"} ${onAttachmentClick ? "cursor-pointer" : ""}`}
                            onClick={
                              onAttachmentClick
                                ? (event) => {
                                    event.stopPropagation();
                                    onAttachmentClick(message, message.attachment as ChatAttachment, event);
                                  }
                                : undefined
                            }
                          >
                            {message.attachment.image ? (
                              <img
                                src={message.attachment.image}
                                alt={message.attachment.name}
                                loading="lazy"
                                className="h-[2.5rem] w-[2.5rem] rounded-[0.5rem] object-cover"
                              />
                            ) : null}
                            <span>
                              <b className="block text-[0.78125rem]">{message.attachment.name}</b>
                              {message.attachment.meta ? (
                                <small className="text-[0.71875rem] [color:var(--stackdiorama-muted)]">
                                  {message.attachment.meta}
                                </small>
                              ) : null}
                            </span>
                          </span>
                        ) : null}
                      </div>
                      {message.timestamp || (showStatus && message.own && message.status) ? (
                        <div
                          className={`mt-[0.25rem] flex items-center gap-[0.25rem] text-[0.65625rem] font-semibold [color:var(--stackdiorama-faint)] ${message.own ? "justify-end" : ""}`}
                        >
                          {message.timestamp}
                          {showStatus && message.own && message.status === "error" ? (
                            <>
                              <span>{failedLabel}</span>
                              {onRetry || (onSend && message.text) ? (
                                <button
                                  type="button"
                                  className={`cursor-pointer border-0 bg-transparent p-0 text-[0.65625rem] font-bold [color:var(--stackdiorama-coral-dark)] underline disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
                                  disabled={disabled || sending}
                                  onClick={() => retryMessage(message)}
                                >
                                  {retryLabel}
                                </button>
                              ) : null}
                            </>
                          ) : showStatus && message.own && message.status && message.status !== "sending" ? (
                            <span className="inline-flex [color:var(--stackdiorama-teal-light)]" role="img" aria-label={message.status}>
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
                    {showAvatars && showOwnAvatar && message.own ? (
                      <Avatar
                        src={message.avatar}
                        alt={message.author ?? currentUser}
                        fallback={message.avatarFallback}
                        background={message.avatarBackground}
                        size={28}
                        style={{ fontSize: "0.625rem", border: "none" }}
                      />
                    ) : null}
                  </article>
                )}
              </div>
            );
          })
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
                className="h-[0.4375rem] w-[0.4375rem] animate-bounce motion-reduce:animate-none rounded-full [background:var(--stackdiorama-faint)]"
                style={{ animationDelay: `${delay}ms` }}
                aria-hidden="true"
              />
            ))}
          </div>
        ) : null}
      </div>
      {quickReplies && quickReplies.length > 0 ? (
        <div
          className="flex flex-wrap gap-[0.4375rem] [background:var(--stackdiorama-surface)] px-[0.875rem] pt-[0.6875rem]"
          style={panelStyle}
        >
          {quickReplies.map((reply, replyIndex) => (
            <button
              key={`${reply}-${replyIndex}`}
              type="button"
              className={`min-h-[2.25rem] cursor-pointer rounded-full [border:1.5px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] px-[0.8125rem] py-[0.4375rem] text-[0.78125rem] font-bold [color:var(--stackdiorama-muted)] transition hover:[border-color:var(--stackdiorama-coral)] hover:[color:var(--stackdiorama-coral-dark)] disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
              disabled={disabled || sending}
              onClick={() => {
                if (onQuickReply) onQuickReply(reply);
                else sendText(reply);
              }}
            >
              {reply}
            </button>
          ))}
        </div>
      ) : null}
      <form
        className="flex flex-none items-end gap-[0.5rem] [border-top:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] px-[0.875rem] py-[0.75rem]"
        style={panelStyle}
        onSubmit={onSubmit}
      >
        {composerActions ??
          (onAttach ? (
            <button
              type="button"
              className={composerBtn}
              aria-label={attachLabel}
              disabled={disabled}
              onClick={onAttach}
            >
              <PlusIcon size={20} />
            </button>
          ) : null)}
        <label className="flex min-w-0 flex-1">
          <span className="sr-only">{placeholder}</span>
          <textarea
            className="max-h-[6.875rem] min-h-[2.75rem] min-w-0 flex-1 resize-none rounded-[0.75rem] [border:1.5px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-bg)] px-[0.875rem] py-[0.6875rem] text-[0.875rem] leading-[1.45] text-inherit outline-none [font:inherit] focus:[border-color:var(--stackdiorama-orange)] focus:[box-shadow:0_0_0_3px_rgba(255,138,71,0.2)]"
            value={draft}
            rows={1}
            placeholder={placeholder}
            aria-label={placeholder}
            disabled={disabled}
            maxLength={maxLength}
            onChange={(event) => updateDraft(event.target.value)}
            onKeyDown={onKeyDown}
          />
        </label>
        <button
          type="submit"
          className={`inline-flex h-[2.75rem] w-[2.75rem] flex-none cursor-pointer items-center justify-center rounded-full border-0 text-white [background:var(--stackdiorama-coral)] transition hover:scale-[1.06] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 ${focusRing}`}
          disabled={disabled || sending || draft.trim().length === 0}
          style={color ? { background: safeBackground(color) } : undefined}
          aria-label={sendLabel}
          aria-busy={sending || undefined}
        >
          <ArrowRightIcon size={20} />
        </button>
      </form>
      {children}
      {footer ? (
        <div className="[border-top:1px_solid_var(--stackdiorama-border)] px-[1rem] py-[0.75rem]">{footer}</div>
      ) : null}
    </section>
  );
}

export default ChatBox;
