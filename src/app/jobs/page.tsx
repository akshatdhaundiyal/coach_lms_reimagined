export const instant = false;
import { AppShell } from "@/components/shell/AppShell";
import { getActiveStudent } from "@/features/dashboard/queries";
import { prisma } from "@/lib/prisma";



export default async function JobsPage() {
  const [student, jobs] = await Promise.all([
    getActiveStudent(),
    prisma.jobPosting.findMany({ orderBy: [{ isActive: "desc" }, { deadline: "asc" }] }),
  ]);

  if (!student) return null;

  return (
    <AppShell student={student}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Job Board</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Active vs. expired roles separated, using{" "}
            <code className="text-[var(--accent-primary)]">&gt;=</code> experience eligibility (your
            verified experience: {student.workExYears} yrs).
          </p>
        </div>

        <div className="space-y-3">
          {jobs.map((job) => {
            const eligible = student.workExYears >= job.minExperienceYears;
            return (
              <div
                key={job.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-semibold text-[var(--text-primary)]">
                      {job.role}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold ${
                        job.isActive
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-zinc-500/20 text-zinc-400"
                      }`}
                    >
                      {job.isActive ? "Active" : "Expired"}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">
                    {job.company} · {job.location} · {job.ctc}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="text-[var(--text-muted)]">
                    Min {job.minExperienceYears}+ yrs
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 font-semibold ${
                      eligible
                        ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                        : "bg-red-500/15 text-red-400"
                    }`}
                  >
                    {eligible ? "Eligible" : "Not Eligible"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}

