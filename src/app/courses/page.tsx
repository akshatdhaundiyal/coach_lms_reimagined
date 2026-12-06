import { io } from "next/cache";
import { AppShell } from "@/components/shell/AppShell";
import { CourseListView, type CourseRow } from "@/features/courses/CourseListView";
import { getActiveStudent } from "@/features/dashboard/queries";
import { dayKey, daysBetween, dueLabel, fmtDayMonth, istMinutes, toMinutes } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function CoursesPage() {
  await io();
  const now = new Date();
  const nowIso = now.toISOString();
  const todayKey = dayKey(now);
  const nowMins = istMinutes(now);

  const [student, rawCourses] = await Promise.all([
    getActiveStudent(),
    prisma.course.findMany({
      include: {
        sessions: { orderBy: { date: "asc" } },
        tasks: {
          where: { isMandatory: true, status: { not: "COMPLETED" } },
          orderBy: { dueDate: "asc" },
        },
      },
      orderBy: { code: "asc" },
    }),
  ]);

  if (!student) return null;

  const courses: CourseRow[] = rawCourses.map((c) => {
    // First session that has not finished yet (compares end time, not just the date).
    const next = c.sessions.find(
      (s) => dayKey(s.date) > todayKey || (dayKey(s.date) === todayKey && toMinutes(s.endTime) > nowMins)
    );
    const task = c.tasks[0];
    return {
      id: c.id,
      code: c.code,
      title: c.title,
      faculty: c.faculty,
      mode: c.mode,
      courseType: c.courseType,
      domain: c.domain,
      section: c.section,
      sessionsDone: c.sessionsDone,
      sessionsTotal: c.sessionsTotal,
      attendancePct: c.attendancePct,
      nextSession: next
        ? `${next.title} · ${daysBetween(now, next.date) === 0 ? "today" : fmtDayMonth(next.date)} ${next.startTime}`
        : null,
      nextTask: task
        ? { title: task.title, label: dueLabel(task.dueDate, nowIso), late: daysBetween(now, task.dueDate) < 0 }
        : null,
    };
  });

  return (
    <AppShell student={student}>
      <CourseListView courses={courses} term={student.term} />
    </AppShell>
  );
}
