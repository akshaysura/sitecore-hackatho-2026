// Country canonicalization. Canonical form is the SHORT form the site has shown
// for a decade (USA, UK, UAE), because TeamCard renders countries in a narrow
// grid where long forms wrap. One spelling per country, forever.
//
// VARIANTS maps a normalized raw token (lowercased, dots removed, collapsed
// whitespace) to its canonical name. Anything not in VARIANTS is left
// UNRESOLVED and reported, never guessed. See CLAUDE.md data rules.
//
// Macedonia note: the country renamed itself to North Macedonia in February
// 2019. This is a real name change, not a spelling variant, so both names are
// canonical: pre-2019 editions use "Macedonia" (the site's 2017 teams did),
// 2019-onward editions use "North Macedonia". The "one spelling per country"
// rule is about USA vs U.S.A., not about a country that actually changed name.

const CANONICAL = [
  "Argentina",
  "Australia",
  "Belarus",
  "Belgium",
  "Benin",
  "Brazil",
  "Canada",
  "Colombia",
  "Costa Rica",
  "Cuba",
  "Denmark",
  "Ecuador",
  "Egypt",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "India",
  "Indonesia",
  "Iran",
  "Ireland",
  "Jordan",
  "Kyrgyzstan",
  "Luxembourg",
  "Macedonia",
  "Malaysia",
  "Mauritius",
  "Mexico",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "North Macedonia",
  "Pakistan",
  "Palestine",
  "Peru",
  "Poland",
  "Portugal",
  "Romania",
  "Russia",
  "Saudi Arabia",
  "Serbia",
  "Singapore",
  "Spain",
  "Sri Lanka",
  "Sweden",
  "Switzerland",
  "Turkey",
  "UAE",
  "UK",
  "Ukraine",
  "USA",
  "Vietnam",
];

const norm = (s) =>
  s
    .replace(/&amp;/g, "&")
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, " ")
    .trim();

// Start with identity for every canonical name, then add the messy variants.
const VARIANTS = {};
for (const c of CANONICAL) VARIANTS[norm(c)] = c;
Object.assign(VARIANTS, {
  brasil: "Brazil",
  "the netherlands": "Netherlands",
  "united kingdom": "UK",
  uk: "UK",
  "united states": "USA",
  usa: "USA",
  "united arab emirates": "UAE",
  uae: "UAE",
  perú: "Peru",
  // Dubai is a city in the UAE; the field is countries, so map it.
  dubai: "UAE",
  // Truncation on the 2020 site; the team (Noesis) is a Portuguese company.
  portuga: "Portugal",
});

const SPLIT = /\s*(?:,|\/|\+|&amp;|&|\band\b)\s*/i;

/**
 * Normalize a raw country cell into canonical names plus any unresolved tokens.
 * @param {string} rawCell
 * @param {object} ctx  extra fields (year, team) attached to each unresolved item
 */
export function normalizeCountries(rawCell, ctx = {}) {
  const countries = [];
  const unresolved = [];
  const parts = rawCell
    .replace(/&amp;/g, "&")
    .split(SPLIT)
    .map((p) => p.trim())
    .filter(Boolean);
  for (const part of parts) {
    const canon = VARIANTS[norm(part)];
    if (canon) {
      if (!countries.includes(canon)) countries.push(canon);
    } else {
      unresolved.push({ ...ctx, rawCell, token: part });
    }
  }
  return { countries, unresolved };
}

export function canonicalList(used) {
  return [...used].sort((a, z) => a.localeCompare(z));
}
