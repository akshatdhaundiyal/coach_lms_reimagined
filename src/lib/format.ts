// Deterministic date helpers. Everything is pinned to IST so the server render and the
// client render always agree (no hydration drift) and "today" means the campus's today.

const TZ = "Asia/Kolkata";

const keyFmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ });
const dayMonthFmt = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "numeric", month: "short" });
const weekdayFmt = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "short" });
const dayNumFmt = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "2-digit" });
const longFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: TZ,
  weekday: "long",
  day: "numeric",
  month: "long",
});

type DateInput = Date | string | number;

const toDate = (d: DateInput) => (d instanceof Date ? d : new Date(d));

/** YYYY-MM-DD in IST. */
export const dayKey = (d: DateInput) => keyFmt.format(toDate(d));
/** "6 Dec" */
export const fmtDayMonth = (d: DateInput) => dayMonthFmt.format(toDate(d));
/** "Sun" */
export const fmtWeekday = (d: DateInput) => weekdayFmt.format(toDate(d));
/** "06" */
export const fmtDayNum = (d: DateInput) => dayNumFmt.format(toDate(d));
/** "Sunday, 6 December" */
export const fmtLong = (d: DateInput) => longFmt.format(toDate(d));

/** Whole IST calendar days from `from` to `to` (negative when `to` is earlier). */
export function daysBetween(from: DateInput, to: DateInput) {
  const a = Date.parse(dayKey(from));
  const b = Date.parse(dayKey(to));
  return Math.round((b - a) / 86_400_000);
}

/** Plain-language deadline: "Overdue by 2 days", "Due today", "Due tomorrow", "Due in 5 days". */
export function dueLabel(due: DateInput, now: DateInput) {
  const diff = daysBetween(now, due);
  if (diff < 0) return `Overdue by ${-diff} ${-diff === 1 ? "day" : "days"}`;
  if (diff === 0) return "Due today";
  if (diff === 1) return "Due tomorrow";
  if (diff < 7) return `Due in ${diff} days`;
  return `Due ${fmtDayMonth(due)}`;
}

/** "HH:MM" string -> minutes since midnight. */
export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + (m || 0);
};

/** Current IST minutes since midnight. */
export function istMinutes(now: DateInput) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(toDate(now));
  return toMinutes(parts);
}
