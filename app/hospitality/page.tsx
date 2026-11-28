import { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import SectorPageLayout from "@/components/sectors/SectorPageLayout";
import { hero, examples, faqQuestions } from "@/content/hospitality";

/**
 * /hospitality: the Hospitality sector page. Same template as /warehouses (SectorPageLayout).
 */
export const metadata: Metadata = pageMetadata({
  path: "/hospitality",
  title: "Hospitality Robot Training Data | Axession",
  socialTitle: hero.headline,
  description: hero.underline,
});

export default function HospitalityPage() {
  return <SectorPageLayout path="/hospitality" pageName="Hospitality robot training data" hero={hero} examples={examples} faqQuestions={faqQuestions} />;
}
