import { Metadata } from "next";
import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/homepage/Hero";
import KeywordBand from "@/components/homepage/KeywordBand";
import Thesis from "@/components/homepage/Thesis";
import Pillars from "@/components/homepage/Pillars";
import Sectors from "@/components/homepage/Sectors";
import Why from "@/components/homepage/Why";
import OperatorsBand from "@/components/homepage/OperatorsBand";
import ContactSection from "@/components/homepage/ContactSection";
import JsonLd from "@/components/seo/JsonLd";
import { homepageGraph } from "@/lib/schema";
import { SOCIAL_IMAGE } from "@/content/site";

// Homepage metadata (technical-specs/59-landing-page-v2 task 14, mission/vision 2026-11-28). No prices in any of it.
const HOME_DESCRIPTION =
  "Real work done by skilled people, captured with consent, for robots to learn: data, simulation, training and supervision, starting with hotels, warehouses and logistics.";
const HOME_HEADLINE = "We teach machines real work.";

export const metadata: Metadata = {
  // "absolute" skips the root "%s | Rancada" template, since the title already ends with the brand.
  title: {
    absolute: "Rancada: we teach machines real work",
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "physical AI data",
    "robot training data",
    "hospitality robotics",
    "warehouse robotics data",
    "teleoperation",
    "robot remote supervision",
    "egocentric data",
    "hand tracking data",
    "real-to-sim scans",
    "robotics pilot site",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_HEADLINE,
    description: HOME_DESCRIPTION,
    type: "website",
    locale: "en_PH",
    url: "https://rancada.com/",
    siteName: "Rancada",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_HEADLINE,
    description: HOME_DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
};

export const dynamic = "force-static";

export default async function Home() {
  return (
    <>
      <ScrollUp />
      <JsonLd data={homepageGraph()} />
      <Hero />
      <KeywordBand />
      <Thesis />
      <Pillars />
      <Why />
      <Sectors />
      <OperatorsBand />
      <ContactSection simple />
    </>
  );
}
