type JsonLdProps = {
  /** One or more schema.org objects (each with @type). Wrapped in a single
   *  @context/@graph block so a page can carry several schemas in one script. */
  graph: object[];
};

// Renders structured data as a build-time <script>. The site is a static export,
// so this HTML ships in the prerendered file, no request-time render. The "<"
// escape stops any stray sequence in the data from closing the script early.
export function JsonLd({ graph }: JsonLdProps) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
