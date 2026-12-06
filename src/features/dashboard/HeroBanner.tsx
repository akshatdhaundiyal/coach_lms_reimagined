interface HeroBannerProps {
  name: string;
  attendancePct: number;
  term: number;
  fraternity: string;
  fraternityPoints: number;
}

export function HeroBanner({
  name,
  attendancePct,
  term,
  fraternity,
  fraternityPoints,
}: HeroBannerProps) {
  const firstName = name.split(" ")[0];

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 md:col-span-2">
        <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
          Term {term} · Student Workspace
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-[var(--text-primary)]">
          Hello {firstName}, good to see you again.
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Your graded deadlines are prioritized below—optional Coach Forms are separated so nothing important gets buried.
        </p>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Attendance
          </span>
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-400">
            Keep it up
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-[var(--text-primary)]">
            {attendancePct}%
          </span>
          <span className="text-xs text-[var(--text-muted)]">Overall</span>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
          <span>Fraternity: {fraternity}</span>
          <span className="font-semibold text-[var(--accent-primary)]">
            {fraternityPoints.toLocaleString()} pts
          </span>
        </div>
      </div>
    </section>
  );
}
