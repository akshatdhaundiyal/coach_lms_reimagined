import Link from "next/link";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { CoachIcon } from "@/components/ui/CoachIcon";
import { getActiveStudent } from "@/features/dashboard/queries";
import { CourseTabsWorkspace } from "@/features/courses/CourseTabsWorkspace";
import { daysBetween, dueLabel } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function CourseDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  await io();
  const nowIso = new Date().toISOString();
  const [{ code }, query] = await Promise.all([params, searchParams]);
  const [student, course, classmates] = await Promise.all([
    getActiveStudent(),
    prisma.course.findUnique({
      where: { code },
      include: {
        sessions: { orderBy: [{ date: "asc" }, { startTime: "asc" }, { id: "asc" }] },
        tasks: { orderBy: { dueDate: "asc" } },
        posts: {
          include: { student: { select: { name: true } } },
          orderBy: [{ isPinned: "desc" }, { upvotes: "desc" }, { createdAt: "desc" }],
        },
        announcements: {
          orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
        },
      },
    }),
    prisma.student.findMany({
      select: { id: true, name: true, email: true, section: true, skills: true, fraternity: true },
      orderBy: { name: "asc" },
    }),
  ]);

  if (!student || !course) notFound();

  const openTasks = course.tasks.filter((t) => t.status !== "COMPLETED");

  return (
    <AppShell student={student}>
      <div className="space-y-5">
        <header className="rise-in">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-[length:var(--text-sm)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> All courses
          </Link>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div>
              <p className="text-[length:var(--text-sm)] text-[var(--text-secondary)]">
                {course.code} · {course.mode} · {course.credits} credits
              </p>
              <h1 className="text-[length:var(--text-2xl)] font-semibold leading-tight">{course.title}</h1>
              <p className="mt-0.5 text-[length:var(--text-sm)] text-[var(--text-secondary)]">{course.faculty}</p>
            </div>
            <dl className="tnum flex gap-8 text-[length:var(--text-sm)]">
              <div>
                <dt className="text-[var(--text-muted)]">Progress</dt>
                <dd className="text-[length:var(--text-lg)] font-semibold">{course.progressPct}%</dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">Attendance</dt>
                <dd className="text-[length:var(--text-lg)] font-semibold">{course.attendancePct === null ? "-" : `${course.attendancePct}%`}</dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="rise-in grid gap-5 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <CourseTabsWorkspace
              course={course}
              studentId={student.id}
              sessions={course.sessions}
              posts={course.posts}
              classmates={classmates}
              courseAnnouncements={course.announcements}
              nowIso={nowIso}
              initialTab={query.tab}
            />
          </div>

          {/* Deadlines come first: they are the thing a student acts on from this page */}
          <aside className="space-y-4 lg:col-span-4">
            <section className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <h2 className="flex items-center gap-2 text-[length:var(--text-base)] font-semibold">
                <CoachIcon name="assignments" className="h-4 w-4 text-[var(--accent-primary)]" />
                Deadlines
              </h2>
              <ul className="mt-3 space-y-2">
                {openTasks.length === 0 ? (
                  <li className="text-[length:var(--text-sm)] text-[var(--text-secondary)]">
                    Nothing due in this course.
                  </li>
                ) : (
                  openTasks.map((t) => {
                    const late = daysBetween(nowIso, t.dueDate) < 0;
                    return (
                      <li
                        key={t.id}
                        className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                      >
                        <div className="text-[length:var(--text-sm)] font-medium leading-snug">{t.title}</div>
                        <div
                          className={`mt-1 text-[length:var(--text-sm)] ${
                            late ? "font-medium text-[var(--status-danger)]" : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {dueLabel(t.dueDate, nowIso)} · {t.isGraded ? "Graded" : "Required"}
                        </div>
                      </li>
                    );
                  })
                )}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
