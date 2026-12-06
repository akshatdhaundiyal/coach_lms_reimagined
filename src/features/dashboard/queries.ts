import { io } from "next/cache";
import { prisma } from "@/lib/prisma";
import { dayKey } from "@/lib/format";

export async function getActiveStudent() {
  const student = await prisma.student.findFirst({
    orderBy: { createdAt: "asc" },
  });
  return student;
}

export async function getDashboardData() {
  await io(); // time is request-scoped, never part of the static shell
  const now = new Date();
  // Start of today in IST (UTC+5:30): events earlier than this are history, not "up next".
  const startOfToday = new Date(`${dayKey(now)}T00:00:00+05:30`);

  const [student, courses, tasks, announcements, events] = await Promise.all([
    getActiveStudent(),
    prisma.course.findMany({ orderBy: { code: "asc" } }),
    prisma.task.findMany({
      where: { status: { not: "COMPLETED" } },
      include: { course: true },
      orderBy: [{ dueDate: "asc" }],
    }),
    prisma.announcement.findMany({
      include: {
        replies: {
          include: { student: { select: { name: true } } },
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
      take: 10,
    }),
    prisma.calendarEvent.findMany({
      where: { date: { gte: startOfToday } },
      orderBy: [{ date: "asc" }, { startTime: "asc" }],
      take: 30,
    }),
  ]);

  return { student, courses, tasks, announcements, events, nowIso: now.toISOString() };
}
