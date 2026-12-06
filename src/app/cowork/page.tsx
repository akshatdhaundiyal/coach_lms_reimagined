export const instant = false;
import { AppShell } from "@/components/shell/AppShell";
import { getActiveStudent } from "@/features/dashboard/queries";
import { prisma } from "@/lib/prisma";



export default async function CoworkPage() {
  const [student, rooms, bookings] = await Promise.all([
    getActiveStudent(),
    prisma.coworkRoom.findMany({ orderBy: [{ venue: "asc" }, { name: "asc" }] }),
    prisma.coworkBooking.findMany({
      include: { room: true, student: true },
      orderBy: [{ date: "asc" }, { startTime: "asc" }],
    }),
  ]);

  if (!student) return null;

  const venues = ["CDS", "CB", "DLF"];

  return (
    <AppShell student={student}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Cowork Room Booking</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Rooms grouped by venue (CDS, CB, DLF) with private per-student booking visibility.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {venues.map((venue) => {
            const venueRooms = rooms.filter((r) => r.venue === venue);
            return (
              <div
                key={venue}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <h2 className="text-base font-semibold text-[var(--accent-primary)]">
                  {venue} Campus
                </h2>
                <div className="mt-3 space-y-2">
                  {venueRooms.map((room) => (
                    <div
                      key={room.id}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs"
                    >
                      <div className="font-medium text-[var(--text-primary)]">{room.name}</div>
                      <div className="mt-1 text-[var(--text-muted)]">
                        {room.floor} · Capacity {room.capacity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h2 className="text-base font-semibold">Your Upcoming Bookings</h2>
          <div className="mt-3 space-y-2">
            {bookings
              .filter((b) => b.studentId === student.id)
              .map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs"
                >
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">{b.title}</div>
                    <div className="text-[var(--text-muted)]">
                      {b.room.venue} · {b.room.name} · {b.startTime} – {b.endTime}
                    </div>
                  </div>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-400">
                    {b.status}
                  </span>
                </div>
              ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

