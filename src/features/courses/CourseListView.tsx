"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import { CoachIcon } from "@/components/ui/CoachIcon";

export interface CourseRow {
  id: string;
  code: string;
  title: string;
  faculty: string;
  mode: string; // InClass | Placement
  courseType: string; // Core | Industry
  domain: string;
  section: number;
  sessionsDone: number;
  sessionsTotal: number;
  attendancePct: number | null;
  nextSession: string | null; // preformatted on the server (IST)
  nextTask: { title: string; label: string; late: boolean } | null;
}

type Filters = { classType: string; courseType: string; faculty: string };
const ALL = "All";

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { name: string; count: number }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-[length:var(--text-xs)] font-semibold text-[var(--text-muted)]">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = value === o.name;
          return (
            <button
              key={o.name}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(o.name)}
              className={`rounded-full border px-3 py-1 text-[length:var(--text-sm)] transition-colors ${
                on
                  ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--accent-primary)]"
                  : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              {o.name} <span className="tnum text-[var(--text-muted)]">({o.count})</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function countBy(rows: CourseRow[], pick: (r: CourseRow) => string | null) {
  const m = new Map<string, number>();
  for (const r of rows) {
    const k = pick(r);
    if (k) m.set(k, (m.get(k) ?? 0) + 1);
  }
  return [...m.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([name, count]) => ({ name, count }));
}

export function CourseListView({ courses, term }: { courses: CourseRow[]; term: number }) {
  const [filters, setFilters] = useState<Filters>({ classType: ALL, courseType: ALL, faculty: ALL });
  const [query, setQuery] = useState("");
  const [grouped, setGrouped] = useState(false);
  const [dense, setDense] = useState(false);
  const [open, setOpen] = useState(false);

  const set = (k: keyof Filters) => (v: string) => setFilters((f) => ({ ...f, [k]: v }));
  const activeCount = [filters.classType, filters.courseType, filters.faculty].filter((v) => v !== ALL).length;
  const active = filters.classType !== ALL || filters.courseType !== ALL || filters.faculty !== ALL || query !== "";

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter(
      (c) =>
        (filters.classType === ALL || filters.classType === "InClass" || c.mode === filters.classType) &&
        (filters.courseType === ALL || c.courseType === filters.courseType) &&
        (filters.faculty === ALL || c.faculty === filters.faculty) &&
        (!q || `${c.code} ${c.title} ${c.faculty}`.toLowerCase().includes(q))
    );
  }, [courses, filters, query]);

  const groups = useMemo(() => {
    if (!grouped) return [{ name: "", items: visible }];
    const m = new Map<string, CourseRow[]>();
    for (const c of visible) m.set(c.domain, [...(m.get(c.domain) ?? []), c]);
    return [...m.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([name, items]) => ({ name, items }));
  }, [visible, grouped]);

  const overdue = courses.filter((c) => c.nextTask?.late).length;

  return (
    <div className="space-y-5">
      <header className="rise-in flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[length:var(--text-xl)] font-semibold">Courses</h1>
          <p className="mt-0.5 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            Term {term} · {courses.length} courses
            {overdue > 0 && (
              <span className="font-medium text-[var(--status-danger)]">
                {" "}
                · {overdue} with overdue work
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="relative">
            <span className="sr-only">Search courses</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses"
              className="w-56 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-[length:var(--text-sm)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </label>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="course-filters"
            onClick={() => setOpen((o) => !o)}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[length:var(--text-sm)] font-medium transition-colors ${
              open || activeCount > 0
                ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Filters
            {activeCount > 0 && (
              <span className="tnum rounded-full bg-[var(--accent-primary)] px-1.5 text-[length:var(--text-xs)] font-semibold text-[var(--accent-ink)]">
                {activeCount}
              </span>
            )}
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
          </button>
          <button
            type="button"
            aria-label={dense ? "Show as cards" : "Show as list"}
            onClick={() => setDense((d) => !d)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            {dense ? <LayoutGrid className="h-4 w-4" /> : <List className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {open && (
      <section
        id="course-filters"
        aria-label="Filters"
        className="rise-in grid gap-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 lg:grid-cols-[auto_auto_1fr]"
      >
        <FilterGroup
          label="Class type"
          value={filters.classType}
          onChange={set("classType")}
          options={[
            { name: ALL, count: courses.length },
            // Coach counts Placement courses inside InClass too, so the two overlap.
            { name: "InClass", count: courses.length },
            { name: "Placement", count: courses.filter((c) => c.mode === "Placement").length },
          ]}
        />
        <FilterGroup
          label="Course type"
          value={filters.courseType}
          onChange={set("courseType")}
          options={[{ name: ALL, count: courses.length }, ...countBy(courses, (c) => c.courseType)]}
        />
        <FilterGroup
          label="Faculty"
          value={filters.faculty}
          onChange={set("faculty")}
          options={[{ name: ALL, count: courses.length }, ...countBy(courses, (c) => c.faculty || null)]}
        />
        <div className="flex items-center gap-4 border-t border-[var(--border-subtle)] pt-3 text-[length:var(--text-sm)] lg:col-span-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={grouped}
              onChange={(e) => setGrouped(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-primary)]"
            />
            Group by domain
          </label>
          {active && (
            <button
              type="button"
              onClick={() => {
                setFilters({ classType: ALL, courseType: ALL, faculty: ALL });
                setQuery("");
              }}
              className="font-medium text-[var(--accent-primary)] hover:underline"
            >
              Clear all
            </button>
          )}
          <span className="tnum ml-auto text-[var(--text-muted)]" aria-live="polite">
            {visible.length} of {courses.length}
          </span>
        </div>
      </section>
      )}

      {visible.length === 0 ? (
        <p className="rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] p-8 text-center text-[length:var(--text-sm)] text-[var(--text-secondary)]">
          No courses match these filters.
        </p>
      ) : (
        groups.map((g) => (
          <section key={g.name || "all"} className="space-y-3">
            {g.name && (
              <h2 className="text-[length:var(--text-sm)] font-semibold text-[var(--text-secondary)]">
                {g.name} <span className="tnum text-[var(--text-muted)]">· {g.items.length}</span>
              </h2>
            )}
            <ul className={dense ? "space-y-2" : "grid gap-3 md:grid-cols-2 xl:grid-cols-3"}>
              {g.items.map((c) => (
                <li key={c.id}>
                  <CourseCard c={c} dense={dense} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}

function CourseCard({ c, dense }: { c: CourseRow; dense: boolean }) {
  const pct = c.sessionsTotal ? Math.round((c.sessionsDone / c.sessionsTotal) * 100) : 0;
  const badge = (
    <span
      className={`rounded-full px-2.5 py-0.5 text-[length:var(--text-xs)] font-semibold ${
        c.mode === "Placement"
          ? "bg-[var(--ally-soft)] text-[var(--ally)]"
          : "bg-[var(--bg-hover)] text-[var(--text-primary)]"
      }`}
    >
      {c.mode}
    </span>
  );
  const progress =
    c.sessionsTotal > 0 ? (
      <div className="flex items-center gap-2">
        <div
          className="h-1.5 w-20 overflow-hidden rounded-full bg-[var(--bg-hover)]"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${c.title} progress`}
        >
          <div className="h-full rounded-full bg-[var(--accent-primary)]" style={{ width: `${pct}%` }} />
        </div>
        <span className="tnum font-semibold">
          <span className="text-[var(--accent-primary)]">{c.sessionsDone}</span>
          <span className="text-[var(--text-muted)]">/{c.sessionsTotal}</span>
        </span>
      </div>
    ) : (
      <span className="text-[var(--text-muted)]">No sessions yet</span>
    );

  return (
    <Link
      href={`/courses/${c.code}`}
      className={`group block rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] ${
        dense ? "grid items-center gap-3 p-3 sm:grid-cols-[minmax(0,2fr)_auto_auto_auto]" : "h-full p-4"
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[length:var(--text-xs)] font-medium text-[var(--text-secondary)]">{c.code}</span>
          {!dense && badge}
        </div>
        <h3 className="mt-1 text-[length:var(--text-base)] font-semibold leading-snug">{c.title}</h3>
        {c.faculty && <p className="text-[length:var(--text-sm)] text-[var(--text-secondary)]">{c.faculty}</p>}
      </div>

      {dense && badge}

      <dl
        className={`tnum text-[length:var(--text-sm)] ${
          dense ? "flex items-center gap-6" : "mt-4 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-3"
        }`}
      >
        <div>
          <dt className="text-[length:var(--text-xs)] text-[var(--text-muted)]">Section</dt>
          <dd className="font-semibold">{c.section}</dd>
        </div>
        <div>
          <dt className="text-[length:var(--text-xs)] text-[var(--text-muted)]">Progress</dt>
          <dd>{progress}</dd>
        </div>
        <div>
          <dt className="text-[length:var(--text-xs)] text-[var(--text-muted)]">Attendance</dt>
          <dd className="font-semibold text-[var(--accent-primary)]">
            {c.attendancePct === null ? <span className="font-normal text-[var(--text-muted)]">None yet</span> : `${c.attendancePct}%`}
          </dd>
        </div>
      </dl>

      {!dense && (c.nextSession || c.nextTask) && (
        <div className="mt-3 space-y-1 border-t border-[var(--border-subtle)] pt-3 text-[length:var(--text-sm)]">
          {c.nextSession && (
            <p className="flex items-center gap-2 text-[var(--text-secondary)]">
              <CoachIcon name="sessions" className="h-3.5 w-3.5" />
              <span className="truncate">Next: {c.nextSession}</span>
            </p>
          )}
          {c.nextTask && (
            <p
              className={`flex items-center gap-2 ${
                c.nextTask.late ? "font-medium text-[var(--status-danger)]" : "text-[var(--text-secondary)]"
              }`}
            >
              <CoachIcon name={c.nextTask.late ? "alert" : "assignments"} className="h-3.5 w-3.5" />
              <span className="truncate">
                {c.nextTask.label}: {c.nextTask.title}
              </span>
            </p>
          )}
        </div>
      )}
    </Link>
  );
}
