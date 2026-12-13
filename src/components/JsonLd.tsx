/**
 * Renders schema.org JSON-LD inline in the page.
 *
 * A server component on purpose: the old StructuredData helper used
 * `next/head`, which the App Router ignores, so none of its markup ever
 * reached the HTML. An inline <script> is where Google reads it from.
 *
 * `<` is escaped so a string in the data cannot close the script tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
