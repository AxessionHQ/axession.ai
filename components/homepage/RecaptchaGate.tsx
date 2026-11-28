"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

/**
 * Loads the reCAPTCHA script only when the audit form is about to scroll into view (technical-specs/54 task 09).
 * Before that, the form renders without the provider, so the script isn't on every page. The form is in view well
 * before anyone can submit it, so the provider is in place before a submission.
 *
 * With no site key configured, the children render as they are and the form reports that reCAPTCHA isn't ready.
 */
export default function RecaptchaGate({ children }: { children: ReactNode }) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!siteKey) {
      console.warn("reCAPTCHA site key not configured. The contact form will not have CAPTCHA protection.");
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [siteKey]);

  if (!siteKey) return <>{children}</>;

  return (
    <div ref={ref}>
      {ready ? (
        <GoogleReCaptchaProvider reCaptchaKey={siteKey} scriptProps={{ async: true, defer: true, appendTo: "head" }}>
          {children}
        </GoogleReCaptchaProvider>
      ) : (
        children
      )}
    </div>
  );
}
