import Link from "next/link";

interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  category: string;
  isPinned: boolean;
}

export function AnnouncementsCard({ announcements }: { announcements: AnnouncementItem[] }) {
  return (
    <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">Announcements</h2>
        <Link
          href="/announcements"
          className="text-xs font-medium text-[var(--accent-primary)] hover:underline"
        >
          View All →
        </Link>
      </div>

      <div className="space-y-3">
        {announcements.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-[var(--text-primary)]">{item.title}</span>
              <span className="shrink-0 rounded bg-[var(--bg-canvas)] px-1.5 py-0.5 text-xs text-[var(--text-muted)]">
                {item.category}
              </span>
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
