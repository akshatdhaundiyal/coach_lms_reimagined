export const instant = false;
import { AppShell } from "@/components/shell/AppShell";
import { getActiveStudent } from "@/features/dashboard/queries";
import { AnnouncementsCard } from "@/features/announcements/AnnouncementsCard";
import { prisma } from "@/lib/prisma";



export default async function AnnouncementsPage() {
  const [student, announcements] = await Promise.all([
    getActiveStudent(),
    prisma.announcement.findMany({ orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }] }),
  ]);

  if (!student) return null;

  return (
    <AppShell student={student}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Announcements</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Academic, event, and placement updates.
          </p>
        </div>
        <AnnouncementsCard announcements={announcements} />
      </div>
    </AppShell>
  );
}

