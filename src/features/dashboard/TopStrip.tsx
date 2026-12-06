import Link from "next/link";
import { ArrowRight, BookOpen, MessageSquare, Sparkles, Star, Trophy } from "lucide-react";

interface TopStripProps {
  points: number;
  fraternity: string;
  fraternityPoints: number;
}

export function TopStrip({ points, fraternity, fraternityPoints }: TopStripProps) {
  return (
    <section className="grid gap-3 lg:grid-cols-12">
      {/* Left: Points & Fraternity */}
      <div className="grid grid-cols-2 gap-3 lg:col-span-4">
        <div className="flex flex-col justify-between rounded-xl border border-teal-500/25 bg-gradient-to-br from-teal-950/60 via-[var(--bg-surface)] to-[var(--bg-surface)] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-300">
            <Star className="h-3.5 w-3.5" />
            <span>My Points</span>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-[var(--text-primary)]">{points}</span>
            <span className="text-xs text-[var(--text-secondary)]">pts</span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-purple-500/25 bg-gradient-to-br from-purple-950/60 via-[var(--bg-surface)] to-[var(--bg-surface)] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
            <Trophy className="h-3.5 w-3.5" />
            <span>Fraternity</span>
          </div>
          <div className="mt-2">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[var(--text-primary)]">
                {fraternityPoints}
              </span>
              <span className="text-xs text-[var(--text-secondary)]">pts</span>
            </div>
            <div className="text-xs text-[var(--text-muted)]">{fraternity}</div>
          </div>
        </div>
      </div>

      {/* Middle: Quick Actions + Lecture Lens */}
      <div className="flex flex-col gap-2.5 lg:col-span-4">
        <div className="grid grid-cols-2 gap-2.5">
          <Link
            href="/courses"
            className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
              My Courses
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </Link>

          <Link
            href="/support"
            className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
          >
            <span className="flex items-center gap-2">
              <MessageSquare className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
              Messages
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </Link>
        </div>

        <Link
          href="/courses"
          className="flex items-center justify-between rounded-xl border border-[var(--accent-primary)]/30 bg-gradient-to-r from-[var(--bg-surface)] via-[var(--bg-elevated)] to-[var(--accent-soft)] px-3.5 py-2.5 hover:border-[var(--accent-primary)]/60"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                Lecture Lens <span className="font-normal text-[var(--text-muted)]">- Powered by AI</span>
              </div>
              <div className="text-xs tracking-wider text-[var(--accent-primary)]">
                NOTES · TRANSCRIPTS · QUIZZES
              </div>
            </div>
          </div>
          <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
        </Link>
      </div>

      {/* Right: Career Coach CTA */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-surface)] to-[#1a1610] p-4 text-center lg:col-span-4">
        <p className="text-xs font-medium text-[var(--text-primary)]">
          Your gateway from classroom to career
        </p>
        <Link
          href="/jobs"
          className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-1.5 text-xs font-semibold text-black hover:bg-[var(--accent-primary-hover)]"
        >
          Explore Career Coach
        </Link>
      </div>
    </section>
  );
}
