import Link from "next/link";

interface CourseItem {
  id: string;
  code: string;
  title: string;
  faculty: string;
  progressPct: number;
  attendancePct: number;
}

export function CoursesCard({ courses }: { courses: CourseItem[] }) {
  return (
    <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">Ongoing Courses</h2>
        <Link
          href="/courses"
          className="text-xs font-medium text-[var(--accent-primary)] hover:underline"
        >
          View All →
        </Link>
      </div>

      <div className="space-y-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {course.title}
              </span>
              <span className="text-xs text-[var(--text-muted)]">{course.code}</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span>{course.faculty}</span>
              <span>{course.attendancePct}% att.</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
              <div
                className="h-full rounded-full bg-[var(--accent-primary)]"
                style={{ width: `${course.progressPct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
