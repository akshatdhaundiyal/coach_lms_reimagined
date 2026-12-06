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
}

export function Sidebar({ studentName }: SidebarProps) {
  const pathname = usePathname();
  const initials = studentName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <aside className="hidden lg:sticky lg:top-14 lg:flex lg:h-[calc(100vh-3.5rem)] lg:w-16 lg:shrink-0 lg:flex-col lg:items-center lg:border-r lg:border-[var(--border-subtle)] lg:bg-[var(--bg-surface)] lg:py-3">
      <nav className="flex flex-1 flex-col items-center gap-2 overflow-y-auto py-2">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              title={item.label}
              aria-label={item.label}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                isActive
                  ? "border border-[var(--accent-primary)]/50 bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                  : "text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <NavIcon name={item.icon} className="h-4 w-4" />
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col items-center gap-3 border-t border-[var(--border-subtle)] pt-3">
        <div
          title={studentName}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-semibold text-[var(--accent-primary)]"
        >
          {initials}
        </div>
        <button
          type="button"
          title="Log out"
          aria-label="Log out"
          className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
