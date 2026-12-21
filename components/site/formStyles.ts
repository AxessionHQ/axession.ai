/**
 * Shared look and timing for the site's forms (the contact form and the /operators application form), so they stay
 * in step.
 */
export const inputClass =
  "w-full min-h-[44px] border-0 border-b border-rc-rule bg-transparent px-0 py-2 text-[16px] text-rc-ink placeholder:text-rc-muted/70 focus:border-rc-amber focus:ring-0 transition-colors";

export const textareaClass =
  "w-full resize-none border-0 border-b border-rc-rule bg-transparent px-0 py-2 text-[16px] text-rc-ink placeholder:text-rc-muted/70 focus:border-rc-amber focus:ring-0";

export const labelClass = "flex flex-col gap-1.5 text-xs uppercase tracking-[0.12em] text-rc-muted";

/** Five seconds between submissions. The button is also disabled while a request is in flight. */
export const COOLDOWN_MS = 5000;

export const SUPPORT_EMAIL = "support@axession.ai";
