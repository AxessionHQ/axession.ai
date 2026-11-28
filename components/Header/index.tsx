"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { sendGAEvent } from "@next/third-parties/google";
import { useEffect, useState } from "react";
import Button from "@/components/site/Button";
import menuData from "./menuData";

const CTA_LABEL = "Talk to us";
const CTA_HREF = "/#contact";

const Header = () => {
  const pathName = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  // Transparent while the page is at the top; solid once it scrolls.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHomePage = pathName === "/" || pathName === "";
  // The transparent-over-hero look only works where the hero is light (the homepage's cream-gradient hero image).
  // Sub-pages with a night-toned hero (e.g. /partners) sit a rc-gold nav directly on rc-night otherwise, at a
  // 2.48:1 contrast ratio — so every non-homepage route gets the solid bar immediately, not just after scrolling.
  const solid = scrolled || !isHomePage;

  // Close the mobile menu when the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathName]);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const trackCta = (location: string) => {
    sendGAEvent("event", "cta_audit_click", { value: location });
  };

  const handleHashNavigation = (e: React.MouseEvent<HTMLElement>, href: string) => {
    if (!href.includes("#")) return;
    const [path, hash] = href.split("#");
    e.preventDefault();

    const scrollToSection = () => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (pathName === path || (path === "/" && isHomePage)) {
      scrollToSection();
      return;
    }
    // Other pages: navigate to the homepage first, then scroll once it has rendered.
    router.push(href);
    setTimeout(scrollToSection, 100);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-rc-rule bg-rc-cream" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-gutter">
        {/* Logo: the amber mark (public/images/logo/logo-amber.svg) with AXESSSION set in Inter, all capitals, with wide
            letter-spacing, in white to match the previous wordmark. The link carries the label. */}
        <Link href="/" aria-label="Axession home" className="flex items-center gap-3 py-5">
          <Image src="/images/logo/logo-amber.svg" alt="" width={26} height={26} priority />
          <span aria-hidden="true" className="font-sans text-lg font-medium uppercase leading-none tracking-[0.3em] text-white">
            Axession
          </span>
        </Link>

        {/* Desktop navigation. Shown from xl so the five links and the CTA fit without wrapping. */}
        <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
          <ul className="flex items-center gap-8">
            {menuData.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.path ?? "#"}
                  onClick={(e) => handleHashNavigation(e, item.path ?? "#")}
                  className="text-sm text-rc-gold transition-colors hover:text-rc-amber-text"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <Button
            size="md"
            href={CTA_HREF}
            onClick={(e) => {
              trackCta("header");
              handleHashNavigation(e, CTA_HREF);
            }}
          >
            {CTA_LABEL}
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="-mr-3 flex h-11 w-11 items-center justify-center xl:hidden"
        >
          <span aria-hidden="true" className="flex h-5 w-6 flex-col justify-between">
            <span
              className={`h-0.5 w-full bg-rc-gold transition-transform duration-300 ${
                menuOpen ? "translate-y-[9px] rotate-45" : ""
              }`}
            />
            <span className={`h-0.5 w-full bg-rc-gold transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span
              className={`h-0.5 w-full bg-rc-gold transition-transform duration-300 ${
                menuOpen ? "-translate-y-[9px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu. Rendered only when open, so closed links are not in the tab order. */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-rc-rule bg-rc-cream xl:hidden"
        >
          <div className="mx-auto max-w-page px-gutter py-8">
            <ul className="space-y-1">
              {menuData.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.path ?? "#"}
                    onClick={(e) => {
                      setMenuOpen(false);
                      handleHashNavigation(e, item.path ?? "#");
                    }}
                    className="flex min-h-[44px] items-center text-base text-rc-gold transition-colors hover:text-rc-amber-text"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                size="lg"
                href={CTA_HREF}
                className="w-full"
                onClick={(e) => {
                  setMenuOpen(false);
                  trackCta("header_mobile");
                  handleHashNavigation(e, CTA_HREF);
                }}
              >
                {CTA_LABEL}
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
