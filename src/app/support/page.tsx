export const instant = false;
import { AppShell } from "@/components/shell/AppShell";
import { getActiveStudent } from "@/features/dashboard/queries";
import { prisma } from "@/lib/prisma";



export default async function SupportPage() {
  const [student, tickets] = await Promise.all([
    getActiveStudent(),
    prisma.supportTicket.findMany({ orderBy: { updatedAt: "desc" } }),
  ]);

  if (!student) return null;

  return (
    <AppShell student={student}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Help &amp; Support</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Every ticket shows its assigned owner and expected resolution ETA.
          </p>
        </div>

        <div className="space-y-3">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="text-base font-medium text-[var(--text-primary)]">
                  {ticket.title}
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">
                  {ticket.category} · Owner: {ticket.owner ?? "Unassigned"} · ETA:{" "}
                  {ticket.eta ?? "Pending"}
                </div>
              </div>
              <span className="w-fit rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                {ticket.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

