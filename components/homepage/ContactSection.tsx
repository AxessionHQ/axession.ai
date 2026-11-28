"use client";

import { useEffect, useState } from "react";
import Container from "@/components/site/Container";
import { finalCta, simpleContact } from "@/content/home";
import ContactForm, { type RequestType } from "./ContactForm";
import RecaptchaGate from "./RecaptchaGate";

/** Reads "?as=operator" (query, or inside the hash as "#contact?as=operator") and maps it to an "I'm a…" option. */
function readAudienceFromUrl(): string {
  const fromSearch = new URLSearchParams(window.location.search).get("as");
  const hash = window.location.hash.replace(/^#/, "");
  const fromHash = hash.startsWith("contact?") ? new URLSearchParams(hash.slice("contact?".length)).get("as") : null;
  const key = fromSearch ?? fromHash;
  return (key && simpleContact.presets[key]) || "";
}

const TYPES: RequestType[] = ["partner", "call"];

/** Parses a request type from the URL on load, so a link like /#contact?type=partner lands pre-selected. */
function readTypeFromUrl(fallback: RequestType): RequestType {
  const search = new URLSearchParams(window.location.search).get("type");
  if (search && (TYPES as string[]).includes(search)) return search as RequestType;

  // The hash can carry its own "?type=" (e.g. "#contact?type=floor_check") or a "-<type>" suffix
  // (e.g. "#contact-partner"), since a URL fragment can't hold a second, standard query string.
  const hash = window.location.hash.replace(/^#/, "");
  if (hash.startsWith("contact?")) {
    const type = new URLSearchParams(hash.slice("contact?".length)).get("type");
    if (type && (TYPES as string[]).includes(type)) return type as RequestType;
  }
  if (hash.startsWith("contact-")) {
    const type = hash.slice("contact-".length);
    if ((TYPES as string[]).includes(type)) return type as RequestType;
  }
  return fallback;
}

/**
 * The contact section (#contact, design §3.13). One form for two requests: a partner enquiry (the default: a
 * site, a robotics/AI team, or a training centre) and a 20-minute call. The copy on the left follows the option
 * picked in the form. `defaultType` lets a sub-page (e.g. /partners, /warehouses, /hospitality) preselect its own
 * type when the URL carries none.
 */
export default function ContactSection({
  defaultType = "partner",
  simple = false,
}: {
  defaultType?: RequestType;
  /** Homepage: one short form with "I'm a…" instead of the three request types (task 11). */
  simple?: boolean;
}) {
  const [requestType, setRequestType] = useState<RequestType>(defaultType);
  const [audience, setAudience] = useState("");
  const copy = simple ? simpleContact : finalCta.byType[requestType];

  useEffect(() => {
    if (!simple) setRequestType(readTypeFromUrl(defaultType));
    const applyAudience = () => {
      const preset = readAudienceFromUrl();
      if (preset) setAudience(preset);
      // "#contact?as=operator" matches no element id, so the browser won't scroll to it on its own.
      if (window.location.hash.startsWith("#contact")) document.getElementById("contact")?.scrollIntoView({ block: "start" });
    };
    if (simple) {
      applyAudience();
      // Same-page links ("#contact?as=operator") change only the hash, so listen for it too.
      window.addEventListener("hashchange", applyAudience);
    }
    // A compound hash like "#contact?type=floor_check" has no matching element id, so the browser won't jump to it
    // on its own; scroll there ourselves whenever the hash points at this section.
    if (window.location.hash.replace(/^#/, "").startsWith("contact")) {
      document.getElementById("contact")?.scrollIntoView({ block: "start" });
    }
    // Runs once on mount only; defaultType is an initial value, not something to re-sync on.
    return () => window.removeEventListener("hashchange", applyAudience);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="rc-night scroll-mt-24 bg-rc-night py-24 md:py-32"
    >
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <h2 id="contact-heading" className="font-math mb-6 text-4xl font-normal leading-[1.1] text-rc-paper md:text-[44px]">
              {copy.heading}
            </h2>
            <p className="text-lg font-light leading-relaxed text-rc-paper/85">{copy.body}</p>
          </div>

          <RecaptchaGate>
            <ContactForm requestType={requestType} onRequestTypeChange={setRequestType} simple={simple} audience={audience} />
          </RecaptchaGate>
        </div>
      </Container>
    </section>
  );
}
