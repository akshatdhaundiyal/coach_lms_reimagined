import Link from "next/link";
import { Bell, Globe, Menu, QrCode, Search, User } from "lucide-react";
import { CoachIcon } from "@/components/ui/CoachIcon";

interface TopBarProps {
  studentName: string;
  term: number;
  points: number;
}

export function TopBar({ studentName, term }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 px-4 backdrop-blur lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Toggle menu"
          className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <Link href="/" title="Go to Home" className="flex items-center">
            <img
              src="/logo.png"
              alt="Masters' Union University"
              className="h-7 w-auto object-contain"
            />
          </Link>
          <span className="hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs text-[var(--text-muted)] sm:inline-block">
            Term {term}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs text-[var(--text-muted)] md:flex md:w-72">
          <Search className="h-3.5 w-3.5" />
          <span>Type to search...</span>
          <kbd className="ml-auto rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">
            CTRL + K
          </kbd>
        </div>

        <button
          type="button"
          aria-label="Region"
          className="hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] sm:flex"
        >
          <Globe className="h-4 w-4" />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent-primary)] px-1 text-xs font-bold text-black">
            24
          </span>
        </button>

        <button
          type="button"
          title="Ask Ally"
          className="hidden h-8 items-center gap-1.5 rounded-full border border-[var(--ally)]/40 bg-[var(--ally-soft)] px-3 text-sm font-medium text-[var(--ally)] transition-colors hover:bg-[var(--ally)]/20 sm:flex"
        >
          <img src="/assets/coach/allySide.svg" alt="" aria-hidden className="h-4 w-4 shrink-0 object-contain" />
          <span>Ally</span>
        </button>

        <button
          type="button"
          aria-label="Campus QR"
          className="hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] sm:flex"
        >
          <QrCode className="h-4 w-4" />
        </button>

        <div
          title={studentName}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
        >
          <User className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}
