import { Metadata } from "next";
import SectorPageLayout from "@/components/sectors/SectorPageLayout";
import { hero, examples, faqQuestions } from "@/content/warehouses";

/**
 * /warehouses: the Warehouse & logistics sector page (technical-specs/59-landing-page-v2 task 14, R2). Repurposed
 * from the Plant Desk / Floor Truth Check wedge page (task 07); that offer is dropped.
 */
export const metadata: Metadata = {
  title: { absolute: "Warehouse & Logistics Robot Training Data | Rancada" },
  description: hero.underline,
  alternates: { canonical: "/warehouses" },
  openGraph: {
    title: hero.headline,
    description: hero.underline,
    type: "website",
    url: "https://rancada.com/warehouses",
    siteName: "Rancada",
  },
};

export default function WarehousesPage() {
  return <SectorPageLayout hero={hero} examples={examples} faqQuestions={faqQuestions} />;
}
