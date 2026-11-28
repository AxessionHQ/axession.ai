import { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

// Copy: content/legal.ts. Needs Philippine counsel review and the registered entity details before launch.
export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: `${privacy.title} | Axession`,
  description: privacy.description,
});

export default function Privacy() {
  return <LegalPage doc={privacy} path="/privacy" />;
}
