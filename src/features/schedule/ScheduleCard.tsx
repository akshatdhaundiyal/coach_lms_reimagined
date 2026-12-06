"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import Link from "next/link";

interface EventItem {
  id: string;
  title: string;
  category: string;
  date: Date;
  startTime: string;
  endTime: string;
  location: string | null;
  weightagePct: number | null;
}

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const HOURS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

export function ScheduleCard({ events }: { events: EventItem[] }) {
  const [filter, setFilter] = useState<string>("ALL");
  const [view, setView] = useState<"Day" | "Week" | "Month">("Week");

  const counts = {
    ALL: events.length,
    SESSION: events.filter((e) => e.category === "SESSION").length,
    EVENT: events.filter((e) => e.category === "EVENT").length,
    ASSESSMENT: events.filter((e) => e.category === "ASSESSMENT").length,
    HOLIDAY: events.filter((e) => e.category === "HOLIDAY").length,
  };

  const filtered = filter === "ALL" ? events : events.filter((e) => e.category === filter);

  return (
    <section className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <CalendarIcon className="h-4 w-4 text-[var(--text-secondary)]" />
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">Schedule</h2>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs text-[var(--text-secondary)]">
          <ChevronLeft className="h-3.5 w-3.5 cursor-pointer hover:text-[var(--text-primary)]" />
          <span>This Week</span>
          <ChevronRight className="h-3.5 w-3.5 cursor-pointer hover:text-[var(--text-primary)]" />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5 text-xs">
            {(["Day", "Week", "Month"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={`rounded-full px-3 py-1 font-medium transition-colors ${
                  view === v
                    ? "bg-[var(--accent-primary)] text-black"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <Link
            href="/schedule"
            title="Full Calendar"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-3 flex flex-wrap gap-2">
        {[
          { key: "ALL", label: "All" },
          { key: "SESSION", label: `Sessions (${counts.SESSION})` },
          { key: "EVENT", label: `Events (${counts.EVENT})` },
          { key: "ASSESSMENT", label: `Assessments (${counts.ASSESSMENT})` },
          { key: "HOLIDAY", label: `Holidays (${counts.HOLIDAY})` },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              filter === tab.key
                ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Weekly Time Grid */}
      <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="min-w-[640px]">
          {/* Day Headers */}
          <div className="grid grid-cols-8 border-b border-[var(--border-subtle)] text-xs font-medium text-[var(--text-muted)]">
            <div className="p-2 text-xs">GMT +5:30</div>
            {DAYS.map((day, idx) => (
              <div
                key={day}
                className={`border-l border-[var(--border-subtle)] p-2 text-center ${
                  idx === 6 ? "bg-sky-950/30 text-[var(--accent-primary)]" : ""
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Time Rows */}
          <div className="relative divide-y divide-[var(--border-subtle)]">
            {HOURS.map((hour) => {
              const rowEvents = filtered.filter((e) => e.startTime.startsWith(hour.slice(0, 2)));
              return (
                <div key={hour} className="grid min-h-[44px] grid-cols-8 text-xs">
                  <div className="p-2 text-xs text-[var(--text-muted)]">{hour}</div>
                  {DAYS.map((day, colIdx) => {
                    const cellEvent = rowEvents.find((ev) => {
                      const d = new Date(ev.date).getDay(); // 0=Sun..6=Sat
                      const mappedCol = d === 0 ? 6 : d - 1;
                      return mappedCol === colIdx;
                    });
                    return (
                      <div
                        key={day}
                        className={`border-l border-[var(--border-subtle)] p-1 ${
                          colIdx === 6 ? "bg-sky-950/20" : ""
                        }`}
                      >
                        {cellEvent && (
                          <div className="rounded border border-emerald-500/30 bg-emerald-950/30 p-1.5 text-xs shadow-sm">
                            <div className="truncate font-medium text-[var(--text-primary)]">
                              {cellEvent.title}
                            </div>
                            <div className="mt-0.5 flex items-center justify-between text-xs text-[var(--text-muted)]">
                              <span>{cellEvent.startTime}</span>
                              {cellEvent.weightagePct && (
                                <span className="text-[var(--accent-primary)]">
                                  {cellEvent.weightagePct}%
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
