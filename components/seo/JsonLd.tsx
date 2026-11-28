/**
 * Renders a JSON-LD structured data block. Server component: the markup is in the static HTML.
 */
export default function JsonLd({ data }: { data: object }) {
  // Escape "<" so no string in the data can close the script tag early.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
