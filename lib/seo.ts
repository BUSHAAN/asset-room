import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const noIndexRobots: Metadata["robots"] = {
  index: false,
  follow: false,
};

export function jsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Asset Room",
        url: SITE_URL,
        description: "A curated library of design and development resources.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Asset Room",
        url: SITE_URL,
        description: "Discover useful design and development resources.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}
