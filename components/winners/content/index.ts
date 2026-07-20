import type { WinnersContent } from "../WinnersContent";
import { winners2015 } from "./Winners2015";
import { winners2016 } from "./Winners2016";
import { winners2017 } from "./Winners2017";
import { winners2018 } from "./Winners2018";
import { winners2019 } from "./Winners2019";
import { winners2021 } from "./Winners2021";
import { winners2022 } from "./Winners2022";
import { winners2023 } from "./Winners2023";
import { winners2024 } from "./Winners2024";
import { winners2025 } from "./Winners2025";
import { winners2026 } from "./Winners2026";

// Winners-page prose, keyed by year. Only the 11 award years (no 2014, no 2020).
export const winnersContentByYear: Record<number, WinnersContent> = {
  2015: winners2015,
  2016: winners2016,
  2017: winners2017,
  2018: winners2018,
  2019: winners2019,
  2021: winners2021,
  2022: winners2022,
  2023: winners2023,
  2024: winners2024,
  2025: winners2025,
  2026: winners2026,
};
