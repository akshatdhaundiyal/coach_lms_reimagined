"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOBILE_NAV_IDS, NAV_ITEMS } from "@/config/navigation";
import { NavIcon } from "./NavIcon";

export function MobileNav() {
  const pathname = usePathname();
  const items = NAV_ITEMS.filter((item) => MOBILE_NAV_IDS.includes(item.id));

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:hidden">
      {items.map((item) => {
        const isActive =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.id}
            href={item.href}
            className={`flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium ${
              isActive ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"
            }`}
          >
            <NavIcon name={item.icon} className="h-4 w-4" />
            <span>{item.short ?? item.label.split(" ")[0]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
