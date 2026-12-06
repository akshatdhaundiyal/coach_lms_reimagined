"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Mail, Users } from "lucide-react";
import { CoachIcon, type CoachIconName } from "@/components/ui/CoachIcon";
import { dayKey, fmtDayMonth, istMinutes, toMinutes } from "@/lib/format";
import {
  CourseSubredditFeed,
  type CourseAnnouncementItem,
  type CoursePostItem,
} from "./CourseSubredditFeed";

interface SessionItem {
  id: string;
  title: string;
  date: Date | string;
  startTime: string;
  endTime: string;
  room: string;
  weightagePct: number | null;
  transcriptSummary: string | null;
  deckUrl: string | null;
}

interface ClassmateItem {
  id: string;
  name: string;
  email: string;
  section: string;
  skills: string;
  fraternity: string;
}

export function CourseTabsWorkspace({
  course,
  studentId,
  sessions,
  posts,
  classmates,
  courseAnnouncements = [],
  nowIso,
  initialTab,
}: {
  course: {
    id: string;
    code: string;
    title: string;
    faculty: string;
    mode: string;
    credits: number;
    progressPct: number;
  };
  studentId: string;
  sessions: SessionItem[];
  posts: CoursePostItem[];
  classmates: ClassmateItem[];
  courseAnnouncements?: CourseAnnouncementItem[];
  nowIso: string;
  initialTab?: string;
}) {
  type TabKey = "sessions" | "feed" | "resources" | "people";
  const validTabs: TabKey[] = ["sessions", "feed", "resources", "people"];
  const [tab, setTabState] = useState<TabKey>(
    validTabs.includes(initialTab as TabKey) ? (initialTab as TabKey) : "sessions"
  );
  // Keep the tab in the URL so refresh, back, and shared links land on the same view.
  function setTab(next: TabKey) {
    setTabState(next);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", next);
    window.history.replaceState(null, "", url);
  }

  const tabs: { key: TabKey; label: string; count?: number; icon: CoachIconName }[] = [
    { key: "sessions", label: "Sessions", count: sessions.length, icon: "sessions" },
    { key: "feed", label: "Discussion", count: posts.length, icon: "messages" },
    { key: "resources", label: "Brief & resources", icon: "resources" },
    { key: "people", label: "People", count: classmates.length, icon: "classmates" },
  ];

  const todayKey = dayKey(nowIso);
  const nowMins = istMinutes(nowIso);
  const hasEnded = (s: SessionItem) =>
    dayKey(s.date) < todayKey || (dayKey(s.date) === todayKey && toMinutes(s.endTime) <= nowMins);
  // One list in course order. The first session that has not ended is "Next".
  const nextIndex = sessions.findIndex((s) => !hasEnded(s));
  const nextRef = useRef<HTMLLIElement | null>(null);

  // Open the list at the next session so finished ones sit above the fold, not in the way.
  useEffect(() => {
    if (tab === "sessions" && nextIndex > 2) {
      nextRef.current?.scrollIntoView({ block: "start" });
    }
    // Only when the Sessions tab is shown; data refreshes should not yank the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  function renderSessionRow(session: SessionItem, index: number) {
    const base = `/courses/${course.code}/sessions/${session.id}`;
    const past = hasEnded(session);
    const isNext = index === nextIndex;
    const outline =
      "rounded-[var(--radius-sm)] border border-[var(--border-strong)] px-3 py-1.5 text-[length:var(--text-sm)] font-medium transition-colors hover:bg-[var(--bg-hover)]";
    const filled =
      "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--accent-primary)] px-3 py-1.5 text-[length:var(--text-sm)] font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-primary-hover)]";
    return (
      <li
        key={session.id}
        ref={isNext ? nextRef : undefined}
        className={`flex scroll-mt-24 flex-col justify-between gap-3 rounded-[var(--radius-md)] border p-3.5 sm:flex-row sm:items-center ${
          isNext
            ? "border-[var(--accent-primary)]/60 bg-[var(--accent-soft)]"
            : past
            ? "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {isNext && (
              <span className="rounded bg-[var(--accent-primary)] px-1.5 py-0.5 text-[length:var(--text-xs)] font-semibold text-[var(--accent-ink)]">
                Next
              </span>
            )}
            <Link
              href={`${base}${past ? "?tab=notes" : ""}`}
              className={`text-[length:var(--text-base)] font-medium hover:text-[var(--accent-primary)] ${
                past ? "text-[var(--text-secondary)]" : ""
              }`}
            >
              {session.title}
            </Link>
            {session.weightagePct ? (
              <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[length:var(--text-xs)] font-semibold text-[var(--accent-primary)]">
                {session.weightagePct}% of grade
              </span>
            ) : null}
          </div>
          <div className="tnum mt-0.5 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            {fmtDayMonth(session.date)} · {session.startTime} – {session.endTime} · {session.room}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {past ? (
            <Link href={`${base}?tab=notes`} className={`${outline} inline-flex items-center gap-1.5`}>
              <img src="/assets/coach/allySide.svg" alt="" aria-hidden className="h-4 w-4 shrink-0 object-contain" />
              Watch with Ally
            </Link>
          ) : (
            <Link
              href={`${base}?view=materials`}
              className={isNext ? filled : `${outline} inline-flex items-center gap-1.5`}
            >
              <CoachIcon name="resources" className="h-4 w-4" />
              Pre-read
            </Link>
          )}
          <Link href={`${base}?view=deck`} className={outline}>
            Slides
          </Link>
        </div>
      </li>
    );
  }

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="Course sections" className="flex gap-1 overflow-x-auto whitespace-nowrap border-b border-[var(--border-subtle)]">
        {tabs.map((t) => {
          const selected = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setTab(t.key)}
              className={`-mb-px inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-[length:var(--text-sm)] font-medium transition-colors ${
                selected
                  ? "border-[var(--accent-primary)] text-[var(--accent-primary)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <CoachIcon name={t.icon} className="h-4 w-4" />
              {t.label}
              {t.count !== undefined && (
                <span className="tnum text-[length:var(--text-xs)] text-[var(--text-muted)]">{t.count}</span>
              )}
            </button>
          );
        })}
      </div>

      {tab === "sessions" &&
        (sessions.length === 0 ? (
          <p className="rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] p-6 text-center text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            No sessions scheduled for this course yet.
          </p>
        ) : (
          <ol className="space-y-2.5">{sessions.map((x, i) => renderSessionRow(x, i))}</ol>
        ))}

      {/* Tab 2: r/[code] Subreddit Feed */}
      {tab === "feed" && (
        <CourseSubredditFeed
          courseId={course.id}
          courseCode={course.code}
          studentId={studentId}
          sessions={sessions}
          initialPosts={posts}
          courseAnnouncements={courseAnnouncements}
        />
      )}

      {/* Tab 3: Brief & Resources */}
      {tab === "resources" && (
        <section className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Course Brief</h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {course.title} ({course.code}) · {course.credits} Credits · {course.mode} modality
              taught by {course.faculty}. All session slide decks and pre-reads are indexed below.
            </p>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Session Decks &amp; Materials
            </h3>
            <div className="mt-2.5 space-y-2">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs"
                >
                  <span className="font-medium text-[var(--text-primary)]">{s.title}</span>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/courses/${course.code}/sessions/${s.id}?view=deck`}
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Open Deck
                    </Link>
                    <Link
                      href={`/courses/${course.code}/sessions/${s.id}?view=materials`}
                      className="text-[var(--text-secondary)] hover:underline"
                    >
                      Pre-Read
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tab 4: People (Faculty + Classmates for group formation) */}
      {tab === "people" && (
        <section className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[var(--accent-primary)]" />
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                Faculty &amp; Enrolled Classmates
              </h2>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--accent-primary)]/25 bg-[var(--bg-elevated)] p-3 text-xs">
            <div className="font-semibold text-[var(--accent-primary)]">Course Faculty</div>
            <div className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
              {course.faculty}
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {classmates.map((peer) => (
              <div
                key={peer.id}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[var(--text-primary)]">{peer.name}</span>
                    <span className="rounded bg-[var(--bg-canvas)] px-1.5 py-0.5 text-xs text-[var(--text-muted)]">
                      {peer.section}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">{peer.skills}</div>
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2 text-xs text-[var(--text-muted)]">
                  <span>Fraternity: {peer.fraternity}</span>
                  <span className="inline-flex items-center gap-1 text-[var(--accent-primary)]">
                    <Mail className="h-3 w-3" /> {peer.email}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
