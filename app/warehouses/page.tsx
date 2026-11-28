import { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import SectorPageLayout from "@/components/sectors/SectorPageLayout";
import { hero, examples, faqQuestions } from "@/content/warehouses";

/**
 * /warehouses: the Warehouse & logistics sector page. Same template as /hospitality (SectorPageLayout).
 */
export const metadata: Metadata = pageMetadata({
  path: "/warehouses",
  title: "Warehouse & Logistics Robot Training Data | Axession",
  socialTitle: hero.headline,
  description: hero.underline,
});

export default function WarehousesPage() {
  return <SectorPageLayout path="/warehouses" pageName="Warehouse & logistics robot training data" hero={hero} examples={examples} faqQuestions={faqQuestions} />;
}
