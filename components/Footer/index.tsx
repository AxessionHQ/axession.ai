import Image from "next/image";
import Link from "next/link";
import TrackedLink from "./TrackedLink";
import { TAGLINE, LINKEDIN_URL } from "@/content/site";

/**
 * Footer (technical-specs/59-landing-page-v2 task 03, design §4). Night tone. One link list: the two audience
 * sub-pages, the legal pages and LinkedIn. Server-rendered; the one client piece is the LinkedIn link, which sends
 * its analytics event (TrackedLink).
 */
const links = [
  { label: "Warehouses & logistics", href: "/warehouses" },
  { label: "Hospitality", href: "/hospitality" },
  { label: "Partners", href: "/partners" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const linkClass = "inline-flex min-h-[44px] items-center text-sm text-rc-paper/75 transition-colors duration-300 hover:text-white";

const Footer = () => {
  return (
    <footer className="rc-night bg-rc-night py-16 text-rc-paper md:py-20">
      <div className="mx-auto max-w-page px-gutter">
        <div className="mb-14 flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <Link href="/" aria-label="Rancada home" className="inline-flex">
              {/* Logo with white text: public/images/logo/RANCADA-header-white.svg */}
              <Image src="/images/logo/RANCADA-header-white.svg" alt="" width={150} height={26} />
            </Link>
            {/* A separate, visible span: an aria-label on the link above can't also contain this text without
                repeating it, which would fail the "label in name" rule for assistive tech. */}
            <p className="mt-1 text-[12px] tracking-[0.08em] text-rc-paper/70">{TAGLINE}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <TrackedLink href={LINKEDIN_URL} eventValue="Footer - LinkedIn" className={linkClass}>
                  LinkedIn
                </TrackedLink>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-white/15 pt-8">
          <p className="text-sm text-rc-paper/60">© {new Date().getFullYear()} Rancada, Inc.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
