"use client";

import { useState } from "react";
import Link from "next/link";
import { CoachIcon } from "@/components/ui/CoachIcon";
import { daysBetween, dueLabel, fmtDayNum, fmtWeekday } from "@/lib/format";

interface TaskItem {
  id: string;
  title: string;
  category: string;
  isMandatory: boolean;
  isGraded: boolean;
  status: string;
  dueDate: Date | string;
  course: { code: string } | null;
}

type TabKey = "TODAY" | "UPCOMING" | "OVERDUE" | "FEEDBACK";

export function TodoCard({ tasks, nowIso }: { tasks: TaskItem[]; nowIso: string }) {
  const open = tasks.filter((t) => t.status !== "COMPLETED");
  const isOverdue = (t: TaskItem) => t.status === "OVERDUE" || daysBetween(nowIso, t.dueDate) < 0;

  const overdue = open.filter((t) => t.isMandatory && isOverdue(t));
  const today = open.filter((t) => t.isMandatory && !isOverdue(t) && daysBetween(nowIso, t.dueDate) === 0);
  const upcoming = open.filter((t) => t.isMandatory && !isOverdue(t) && daysBetween(nowIso, t.dueDate) > 0);
  const feedback = open.filter((t) => !t.isMandatory);

  // Land on the most urgent non-empty bucket, not a fixed one.
  const firstFilled: TabKey =
    overdue.length > 0 ? "OVERDUE" : today.length > 0 ? "TODAY" : upcoming.length > 0 ? "UPCOMING" : "FEEDBACK";
  const [tab, setTab] = useState<TabKey>(firstFilled);

  const tabs: { key: TabKey; label: string; list: TaskItem[] }[] = [
    { key: "OVERDUE", label: "Overdue", list: overdue },
    { key: "TODAY", label: "Today", list: today },
    { key: "UPCOMING", label: "Upcoming", list: upcoming },
    { key: "FEEDBACK", label: "Optional", list: feedback },
  ];
  const active = tabs.find((t) => t.key === tab) ?? tabs[0];

  return (
    <section className="rise-in flex flex-col rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
      <div className="flex items-center gap-2.5">
        <div className="flex h-10 w-10 flex-col items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] leading-none">
          <span className="text-[length:var(--text-xs)] font-medium uppercase text-[var(--accent-primary)]">
            {fmtWeekday(nowIso)}
          </span>
          <span className="tnum text-[length:var(--text-sm)] font-semibold">{fmtDayNum(nowIso)}</span>
        </div>
        <h2 className="text-[length:var(--text-base)] font-semibold">To do</h2>
      </div>

      <div role="tablist" aria-label="Task buckets" className="mt-3 grid grid-cols-2 gap-1.5">
        {tabs.map((t) => {
          const selected = tab === t.key;
          const urgent = t.key === "OVERDUE" && t.list.length > 0;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setTab(t.key)}
              className={`flex items-center justify-between rounded-[var(--radius-sm)] border px-3 py-2 text-[length:var(--text-sm)] font-medium transition-colors ${
                selected
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-ink)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t.label}
              <span
                className={`tnum rounded px-1.5 text-[length:var(--text-xs)] font-semibold ${
                  selected
                    ? "bg-black/15"
                    : urgent
                    ? "bg-[var(--status-danger)]/15 text-[var(--status-danger)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {t.list.length}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="mt-4 space-y-2.5">
        {active.list.length === 0 ? (
          <li className="rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] p-6 text-center text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            {active.key === "OVERDUE" ? "Nothing overdue. Nice." : "Nothing here right now."}
          </li>
        ) : (
          active.list.map((task) => {
            const late = isOverdue(task);
            return (
              <li
                key={task.id}
                className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center justify-between gap-2 text-[length:var(--text-xs)] font-medium text-[var(--text-secondary)]">
                  <span>
                    {task.category === "COACH_FORM" ? "Coach form" : task.isGraded ? "Graded" : "Required"}
                  </span>
                  {task.course && (
                    <Link
                      href={`/courses/${task.course.code}`}
                      className="hover:text-[var(--accent-primary)]"
                    >
                      {task.course.code}
                    </Link>
                  )}
                </div>
                <div className="mt-1 text-[length:var(--text-base)] font-medium leading-snug">{task.title}</div>
                <div
                  className={`mt-1.5 inline-flex items-center gap-1.5 text-[length:var(--text-sm)] ${
                    late ? "font-medium text-[var(--status-danger)]" : "text-[var(--text-secondary)]"
                  }`}
                >
                  <CoachIcon name={late ? "alert" : "clock"} className="h-3.5 w-3.5" />
                  {dueLabel(task.dueDate, nowIso)}
                </div>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}
