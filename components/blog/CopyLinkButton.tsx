"use client";

import { useState } from "react";

/** Copies the page URL. The only client script on a post; the page reads fine without it. */
export default function CopyLinkButton() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href.split("#")[0]);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // Clipboard blocked: nothing to do; the address bar still has the link.
        }
      }}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-rc-rule bg-rc-card px-4 text-sm text-rc-ink transition-colors duration-300 hover:border-rc-amber/60"
    >
      {copied ? "Link copied" : "Copy link"}
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </button>
  );
}
