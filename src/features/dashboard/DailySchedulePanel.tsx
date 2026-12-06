"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { dayKey, fmtDayNum, fmtLong, fmtWeekday, istMinutes, toMinutes } from "@/lib/format";

interface ScheduleEventItem {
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

export function DailySchedulePanel({
  events,
  nowIso,
}: {
  events: ScheduleEventItem[];
  nowIso: string;
}) {
  const todayKey = dayKey(nowIso);
  const nowMins = istMinutes(nowIso);

  const days = Array.from({ length: 5 }, (_, idx) => {
    // Step in whole days from "now"; format in IST so server and client agree.
    const d = new Date(new Date(nowIso).getTime() + idx * 86_400_000);
    const key = dayKey(d);
    return {
      key,
      date: d,
      count: events.filter((e) => dayKey(e.date) === key).length,
    };
  });

  const [selectedDay, setSelectedDay] = useState(days[0].key);
  const selected = days.find((d) => d.key === selectedDay) ?? days[0];
  const visibleEvents = events
    .filter((e) => dayKey(e.date) === selectedDay)
    .sort((a, b) => toMinutes(a.startTime) - toMinutes(b.startTime));

  return (
    <section className="rise-in rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 lg:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[length:var(--text-base)] font-semibold">
          {selectedDay === todayKey ? "Today" : fmtLong(selected.date)}
        </h2>
        <Link
          href="/schedule"
          className="inline-flex items-center gap-1 text-[length:var(--text-sm)] font-medium text-[var(--accent-primary)] hover:underline"
        >
          Full calendar <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div role="tablist" aria-label="Pick a day" className="mt-3 grid grid-cols-5 gap-2">
        {days.map((d) => {
          const active = d.key === selectedDay;
          return (
            <button
              key={d.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedDay(d.key)}
              className={`flex flex-col items-center rounded-[var(--radius-md)] border py-2 transition-colors ${
                active
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-ink)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="text-[length:var(--text-xs)] font-medium uppercase">
                {fmtWeekday(d.date)}
              </span>
              <span className="tnum text-[length:var(--text-lg)] font-semibold leading-tight">
                {fmtDayNum(d.date)}
              </span>
              <span
                className={`tnum mt-0.5 text-[length:var(--text-xs)] ${
                  active ? "text-[var(--accent-ink)]/80" : "text-[var(--text-muted)]"
                }`}
              >
                {d.count === 0 ? "free" : `${d.count} ${d.count === 1 ? "item" : "items"}`}
              </span>
            </button>
          );
        })}
      </div>

      <ol className="mt-4 space-y-2.5">
        {visibleEvents.length === 0 ? (
          <li className="rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] p-6 text-center text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            Nothing scheduled. Enjoy the open day.
          </li>
        ) : (
          visibleEvents.map((ev) => {
            const done = selectedDay === todayKey && toMinutes(ev.endTime) <= nowMins;
            const live =
              selectedDay === todayKey &&
              toMinutes(ev.startTime) <= nowMins &&
              nowMins < toMinutes(ev.endTime);
            return (
              <li
                key={ev.id}
                className={`flex gap-4 rounded-[var(--radius-md)] border p-3.5 ${
                  live
                    ? "border-[var(--accent-primary)]/60 bg-[var(--accent-soft)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                } ${done ? "opacity-60" : ""}`}
              >
                <time className="tnum w-14 shrink-0 pt-0.5 text-[length:var(--text-sm)] font-semibold text-[var(--text-primary)]">
                  {ev.startTime}
                  <span className="block text-[length:var(--text-xs)] font-normal text-[var(--text-muted)]">
                    {ev.endTime}
                  </span>
                </time>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[length:var(--text-xs)] font-medium text-[var(--text-secondary)]">
                    <span>{ev.courseCode ?? ev.category.toLowerCase()}</span>
                    {ev.weightagePct ? (
                      <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[var(--accent-primary)]">
                        {ev.weightagePct}% of grade
                      </span>
                    ) : null}
                    {live && (
                      <span className="rounded bg-[var(--accent-primary)] px-1.5 py-0.5 text-[var(--accent-ink)]">
                        Live
                      </span>
                    )}
                    {done && <span>· Finished</span>}
                  </div>
                  <div className="mt-0.5 text-[length:var(--text-base)] font-medium">{ev.title}</div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden /> {ev.location ?? "TBA"}
                    </span>
                    {ev.courseCode && (
                      <Link
                        href={`/courses/${ev.courseCode}`}
                        className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                      >
                        Open course <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            );
          })
        )}
      </ol>
    </section>
  );
}
