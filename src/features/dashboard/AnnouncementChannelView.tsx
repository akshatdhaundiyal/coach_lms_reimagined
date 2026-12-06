"use client";

import { useState } from "react";
import { ArrowLeft, Hash, MessageSquare, Send } from "lucide-react";
import type { AnnouncementWithReplies } from "./AnnouncementsChannelRail";

export function AnnouncementChannelView({
  channel,
  studentId,
  announcements,
  onBackHome,
}: {
  channel: string;
  studentId: string;
  announcements: AnnouncementWithReplies[];
  onBackHome: () => void;
}) {
  const [items, setItems] = useState<AnnouncementWithReplies[]>(announcements);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const channelItems = items.filter((a) => a.category === channel);

  async function handleReply(announcementId: string) {
    const content = replyDrafts[announcementId]?.trim();
    if (!content) return;
    const res = await fetch("/api/announcements/replies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ announcementId, studentId, content }),
    });
    if (res.ok) {
      const created = await res.json();
      setItems((prev) =>
        prev.map((a) =>
          a.id === announcementId ? { ...a, replies: [...a.replies, created] } : a
        )
      );
      setReplyDrafts((prev) => ({ ...prev, [announcementId]: "" }));
    }
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
        <div className="flex items-center gap-2">
          <Hash className="h-4 w-4 text-[var(--accent-primary)]" />
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">
            {channel.toLowerCase()} announcements
          </h2>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Today&apos;s Workspace
        </button>
      </div>

      <div className="space-y-3">
        {channelItems.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
          >
            <div className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {item.body}
            </p>

            {/* Inline Discord Thread */}
            <div className="mt-3 space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                <MessageSquare className="h-3 w-3 text-[var(--accent-primary)]" />
                <span>Thread ({item.replies.length})</span>
              </div>

              {item.replies.map((r) => (
                <div key={r.id} className="rounded bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs">
                  <span className="font-semibold text-[var(--accent-primary)]">
                    {r.student.name}:{" "}
                  </span>
                  <span className="text-[var(--text-primary)]">{r.body}</span>
                </div>
              ))}

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={replyDrafts[item.id] ?? ""}
                  onChange={(e) =>
                    setReplyDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  placeholder="Reply in thread..."
                  className="flex-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
                />
                <button
                  type="button"
                  onClick={() => handleReply(item.id)}
                  className="inline-flex items-center gap-1 rounded-md bg-[var(--accent-primary)] px-2.5 py-1 text-xs font-semibold text-black"
                >
                  <Send className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
