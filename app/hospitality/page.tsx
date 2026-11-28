import { Metadata } from "next";
import SectorPageLayout from "@/components/sectors/SectorPageLayout";
import { hero, examples, faqQuestions } from "@/content/hospitality";

/**
 * /hospitality: the Hospitality sector page (technical-specs/59-landing-page-v2 task 14, R3). New page, same
 * template as /warehouses.
 */
export const metadata: Metadata = {
  title: { absolute: "Hospitality Robot Training Data | Rancada" },
  description: hero.underline,
  alternates: { canonical: "/hospitality" },
  openGraph: {
    title: hero.headline,
    description: hero.underline,
    type: "website",
    url: "https://rancada.com/hospitality",
    siteName: "Rancada",
  },
};

export default function HospitalityPage() {
  return <SectorPageLayout hero={hero} examples={examples} faqQuestions={faqQuestions} />;
}
