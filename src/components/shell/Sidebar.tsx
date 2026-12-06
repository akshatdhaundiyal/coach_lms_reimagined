"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { NAV_ITEMS } from "@/config/navigation";
import { NavIcon } from "./NavIcon";

interface SidebarProps {
  studentName: string;
  cohort: string;
  section: string;
  term: number;
}

export function Sidebar({ studentName, cohort, section, term }: SidebarProps) {
  const pathname = usePathname();
  const initials = studentName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-56 lg:shrink-0 lg:flex-col lg:border-r lg:border-[var(--border-subtle)] lg:bg-[var(--bg-surface)]">
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-[var(--border-subtle)] px-4">
        <Link href="/" title="Go to Home" className="flex items-center">
          <img
            src="/logo.png"
            alt="Masters' Union University"
            className="h-7 w-auto object-contain"
          />
        </Link>
        <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-xs text-[var(--text-muted)]">
          Term {term}
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              title={item.label}
              className={`flex h-10 items-center gap-3 rounded-xl px-3 text-sm transition-colors ${
                isActive
                  ? "border border-[var(--accent-primary)]/50 bg-[var(--accent-soft)] font-medium text-[var(--accent-primary)]"
                  : "border border-transparent text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <NavIcon name={item.icon} className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 border-t border-[var(--border-subtle)] p-3">
        <div
          title={studentName}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-semibold text-[var(--accent-primary)]"
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-[var(--text-primary)]">{studentName}</p>
          <p className="truncate text-xs text-[var(--text-muted)]">{cohort} · {section}</p>
        </div>
        <button
          type="button"
          title="Log out"
          aria-label="Log out"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
