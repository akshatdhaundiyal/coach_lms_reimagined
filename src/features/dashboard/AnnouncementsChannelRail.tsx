"use client";

import { Hash, Home, MessageSquare, Pin } from "lucide-react";

export interface AnnouncementWithReplies {
  id: string;
  title: string;
  body: string;
  category: string;
  isPinned: boolean;
  createdAt: Date | string;
  replies: {
    id: string;
    body: string;
    createdAt: Date | string;
    student: { name: string };
  }[];
}

const CHANNELS = [
  { key: "ACADEMIC", label: "academic-updates" },
  { key: "PLACEMENT", label: "placements" },
  { key: "EVENT", label: "events-and-clubs" },
] as const;

export function AnnouncementsChannelRail({
  announcements,
  activeChannel,
  onSelectHome,
  onSelectChannel,
}: {
  announcements: AnnouncementWithReplies[];
  activeChannel: string | null;
  onSelectHome: () => void;
  onSelectChannel: (category: string) => void;
}) {
  return (
    <aside className="flex w-full flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 lg:w-60 lg:shrink-0">
      <button
        type="button"
        onClick={onSelectHome}
        className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors ${
          activeChannel === null
            ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
            : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        }`}
      >
        <Home className="h-3.5 w-3.5" />
        <span>Today&apos;s Workspace</span>
      </button>

      <div className="mt-4 px-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        Announcements
      </div>

      <div className="mt-1.5 space-y-1">
        {CHANNELS.map((ch) => {
          const count = announcements.filter((a) => a.category === ch.key).length;
          const isActive = activeChannel === ch.key;
          return (
            <button
              key={ch.key}
              type="button"
              onClick={() => onSelectChannel(ch.key)}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                isActive
                  ? "bg-[var(--bg-elevated)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <Hash className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                <span className="truncate">{ch.label}</span>
              </span>
              {count > 0 && (
                <span className="rounded bg-[var(--bg-canvas)] px-1.5 py-0.5 text-xs text-[var(--text-muted)]">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 px-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        Recent Threads
      </div>
      <div className="mt-1.5 space-y-1.5 overflow-y-auto">
        {announcements.slice(0, 4).map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onSelectChannel(a.category)}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-2 text-left hover:border-[var(--border-strong)]"
          >
            <div className="flex items-center gap-1 text-xs text-[var(--accent-primary)]">
              {a.isPinned && <Pin className="h-2.5 w-2.5" />}
              <span className="truncate font-medium">{a.title}</span>
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs text-[var(--text-muted)]">
              <MessageSquare className="h-2.5 w-2.5" />
              <span>{a.replies.length} replies</span>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
