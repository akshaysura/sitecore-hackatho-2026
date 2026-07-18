// One-shot: pull every source page into scratch/html so parsing works offline.
import { cachedHtml } from "./lib/fetch.mjs";
import { YEAR_PAGES, WINNERS_PAGES, SUBMISSION_PAGES } from "./lib/pages.mjs";

const all = [
  ...Object.values(YEAR_PAGES),
  ...Object.values(WINNERS_PAGES),
  ...Object.values(SUBMISSION_PAGES),
];

for (const urlPath of all) {
  try {
    const html = await cachedHtml(urlPath);
    console.warn(`ok   ${urlPath}  (${html.length} bytes)`);
  } catch (err) {
    console.error(`FAIL ${urlPath}  ${err.message}`);
  }
}
