import type { MetadataRoute } from "next";
import { SHORT_DEFINITION } from "@/content/site";

// Web app manifest. Converted from app/manifest.json, which Next 13.5 can't build as a metadata route.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Axession: We teach machines real work",
    short_name: "Axession",
    description: SHORT_DEFINITION,
    id: "/",
    start_url: "/",
    scope: "/",
    lang: "en",
    icons: [
      { src: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    theme_color: "#0e0a06",
    background_color: "#0e0a06",
    display: "standalone",
  };
}
