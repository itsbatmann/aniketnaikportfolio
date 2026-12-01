/**
 * Server-rendered JSON-LD, so a crawler gets it without running JavaScript.
 * `<` is escaped as recommended by the Next.js JSON-LD guide, which keeps the
 * script tag safe even if the data ever stops being a static literal.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
