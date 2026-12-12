import type { YearContent } from "../YearContent";
import { content2014 } from "./Year2014";
import { content2015 } from "./Year2015";
import { content2016 } from "./Year2016";
import { content2017 } from "./Year2017";
import { content2018 } from "./Year2018";
import { content2019 } from "./Year2019";
import { content2020 } from "./Year2020";
import { content2021 } from "./Year2021";
import { content2022 } from "./Year2022";
import { content2023 } from "./Year2023";
import { content2024 } from "./Year2024";
import { content2025 } from "./Year2025";
import { content2026 } from "./Year2026";
import { content2027 } from "./Year2027";

// Per-year prose, keyed by year. The route looks up the module by year number.
export const contentByYear: Record<number, YearContent> = {
  2014: content2014,
  2015: content2015,
  2016: content2016,
  2017: content2017,
  2018: content2018,
  2019: content2019,
  2020: content2020,
  2021: content2021,
  2022: content2022,
  2023: content2023,
  2024: content2024,
  2025: content2025,
  2026: content2026,
  2027: content2027,
};

// The years whose winners live as ranked prose on the year page rather than a
// separate winners page. Identified by a results section in the content, not a
// hardcoded list: the two ranked prose-only editions (2014, 2020) are the only
// ones with no winners file and a results section. The nav dropdown links these
// to the year-page #results anchor.
export const rankedResultYears: ReadonlySet<number> = new Set(
  Object.entries(contentByYear)
    .filter(([, content]) => Boolean(content.results))
    .map(([year]) => Number(year)),
);
