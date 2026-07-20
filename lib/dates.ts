// Year-page date formatting. The event runs on EST for a global audience, and
// the data stores ISO 8601 with explicit offsets. Formatting is pinned to
// America/New_York so a build machine in any timezone renders the same EST
// wall-clock the source intends.
const EST = "America/New_York";

const dayFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: EST,
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: EST,
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});

/** "Fri, Mar 3, 2017, 8:00 PM EST" from an ISO string, or null when absent. */
export function formatEst(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return `${dayFormat.format(date)}, ${timeFormat.format(date)}`;
}
