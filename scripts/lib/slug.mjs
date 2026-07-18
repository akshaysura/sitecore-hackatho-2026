// Stable, lowercase, hyphenated slug. The anchor target, image filename, and
// the winners join key. Uniqueness is enforced per year by the caller.
export function slugify(name) {
  return name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "") // strip accents
    .toLowerCase()
    .replace(/['’.]/g, "") // drop apostrophes and dots so "Santa's" -> "santas"
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function uniqueSlug(name, taken) {
  const base = slugify(name) || "team";
  let slug = base;
  let n = 2;
  while (taken.has(slug)) slug = `${base}-${n++}`;
  taken.add(slug);
  return slug;
}
