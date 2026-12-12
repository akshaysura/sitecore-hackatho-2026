# Starting a new edition

The site is built so a new edition is almost turnkey: routes, the nav, the
sitemap, the About history, and the structured data all derive from the data
files. Most of the work is three files and one config flip. This is the
procedure, with the traps that are not obvious.

## The shape of a year

An edition moves through three states, all driven by `data/site.json`:

1. Pre. Registration is open. `phase` is `pre` and `currentYear` is the new
   year. The year page shows the JotForm and a countdown, and the home page
   shows its pre branch. The roster is empty, then fills.
2. The 24-hour window. Teams are added by appending to the `teams` array in
   `data/years/{year}.json`. No page edit. They appear on the roster as they
   land.
3. Post. The event is over. `phase` flips back to `post`. Winners and any photo
   or submission-video links are added. The year becomes part of the permanent
   record and the About history counts it.

Phase is committed config. Never compute it from dates, never read it from an
env var. A static export cannot flip itself; the repository is the source of
truth for what production shows.

## To open a new edition (pre)

Do these on a branch, one commit each, and let the reviewer check it.

1. `data/years/{year}.json`. Copy the previous year and change:
   - `year` and `edition` (`edition` is the previous edition plus one; 2014 is
     1).
   - The four timestamps, ISO 8601 with an explicit offset. The event runs on
     EST for a global audience. Check the US daylight-saving boundary: DST
     begins the second Sunday of March, so an early-March event is still EST
     (`-05:00`); a date on or after that Sunday is EDT (`-04:00`). Confirm each
     weekday too.
     - `signupDeadline`: the Friday 6 PM EST sign-up cutoff.
     - `startsAt`: the Friday 8 PM EST start.
     - `endsAt`: the Saturday 8 PM EST end, 24 hours later.
     - `themeAnnouncedAt`: one hour before `startsAt`. The theme drops shortly
       before the clock starts, never at the start.
   - `registrationFormUrl`: the new JotForm embed URL for this year.
   - `links.photos` and `links.submissionVideos`: null until they exist.
   - `teams` and `judges`: empty arrays.
   - Do not add `submissionCount`. It is absent, not null, until there is a
     count.
2. `components/year/content/Year{year}.tsx`. Copy the previous year's module and
   update the badge (`March {year}`), the title, and every date in the intro so
   it matches the JSON exactly. Keep Deliverables and Prizes unless they really
   change. Omit `build`, `results`, and `faqs`: the theme is secret so there is
   no build section, a normal year is not ranked so there is no results section,
   and omitting `faqs` falls back to the shared participation FAQ. Register the
   module in `components/year/content/index.ts`, in year order.
3. `data/site.json`. Set `currentYear` to the new year and `phase` to `pre`. One
   line each. This is the pivot that makes the edition live.
4. CLAUDE.md edition count. A human updates the "facts that must not drift"
   section to the new edition number. The rule files are not self-edited
   (Constitution Rule 7), so this change goes through a human.

That is the whole opening. Everything below happens on its own.

## What happens automatically

Once the three files and the flip are in, the derive-from-data wiring does the
rest. Do not hand-maintain any of it:

- The route `/sitecore-hackathon-{year}/` and its sitemap entry.
- The header edition dropdown and the 404 edition list (`buildEditions`).
- The registration form and the hero countdown, which `YearPage` shows only
  when the edition is current and pre (`showRegistration`).
- The home pre branch (hero, countdown, register call to action). Its stats read
  the latest completed year, so during pre they show last year's numbers.
- The empty-roster state: `YearStats` shows 24 Hours and 3 Per team instead of
  "0 Teams", and the roster keeps its heading and `id="teams"` with a short "No
  teams yet" line instead of an empty grid. Both trigger only at a zero roster.
- The About history, which counts an edition only once it has run
  (`editionHasRun`: an earlier year, or the current year once `phase` is post).
  The upcoming edition stays out until it wraps, so the edition count does not
  jump the moment the data file lands.
- The structured data, which marks an edition that has not run as
  `EventScheduled` and describes it in forward-looking words, never "N teams
  built".
- The year-page meta description, which drops its closing "Meet the teams and
  the judges." while the roster is empty and brings it back with the first
  team.

## As teams register

Add each team as an append to the `teams` array in `data/years/{year}.json`.
Never move team data into the page. Each team needs a unique, lowercase,
hyphenated `slug` (it is the anchor, the image filename, and the winners join
key), one to three members, `countries` that match `data/countries.json`
exactly (stop and ask before adding a new spelling), and a `logo` path that
resolves to a real file or null for the hexagon fallback. `description` and
`videoUrls` (an array) are optional and sparse; add them only where the source
has them, never as empty placeholders or empty arrays.

## To close an edition (post)

1. `data/site.json`: set `phase` to `post`. `currentYear` stays until the next
   edition opens.
2. Add the winners file and any photo or submission-video links. Winners are
   named per category, with no overall rank, for every edition since 2015
   except 2020. Never map a rank onto a category.

## Traps worth knowing

- A new `data/years` file leaks into everything that reads all years
  (`listYearNumbers`): the route, the nav, the sitemap, the 404 list, and the
  About aggregate. When starting a year, account for every one of those, not just
  the year page.
- "Has run" is a flag, not a team count. An edition fills its roster while still
  upcoming, so whether it counts as history and whether it is described in the
  past tense is read from `phase` and `currentYear`, not from `teams.length`.
  Only the empty-roster page state (`YearStats`, `TeamRoster`) and the meta
  description's closing clause are keyed on the roster being empty.
- The registration iframe (`RegistrationForm`) is sized by the
  `year-register-frame` CSS class (a 720px minimum height) and does not load
  JotForm's resize script. In 2027 the form was taller than that and scrolled
  inside the frame. A fixed taller height is a guess at the provider's form
  length; adding the resize script is a new external dependency, so raise it
  first.
- Dates and daylight saving: re-check the offset and the weekday every year.
- No-regression: the shared components serve every edition at once. Any change to
  them must leave every past edition byte-identical. Build before and after and
  diff the extracted blocks; do not eyeball.
- The dash rule, the no-invented-facts rule, and the voice apply to every word,
  the new intro included: 24 hours, max three per team, the theme an hour ahead,
  counts computed from the roster.
