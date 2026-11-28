"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import Button from "@/components/site/Button";
import Icon, { type IconName } from "@/components/site/Icon";
import { cn } from "@/components/site/cn";
import { finalCta, simpleContact } from "@/content/home";

/**
 * The contact section's form (design §3.13, §10; narrowed to two request types in task 14 §3, R2 — the Floor
 * Truth Check offer is dropped). One form for a partner enquiry (a site, a robotics/AI team, or a training
 * centre) and a 20-minute call. Payload keys match the v2 Apps Script (google-apps-script/contact-form-v2.gs)
 * exactly; the script's own request-type whitelist already accepts "partner" and "call" unchanged, so dropping
 * "floor_check" here needs no script edit.
 */
export type RequestType = "partner" | "call";

type Status = "idle" | "submitting" | "success" | "error";

const SUPPORT_EMAIL = "support@rancada.com";
// Five seconds between submissions. The button is also disabled while a request is in flight.
const COOLDOWN_MS = 5000;

const SITE_TYPES = ["Hotel or resort", "Warehouse", "Plant", "Training centre", "Other"];
const REGIONS = ["NCR", "CALABARZON", "Central Luzon", "Visayas", "Mindanao", "Outside PH"];
const CCTV_OPTIONS = ["Yes", "No", "Not sure"];
const PARTNER_TYPES = [
  "Robotics or AI team",
  "Hotel or hospitality operator",
  "Warehouse or logistics operator",
  "Training centre or agency",
  "Other",
];

const REQUEST_OPTIONS: { value: RequestType; label: string; help: string; icon: IconName }[] = [
  { value: "partner", label: "Partner with us", help: "A site, robotics or AI team", icon: "hand" },
  { value: "call", label: "20-minute call", help: "Talk it through", icon: "calendar" },
];

const SUBMIT_LABEL: Record<RequestType, string> = {
  partner: finalCta.byType.partner.button,
  call: finalCta.byType.call.button,
};

const SUCCESS_MESSAGE: Record<RequestType, string> = {
  partner: finalCta.byType.partner.success,
  call: finalCta.byType.call.success,
};

const inputClass =
  "w-full min-h-[44px] border-0 border-b border-rc-rule bg-transparent px-0 py-2 text-[16px] text-rc-ink placeholder:text-rc-muted/70 focus:border-rc-amber focus:ring-0 transition-colors";

const labelClass = "flex flex-col gap-1.5 text-xs uppercase tracking-[0.12em] text-rc-muted";

export default function ContactForm({
  requestType,
  onRequestTypeChange,
  simple = false,
  audience: presetAudience = "",
}: {
  requestType: RequestType;
  onRequestTypeChange: (type: RequestType) => void;
  simple?: boolean;
  /** Preset for the "I'm a…" select (from "?as="); the visitor can still change it. */
  audience?: string;
}) {
  const { executeRecaptcha } = useGoogleReCaptcha();
  // The selection is owned by the contact section, so its copy can follow it.
  const [status, setStatus] = useState<Status>("idle");
  const [pickedAudience, setPickedAudience] = useState("");
  useEffect(() => {
    if (presetAudience) setPickedAudience(presetAudience);
  }, [presetAudience]);
  const lastSubmit = useRef(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const now = Date.now();
    if (status === "submitting" || now - lastSubmit.current < COOLDOWN_MS) return;
    lastSubmit.current = now;
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();

    // Simple mode (homepage): sent as a "call" request; the "I'm a…" answer is prefixed to the message so the
    // existing v2 script and sheet need no change.
    const audience = simple ? text("audience") : "";
    const sentType: RequestType = simple ? "call" : requestType;
    const payload = {
      request_type: sentType,
      name: text("name"),
      email: text("email"),
      company: text("company"),
      role: text("role"),
      phone: text("phone"),
      message: simple ? `[I'm a: ${audience || "not stated"}] ${text("message")}`.trim() : text("message"),
      site_type: !simple && requestType === "partner" ? text("site_type") : "",
      sites: !simple && requestType === "partner" ? text("sites") : "",
      region: !simple && requestType === "partner" ? text("region") : "",
      has_cctv: !simple && requestType === "partner" ? text("has_cctv") : "",
      partner_type: !simple && requestType === "partner" ? text("partner_type") : "",
      page: window.location.pathname,
    };

    try {
      if (!executeRecaptcha) {
        throw new Error("reCAPTCHA not ready");
      }
      const recaptchaToken = await executeRecaptcha("contact_form_submit");

      const scriptUrl = process.env.NEXT_PUBLIC_CONTACT_FORM_URL;
      if (!scriptUrl) {
        throw new Error("Contact form URL not configured");
      }

      await fetch(scriptUrl, {
        method: "POST",
        mode: "no-cors", // Required for Google Apps Script. The response can't be read, so "sent" means the request left the browser.
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, recaptcha_token: recaptchaToken }),
      });

      sendGAEvent("event", "contact_submit", { request_type: sentType, audience: audience || undefined });

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Request error:", error);
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-describedby="contact-status"
      className="space-y-7 rounded-[6px] border border-rc-rule bg-rc-card p-7 text-rc-ink md:p-9"
    >
      {!simple && (
      <fieldset>
        <legend className="mb-3 text-xs uppercase tracking-[0.12em] text-rc-muted">What would you like?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {REQUEST_OPTIONS.map((option) => {
            const selected = requestType === option.value;
            return (
              <label
                key={option.value}
                className={cn(
                  "flex min-h-[84px] cursor-pointer flex-col items-start gap-2 rounded-[2px] border p-4 transition-colors focus-within:ring-2 focus-within:ring-rc-amber",
                  selected ? "border-rc-amber bg-rc-cream" : "border-rc-rule"
                )}
              >
                <input
                  type="radio"
                  name="request_type"
                  value={option.value}
                  checked={selected}
                  onChange={() => onRequestTypeChange(option.value)}
                  className="sr-only"
                />
                <Icon name={option.icon} size={22} className={selected ? "text-rc-amber-text" : "text-rc-muted"} />
                <span>
                  <span className="block text-[15px] font-medium leading-tight">{option.label}</span>
                  <span className="block text-[13px] text-rc-body">{option.help}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <label className={labelClass}>
          Name
          <input type="text" name="name" required autoComplete="name" className={inputClass} />
        </label>
        <label className={labelClass}>
          Work email
          <input type="email" name="email" required autoComplete="email" placeholder="you@company.com" className={inputClass} />
        </label>
        <label className={labelClass}>
          Company
          <input type="text" name="company" required autoComplete="organization" className={inputClass} />
        </label>
        {simple && (
          <label className={cn(labelClass, "sm:col-span-2")}>
            I&apos;m a…
            <select name="audience" required value={pickedAudience} onChange={(e) => setPickedAudience(e.target.value)} className={cn(inputClass, "appearance-none bg-transparent")}>
              <option value="" disabled>
                Choose one
              </option>
              {simpleContact.audiences.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
        )}
        {!simple && (
        <>
        <label className={labelClass}>
          <span>Role <span className="normal-case tracking-normal text-rc-muted">(optional)</span></span>
          <input type="text" name="role" autoComplete="organization-title" placeholder="e.g. Plant manager" className={inputClass} />
        </label>
        <label className={labelClass}>
          <span>Phone <span className="normal-case tracking-normal text-rc-muted">(optional)</span></span>
          <input type="tel" name="phone" autoComplete="tel" placeholder="e.g. 09XX XXX XXXX" className={inputClass} />
        </label>
        </>
        )}

        {!simple && requestType === "partner" && (
          <>
            <label className={cn(labelClass, "sm:col-span-2")}>
              <span>Partner type <span className="normal-case tracking-normal text-rc-muted">(optional)</span></span>
              <select name="partner_type" defaultValue="" className={cn(inputClass, "appearance-none bg-transparent")}>
                <option value="">Choose one</option>
                {PARTNER_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className={labelClass}>
              <span>Site type <span className="normal-case tracking-normal text-rc-muted">(optional)</span></span>
              <select name="site_type" defaultValue="" className={cn(inputClass, "appearance-none bg-transparent")}>
                <option value="">Choose one</option>
                {SITE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className={labelClass}>
              <span>Number of sites <span className="normal-case tracking-normal text-rc-muted">(optional)</span></span>
              <input type="text" name="sites" inputMode="numeric" className={inputClass} />
            </label>
            <label className={labelClass}>
              <span>Region <span className="normal-case tracking-normal text-rc-muted">(optional)</span></span>
              <select name="region" defaultValue="" className={cn(inputClass, "appearance-none bg-transparent")}>
                <option value="">Choose a region</option>
                {REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </label>
            <label className={labelClass}>
              <span>CCTV on site? <span className="normal-case tracking-normal text-rc-muted">(optional)</span></span>
              <select name="has_cctv" defaultValue="" className={cn(inputClass, "appearance-none bg-transparent")}>
                <option value="">Choose one</option>
                {CCTV_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}

        <label className={cn(labelClass, "sm:col-span-2")}>
          <span>Message <span className="normal-case tracking-normal text-rc-muted">(optional)</span></span>
          <textarea
            name="message"
            rows={3}
            placeholder={simple ? simpleContact.messagePlaceholder : undefined}
            className="w-full resize-none border-0 border-b border-rc-rule bg-transparent px-0 py-2 text-[16px] text-rc-ink placeholder:text-rc-muted/70 focus:border-rc-amber focus:ring-0"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? "Sending…" : simple ? simpleContact.button : SUBMIT_LABEL[requestType]}
        </Button>
        <p className="text-xs text-rc-muted">Protected by reCAPTCHA.</p>
      </div>

      <div id="contact-status" role="status" aria-live="polite">
        {status === "success" && (
          <p className="border border-dashed border-rc-rule bg-rc-cream p-5 text-[15px] leading-relaxed">
            {simple ? simpleContact.success : SUCCESS_MESSAGE[requestType]}
          </p>
        )}
        {status === "error" && (
          <p className="border border-dashed border-rc-amber bg-rc-cream p-5 text-[15px] leading-relaxed">
            Your request wasn&apos;t sent. Please try again, or email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-rc-amber-text underline underline-offset-4">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
