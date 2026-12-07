import { jsonLdGraph } from "@/lib/seo";

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLdGraph()).replace(/</g, "\\u003c"),
      }}
    />
  );
}
