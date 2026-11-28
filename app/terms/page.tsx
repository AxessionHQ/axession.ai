import { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

// Copy: content/legal.ts. Needs Philippine counsel review and the registered entity details before launch.
export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: `${terms.title} | Axession`,
  description: terms.description,
});

export default function Terms() {
  return <LegalPage doc={terms} path="/terms" />;
}
