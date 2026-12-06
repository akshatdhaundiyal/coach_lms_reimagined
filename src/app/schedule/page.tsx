export const instant = false;
import { AppShell } from "@/components/shell/AppShell";
import { getActiveStudent } from "@/features/dashboard/queries";
import { ScheduleCard } from "@/features/schedule/ScheduleCard";
import { prisma } from "@/lib/prisma";



export default async function SchedulePage() {
  const [student, events] = await Promise.all([
    getActiveStudent(),
    prisma.calendarEvent.findMany({ orderBy: [{ date: "asc" }, { startTime: "asc" }] }),
  ]);

  if (!student) return null;

  return (
    <AppShell student={student}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Schedule &amp; Calendar</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Includes core academic sessions, assessments with weightage, and events.
          </p>
        </div>
        <ScheduleCard events={events} />
      </div>
    </AppShell>
  );
}

