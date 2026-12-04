// A subscribable calendar of shows (iCalendar). Each show is an all-day event.
import { getCollection } from "astro:content";

const escape = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
const compact = (day: string) => day.replaceAll("-", "");
const nextDay = (day: string) => {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

export async function GET() {
  const shows = await getCollection("shows");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const events = shows.map(({ id, data }) =>
    [
      "BEGIN:VEVENT",
      `UID:${id}@nickharris.me`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(data.date)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(data.date))}`,
      `SUMMARY:${escape(`${data.band} at ${data.venue}`)}`,
      `LOCATION:${escape(`${data.venue}, ${data.city}`)}`,
      ...(data.link ? [`URL:${data.link}`] : []),
      "END:VEVENT",
    ].join("\r\n"),
  );
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//nickharris.me//shows//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:Nick Harris shows",
    ...events,
    "END:VCALENDAR",
    "",
  ].join("\r\n");
  return new Response(body, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
}
