"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowBigUp, EyeOff, Flame, Megaphone, Pin, Plus, Sparkles } from "lucide-react";

export interface CourseAnnouncementItem {
  id: string;
  title: string;
  body: string;
  category: string;
  createdAt: Date | string;
}

export interface CoursePostItem {
  id: string;
  title: string;
  body: string;
  flair: string;
  isAnonymous: boolean;
  isPinned: boolean;
  upvotes: number;
  sessionId: string | null;
  createdAt: Date | string;
  student: { name: string };
}

interface SessionOption {
  id: string;
  title: string;
  transcriptSummary: string | null;
}

const FLAIRS = ["ALL", "ANNOUNCEMENT", "SESSION", "DOUBT", "RESOURCE", "EXAM_PREP", "GENERAL"] as const;

export function CourseSubredditFeed({
  courseId,
  courseCode,
  studentId,
  sessions,
  initialPosts,
  courseAnnouncements = [],
}: {
  courseId: string;
  courseCode: string;
  studentId: string;
  sessions: SessionOption[];
  initialPosts: CoursePostItem[];
  courseAnnouncements?: CourseAnnouncementItem[];
}) {
  const [posts, setPosts] = useState<CoursePostItem[]>(initialPosts);
  const [sort, setSort] = useState<"HOT" | "NEW" | "TOP">("HOT");
  const [flairFilter, setFlairFilter] = useState<string>("ALL");
  const [showComposer, setShowComposer] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [flair, setFlair] = useState("GENERAL");
  const [sessionId, setSessionId] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const filtered = posts
    .filter((p) => flairFilter === "ALL" || p.flair === flairFilter)
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      if (sort === "TOP") return b.upvotes - a.upvotes;
      if (sort === "NEW") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return b.upvotes * 2 - a.upvotes * 2;
    });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/course-posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId,
          studentId,
          sessionId: sessionId || null,
          title,
          content,
          flair,
          isAnonymous,
        }),
      });
      if (res.ok) {
        const created = (await res.json()) as CoursePostItem;
        setPosts((prev) => [created, ...prev]);
        setTitle("");
        setContent("");
        setSessionId("");
        setShowComposer(false);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpvote(id: string) {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, upvotes: p.upvotes + 1 } : p)));
    await fetch("/api/course-posts", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            r/{courseCode} Discussion
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Course-level threads &amp; Lecture Lens session discussions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs">
            {(["HOT", "NEW", "TOP"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSort(s)}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                  sort === s
                    ? "bg-[var(--accent-primary)] text-black"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {s === "HOT" && <Flame className="h-3 w-3" />}
                {s}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowComposer((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-black hover:bg-[var(--accent-primary-hover)]"
          >
            <Plus className="h-3.5 w-3.5" />
            New Post
          </button>
        </div>
      </div>

      {/* Flair Filters */}
      <div className="flex flex-wrap gap-1.5">
        {FLAIRS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFlairFilter(f)}
            className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
              flairFilter === f
                ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            }`}
          >
            {f.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Composer */}
      {showComposer && (
        <form
          onSubmit={handleCreate}
          className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title..."
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
          />
          <textarea
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share notes, ask a doubt, or start a study thread..."
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={flair}
                onChange={(e) => setFlair(e.target.value)}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              >
                {FLAIRS.filter((f) => f !== "ALL").map((f) => (
                  <option key={f} value={f}>
                    {f.replace("_", " ")}
                  </option>
                ))}
              </select>
              <select
                value={sessionId}
                onChange={(e) => setSessionId(e.target.value)}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              >
                <option value="">Course-level post (no session)</option>
                {sessions.map((s) => (
                  <option key={s.id} value={s.id}>
                    Session: {s.title}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setIsAnonymous((a) => !a)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs ${
                  isAnonymous
                    ? "bg-purple-500/15 text-purple-300"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                }`}
              >
                <EyeOff className="h-3.5 w-3.5" />
                {isAnonymous ? "Anonymous" : "Named"}
              </button>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[var(--accent-primary)] px-4 py-1.5 text-xs font-semibold text-black disabled:opacity-50"
            >
              Publish
            </button>
          </div>
        </form>
      )}

      {/* Course-Tagged Announcements */}
      {(flairFilter === "ALL" || flairFilter === "ANNOUNCEMENT") &&
        courseAnnouncements.length > 0 && (
        <div className="space-y-2">
          {courseAnnouncements.map((ann) => (
            <div
              key={ann.id}
              className="rounded-xl border border-amber-500/25 bg-amber-950/15 p-3.5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)]">
                <Megaphone className="h-3.5 w-3.5" />
                <span>Course Announcement · r/{courseCode}</span>
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{ann.title}</div>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{ann.body}</p>
            </div>
          ))}
        </div>
      )}

      {/* Pinned Session Threads from Lecture Lens */}
      {sessions.length > 0 && (
        <div className="space-y-2">
          {sessions.slice(0, 2).map((s) => (
            <Link
              key={s.id}
              href={`/courses/${courseCode}/sessions/${s.id}?tab=doubts`}
              className="flex items-start justify-between gap-3 rounded-xl border border-[var(--accent-primary)]/25 bg-[var(--bg-surface)] p-3.5 hover:border-[var(--accent-primary)]/60"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)]">
                  <Pin className="h-3 w-3" />
                  <span>Pinned Session Thread · Lecture Lens</span>
                </div>
                <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">{s.title}</div>
                {s.transcriptSummary && (
                  <p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-muted)]">
                    {s.transcriptSummary}
                  </p>
                )}
              </div>
              <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            </Link>
          ))}
        </div>
      )}

      {/* Community Posts */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center text-xs text-[var(--text-muted)]">
            No posts yet in r/{courseCode}. Start the first thread!
          </div>
        ) : (
          filtered.map((post) => (
            <div
              key={post.id}
              className="flex gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
            >
              <button
                type="button"
                onClick={() => handleUpvote(post.id)}
                className="flex h-fit flex-col items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                <ArrowBigUp className="h-4 w-4" />
                <span className="font-semibold">{post.upvotes}</span>
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-medium text-[var(--accent-primary)]">
                    {post.flair.replace("_", " ")}
                  </span>
                  <span>Posted by {post.isAnonymous ? "Anonymous" : post.student.name}</span>
                </div>
                <h3 className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {post.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{post.body}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
