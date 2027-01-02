/**
 * Returns the href unchanged unless it uses a script-bearing scheme.
 * Browsers strip ASCII whitespace and control characters before reading
 * the scheme, so the check removes them too; a padded or tabbed
 * "javascript:" URL is still blocked. Blocked values come back as
 * undefined and the caller renders the control without a link.
 */
export function safeHref(href: string | undefined): string | undefined {
  if (!href) return undefined;
  const normalized = [...href]
    .filter((char) => char.charCodeAt(0) > 0x20)
    .join("")
    .toLowerCase();
  return /^(javascript|vbscript|data):/.test(normalized) ? undefined : href;
}

/**
 * Same scheme policy for a submit control's formAction. A string action
 * is checked like an href; a function action (React form action) is not
 * a URL and passes through unchanged.
 */
export function safeFormAction<T>(action: T): T | undefined {
  return typeof action === "string" ? (safeHref(action) as T | undefined) : action;
}

/**
 * Returns the rel for a link target. Browsers match the "_blank"
 * keyword case-insensitively, so "_BLANK" counts too. Such a link always
 * carries noopener and noreferrer: caller tokens such as "sponsored" are
 * kept, but "opener" is dropped and the safe tokens cannot be overridden.
 * Other targets keep the caller rel unchanged.
 */
export function safeRel(
  target: string | undefined,
  rel: string | undefined,
): string | undefined {
  if (target?.toLowerCase() !== "_blank") return rel;
  const tokens = (rel ?? "")
    .split(/\s+/)
    .filter((token) => token && token.toLowerCase() !== "opener");
  for (const token of ["noopener", "noreferrer"]) {
    if (!tokens.some((entry) => entry.toLowerCase() === token)) {
      tokens.push(token);
    }
  }
  return tokens.join(" ");
}
