"use client";

import { sendGAEvent } from "@next/third-parties/google";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import Button from "@/components/site/Button";
import { cn } from "@/components/site/cn";
import { COOLDOWN_MS, SUPPORT_EMAIL, inputClass, labelClass, textareaClass } from "@/components/site/formStyles";
import { form as copy, roles } from "@/content/operators";

/**
 * The /operators application form (candidate pool kit, §2). Posts to the same Apps Script as the contact form
 * (google-apps-script/contact-form-v2.gs) as request type "apply"; the script writes it to the "Applicants" tab.
 * Payload keys match the script exactly. Multi-choice answers are sent as one comma-separated string.
 *
 * "?src=" on the page URL (one value per post, e.g. ?src=fb-bpo) is kept for the visit and sent as `source`.
 */
type Status = "idle" | "submitting" | "success" | "error";

const SRC_KEY = "axession-apply-src";

/** Reads "?src=" from the URL, falling back to the value stored earlier in this visit. */
function readSource(): string {
  const fromUrl = (new URLSearchParams(window.location.search).get("src") ?? "").trim().slice(0, 80);
  try {
    if (fromUrl) sessionStorage.setItem(SRC_KEY, fromUrl);
    return fromUrl || sessionStorage.getItem(SRC_KEY) || "";
  } catch {
    return fromUrl;
  }
}

const optional = <span className="normal-case tracking-normal text-rc-muted">(optional)</span>;

function CheckboxGroup({ legend, name, options, hint }: { legend: ReactNode; name: string; options: string[]; hint?: string }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className="mb-3 text-xs uppercase tracking-[0.12em] text-rc-muted">{legend}</legend>
      {hint && <p className="-mt-2 mb-3 text-[13px] text-rc-body">{hint}</p>}
      <div className="grid gap-x-6 sm:grid-cols-2">
        {options.map((option) => (
          <label key={option} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] text-rc-ink">
            <input type="checkbox" name={name} value={option} className="h-5 w-5 shrink-0 accent-rc-amber" />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function YesNo({ legend, name }: { legend: string; name: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs uppercase tracking-[0.12em] text-rc-muted">{legend}</legend>
      <div className="flex gap-6">
        {["Yes", "No"].map((option) => (
          <label key={option} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] text-rc-ink">
            <input type="radio" name={name} value={option} required className="h-5 w-5 accent-rc-amber" />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function ApplyForm() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [status, setStatus] = useState<Status>("idle");
  const [roleError, setRoleError] = useState(false);
  const source = useRef("");
  const lastSubmit = useRef(0);

  useEffect(() => {
    source.current = readSource();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const many = (key: string) => data.getAll(key).map(String).join(", ");

    // At least one role. The browser can't require "one of these checkboxes" on its own.
    if (!data.getAll("roles").length) {
      setRoleError(true);
      form.querySelector<HTMLInputElement>('input[name="roles"]')?.focus();
      return;
    }
    setRoleError(false);

    const now = Date.now();
    if (status === "submitting" || now - lastSubmit.current < COOLDOWN_MS) return;
    lastSubmit.current = now;
    setStatus("submitting");

    const payload = {
      request_type: "apply",
      roles: many("roles"),
      name: text("name"),
      email: text("email"),
      mobile: text("mobile"),
      city: text("city"),
      current_job: text("current_job"),
      background: many("background"),
      remote_experience: text("remote_experience"),
      english_sample: text("english_sample"),
      internet: text("internet"),
      internet_backup: text("internet_backup"),
      shifts: many("shifts"),
      languages: many("languages"),
      self_learning: text("self_learning"),
      nbi_clearance: text("nbi_clearance"),
      heard_from: text("heard_from"),
      referred_by: text("referred_by"),
      source: source.current,
      consent: data.get("consent") ? "Yes" : "",
      page: window.location.pathname,
    };

    try {
      if (!executeRecaptcha) throw new Error("reCAPTCHA not ready");
      const recaptchaToken = await executeRecaptcha("apply_form_submit");

      const scriptUrl = process.env.NEXT_PUBLIC_CONTACT_FORM_URL;
      if (!scriptUrl) throw new Error("Contact form URL not configured");

      await fetch(scriptUrl, {
        method: "POST",
        mode: "no-cors", // Required for Google Apps Script. The response can't be read, so "sent" means the request left the browser.
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, recaptcha_token: recaptchaToken }),
      });

      sendGAEvent("event", "apply_submit", { roles: payload.roles, source: payload.source || undefined });

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Application error:", error);
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-describedby="apply-status"
      className="space-y-8 rounded-[6px] border border-rc-rule bg-rc-card p-6 text-rc-ink md:p-9"
    >
      <fieldset aria-describedby={roleError ? "roles-error" : undefined}>
        <legend className="mb-3 text-xs uppercase tracking-[0.12em] text-rc-muted">Which roles interest you?</legend>
        <div className="grid gap-x-6 sm:grid-cols-2">
          {roles.map((role) => (
            <label key={role} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] text-rc-ink">
              <input
                type="checkbox"
                name="roles"
                value={role}
                onChange={() => setRoleError(false)}
                className="h-5 w-5 shrink-0 accent-rc-amber"
              />
              <span>{role}</span>
            </label>
          ))}
        </div>
        {roleError && (
          <p id="roles-error" className="mt-2 text-[14px] text-rc-amber-text">
            Choose at least one role.
          </p>
        )}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className={labelClass}>
          Full name
          <input type="text" name="name" required autoComplete="name" className={inputClass} />
        </label>
        <label className={labelClass}>
          Email
          <input type="email" name="email" required autoComplete="email" className={inputClass} />
        </label>
        <label className={labelClass}>
          Mobile number
          <input type="tel" name="mobile" required autoComplete="tel" placeholder="e.g. 09XX XXX XXXX" className={inputClass} />
        </label>
        <label className={labelClass}>
          City or area
          <input type="text" name="city" required autoComplete="address-level2" placeholder="e.g. Quezon City" className={inputClass} />
        </label>
        <label className={cn(labelClass, "sm:col-span-2")}>
          <span>Current or most recent job, and for how long {optional}</span>
          <input type="text" name="current_job" className={inputClass} />
        </label>

        <CheckboxGroup legend="Which describes you? Tick all that apply" name="background" options={copy.background} />

        <label className={cn(labelClass, "sm:col-span-2")}>
          <span>Have you operated or monitored a robot, drone or machine remotely? Tell us in 2–3 sentences {optional}</span>
          <textarea name="remote_experience" rows={3} className={textareaClass} />
        </label>
        <label className={cn(labelClass, "sm:col-span-2")}>
          <span>In English, 4–6 sentences: tell us about a time something went wrong at work, and what you did</span>
          <textarea name="english_sample" rows={5} required className={textareaClass} />
        </label>

        <label className={labelClass}>
          <span>Home internet: provider and typical speed {optional}</span>
          <input type="text" name="internet" placeholder="e.g. PLDT, 100 Mbps" className={inputClass} />
        </label>
        <YesNo legend="Do you have a backup connection (mobile data or a second line)?" name="internet_backup" />

        <CheckboxGroup legend="When could you work shifts? Tick all that apply" name="shifts" options={copy.shifts} />
        <CheckboxGroup legend="Other languages you can work in" name="languages" options={copy.languages} />

        <YesNo legend="Could you set aside 3–4 hours in January for free, self-paced learning?" name="self_learning" />
        <YesNo legend="Could you get an NBI clearance if selected?" name="nbi_clearance" />

        <label className={labelClass}>
          <span>How did you hear about us? {optional}</span>
          <input type="text" name="heard_from" placeholder="e.g. a Facebook group, your school" className={inputClass} />
        </label>
        <label className={labelClass}>
          <span>Referred by {optional}</span>
          <input type="text" name="referred_by" className={inputClass} />
        </label>
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-rc-body">
        <input type="checkbox" name="consent" required className="mt-0.5 h-5 w-5 shrink-0 accent-rc-amber" />
        <span>
          {copy.consent} See our{" "}
          <Link href="/privacy" className="text-rc-amber-text underline underline-offset-4">
            privacy policy
          </Link>
          .
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? "Sending…" : copy.button}
        </Button>
        <p className="text-xs text-rc-muted">Protected by reCAPTCHA.</p>
      </div>

      <div id="apply-status" role="status" aria-live="polite">
        {status === "success" && (
          <p className="border border-dashed border-rc-rule bg-rc-cream p-5 text-[15px] leading-relaxed">{copy.success}</p>
        )}
        {status === "error" && (
          <p className="border border-dashed border-rc-amber bg-rc-cream p-5 text-[15px] leading-relaxed">
            Your application wasn&apos;t sent. Please try again, or email{" "}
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
