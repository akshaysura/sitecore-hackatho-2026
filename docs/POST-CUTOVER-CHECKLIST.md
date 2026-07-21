# Post-cutover checklist

Checks that can only be run once production DNS points at this build, not before.
Until cutover, `canonical`, `og:url`, `og:image`, and the sitemap all reference
`https://sitecorehackathon.org`, which still serves WordPress, so these are
deliberately deferred rather than staging findings.

## Structured data (JSON-LD)

- [ ] Run Google's Rich Results Test against the live URL for each of the three
      page types. It needs the real domain and cannot run on localhost or a
      preview URL, so this is the final proof that Google actually parses and
      accepts the schema. Build-time `JSON.parse` proves the JSON is valid, not
      that Google accepts it.
  - [ ] Year page, e.g. `/sitecore-hackathon-2017/` — expect Organization,
        WebSite, Event, FAQPage, BreadcrumbList; Event eligible with dates and
        online attendance mode.
  - [ ] 2014 outlier `/first-ever-sitecore-hackathon/` — expect FAQPage and
        BreadcrumbList and NO Event (null start date, no fabricated date).
  - [ ] Current winners page `/sitecore-hackathon-2026-winning-teams/` — expect
        BreadcrumbList and FAQPage; a past winners page (e.g. 2024) should show
        BreadcrumbList and NO FAQPage.

## SEO / social assets

- [ ] `og:image` (`/brand/badge-hexagon-2020.png`) resolves (it 404s on the
      pre-cutover WordPress origin; should serve from this build after cutover).
- [ ] `canonical`, `og:url`, and the sitemap URLs now resolve to this build.
- [ ] Submit `sitemap.xml` in Google Search Console and confirm the 30 canonical
      routes are discovered.
