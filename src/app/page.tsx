import { AppShell } from "@/components/shell/AppShell";
import { getDashboardData } from "@/features/dashboard/queries";
import { DiscordDashboardWorkspace } from "@/features/dashboard/DiscordDashboardWorkspace";

export const instant = false;

export default async function DashboardPage() {
  const { student, tasks, announcements, events, nowIso } = await getDashboardData();

  if (!student) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <p className="text-sm text-[var(--text-secondary)]">
          No student record found. Run{" "}
          <code className="text-[var(--accent-primary)]">npx tsx prisma/seed.ts</code>.
        </p>
      </div>
    );
  }

  return (
    <AppShell student={student}>
      <DiscordDashboardWorkspace
        student={student}
        events={events}
        tasks={tasks}
        announcements={announcements}
        nowIso={nowIso}
      />
    </AppShell>
  );
}
