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
import { pageMetadata } from "@/lib/metadata";

// Homepage metadata, built on the mission line. No prices in any of it.
// Previous homepage description (capability-first, replaced 2026-11-30 by the hybrid positioning decision):
// const HOME_DESCRIPTION =
//   "Real work done by skilled people, captured with consent, for robots to learn: data, simulation, training and supervision, starting with hotels, warehouses and logistics.";
const HOME_DESCRIPTION =
  "Demonstrations, evaluations and remote operation for your robots, by skilled hospitality and warehouse professionals, delivered as training-ready data. Starting in the Philippines.";
const HOME_HEADLINE = "We teach machines real work.";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/",
    title: "Axession: We teach machines real work",
    socialTitle: HOME_HEADLINE,
    description: HOME_DESCRIPTION,
  }),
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
    "Philippines",
  ],
};

export const dynamic = "force-static";

export default async function Home() {
  return (
    <>
      <ScrollUp />
      <JsonLd data={homepageGraph({ description: HOME_DESCRIPTION })} />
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
