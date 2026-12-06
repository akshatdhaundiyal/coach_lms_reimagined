import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { CoachIcon } from "@/components/ui/CoachIcon";
import { dayKey, daysBetween, fmtWeekday, istMinutes, toMinutes } from "@/lib/format";

interface EventItem {
  id: string;
  title: string;
  category: string;
  date: Date | string;
  startTime: string;
  endTime: string;
  location: string | null;
  courseCode: string | null;
  weightagePct: number | null;
}

/** First event that has not finished yet (today's remaining, then later days). */
export function pickNextEvent(events: EventItem[], nowIso: string) {
  const mins = istMinutes(nowIso);
  const today = dayKey(nowIso);
  return events.find((e) => {
    const k = dayKey(e.date);
    if (k > today) return true;
    return k === today && toMinutes(e.endTime) > mins;
  });
}

function whenLabel(ev: EventItem, nowIso: string) {
  const diffDays = daysBetween(nowIso, ev.date);
  if (diffDays > 1) return `${fmtWeekday(ev.date)}`;
  if (diffDays === 1) return "Tomorrow";
  const mins = istMinutes(nowIso);
  const start = toMinutes(ev.startTime);
  if (mins >= start) return "Happening now";
  const wait = start - mins;
  if (wait < 60) return `Starts in ${wait} min`;
  const h = Math.floor(wait / 60);
  const m = wait % 60;
  return `Starts in ${h}h${m ? ` ${m}m` : ""}`;
}

export function NextUpHero({
  events,
  nowIso,
  attendancePct,
  points,
  fraternity,
}: {
  events: EventItem[];
  nowIso: string;
  attendancePct: number;
  points: number;
  fraternity: string;
}) {
  const next = pickNextEvent(events, nowIso);
  const live = next ? whenLabel(next, nowIso) === "Happening now" : false;

  return (
    <section className="rise-in rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-raised)] lg:p-6">
      {next ? (
        <>
          <div className="flex flex-wrap items-center gap-2 text-[length:var(--text-sm)]">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold ${
                live
                  ? "bg-[var(--accent-primary)] text-[var(--accent-ink)]"
                  : "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {whenLabel(next, nowIso)}
            </span>
            {next.courseCode && (
              <span className="text-[var(--text-secondary)]">{next.courseCode}</span>
            )}
            {next.weightagePct ? (
              <span className="text-[var(--text-secondary)]">· {next.weightagePct}% of grade</span>
            ) : null}
          </div>

          <h1 className="mt-3 max-w-2xl text-[length:var(--text-xl)] font-semibold leading-tight">
            {next.title}
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            <span className="tnum inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden /> {next.startTime} – {next.endTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden /> {next.location ?? "Venue to be announced"}
            </span>
          </div>

          {next.courseCode && (
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href={`/courses/${next.courseCode}`}
                className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent-primary)] px-4 py-2 text-[length:var(--text-sm)] font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                Open course <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/courses/${next.courseCode}?tab=resources`}
                className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-strong)] px-4 py-2 text-[length:var(--text-sm)] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)]"
              >
                <CoachIcon name="resources" className="h-4 w-4" /> Pre-read
              </Link>
            </div>
          )}
        </>
      ) : (
        <div>
          <h1 className="text-[length:var(--text-xl)] font-semibold">You&apos;re clear for now</h1>
          <p className="mt-1 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            No more classes or events on the calendar. Use the time to clear your to-do list.
          </p>
        </div>
      )}

      <dl className="tnum mt-5 flex flex-wrap gap-x-8 gap-y-2 border-t border-[var(--border-subtle)] pt-4 text-[length:var(--text-sm)]">
        <div className="flex items-baseline gap-2">
          <dt className="text-[var(--text-muted)]">Attendance</dt>
          <dd className="font-semibold">{attendancePct}%</dd>
        </div>
        <div className="flex items-baseline gap-2">
          <dt className="text-[var(--text-muted)]">{fraternity} points</dt>
          <dd className="font-semibold text-[var(--accent-primary)]">{points}</dd>
        </div>
      </dl>
    </section>
  );
}
