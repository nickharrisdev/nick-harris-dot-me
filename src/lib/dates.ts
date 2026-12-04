// Every date on the site is a calendar day in Chicago. Dates are kept as
// YYYY-MM-DD strings and formatted in UTC so no time zone can shift the day.

/** Today's date in Chicago, as YYYY-MM-DD. */
export const todayInChicago = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());

const toUtcNoon = (day: string) => new Date(`${day}T12:00:00Z`);

/** "2026-12-17" → "Thu, Dec 17, 2026" */
export const formatShowDate = (day: string) =>
  toUtcNoon(day).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

/** A post date (a Date at UTC midnight) → "August 21, 2022" */
export const formatPostDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

/** A post date → "2022-08-21", for <time datetime>. */
export const isoDay = (date: Date) => date.toISOString().slice(0, 10);
