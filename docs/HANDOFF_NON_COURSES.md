---
artifact_contract: "ce-handoff/v1"
created_at: "2026-12-06T09:45:00Z"
title: "Coach LMS Reimagined — Non-Courses Scope Handoff"
summary: "Handoff for all non-course features (Cowork booking, Job Board, Global Search, Union Network, Campus QR, Interactive To-Do, Support Escalation, and Home/Announcements polish)."
keywords: ["coach-lms", "nextjs", "prisma", "cowork", "jobs", "search", "union-network", "support"]
cwd: "d:\\lab\\projects\\coach_lms_reimagined"
resume_focus: "Implement remaining non-course Coach LMS features (Cowork booking, Job Board, Global Search CTRL+K, Union Network, Campus QR, Interactive To-Do, Support)"
---

# Session Handoff — Everything Outside `/courses`

## 1. Objective & Scope Boundary
- **This handoff covers:** All features **outside** the `Courses` + `Lecture Lens` + `r/[code]` domain (which remains owned by the original session).
- **Authoritative scope & architecture doc:** Read `docs/ARCHITECTURE_AND_SCOPE.md` first for the full project design, visual system, and repository map.

## 2. Current State (What Exists Now)
All routes below are **built, database-backed (SQLite + Prisma), and type-checked** (`npx next build --webpack` and `npx tsc --noEmit` passed), but currently **read-only** for non-course pages:
- **Home (`/`):** hero-first layout (Next up, schedule, one to-do list; channels as a secondary rail) (`src/app/page.tsx`, `src/features/dashboard/DiscordDashboardWorkspace.tsx`) with `NextUpHero`, `DailySchedulePanel`, `TodoCard` and `AnnouncementsChannelRail` (`UpcomingAssignmentsPanel` and `NextUpStatusCard` were removed), plus working `POST /api/announcements/replies` threads.
- **Schedule (`/schedule`):** Weekly time-grid calendar (`src/features/schedule/ScheduleCard.tsx`, `src/app/schedule/page.tsx`) with `Day | Week | Month` toggle and category filters.
- **Cowork (`/cowork`):** Read-only display of rooms grouped by venue (`CDS`, `CB`, `DLF`) and current student's bookings (`src/app/cowork/page.tsx`).
- **Job Board (`/jobs`):** Read-only list showing `Active` vs `Expired` badge and fixed `>=` experience eligibility check (`src/app/jobs/page.tsx`).
- **To-Do (`/tasks`):** Read-only tabbed list separating graded/required tasks from optional Coach Forms (`src/app/tasks/page.tsx`, `src/features/todo/TodoCard.tsx`).
- **Support (`/support`):** Read-only ticket list showing status, assigned owner, and ETA (`src/app/support/page.tsx`).
- **TopBar (`src/components/shell/TopBar.tsx`):** Has non-functional UI triggers for `Type to search... (CTRL + K)`, Notifications (`24`), `Ally`, and `QrCode` (Campus QR).

## 3. Unfinished / Next Work (From Problem Board)
1. **Interactive Cowork Room Booking (`/cowork`):**
   - Add time-first search (pick date + time window across `CDS`, `CB`, `DLF`).
   - Add `POST /api/cowork/bookings` & `DELETE /api/cowork/bookings/[id]` with **strict ownership checks** (`studentId` verified), flexible 1–2 hour slots, and no exposure of other students' booking titles/PII (fixes problem-board issues #21, #27, #45, #56, #61, #63, #66, #67, #68).
2. **Global `CTRL + K` Command Palette (`TopBar.tsx`):**
   - Search across Courses, Sessions, Announcements, Cowork Rooms, Jobs, and App Tools (fixes #10).
3. **Job Board & Profile Polish (`/jobs`):**
   - Separate `Active` and `Expired` tabs (#53), add `Show Interest` persistence (`JobApplication` model), domain-aligned job alerts (#43), and alphanumeric roll number support (#42).
4. **Union Network (`/network`) & Unified Campus QR Modal (`TopBar.tsx`):**
   - Peer directory filterable by `skills`, `workExYears`, and `fraternity` (#3, #33).
   - Campus QR pass modal for `CDS`, `CB`, `DLF`, `Woco` (#39).
5. **Interactive To-Do (`/tasks`) & Support (`/support`):**
   - Toggle task completion (`PATCH /api/tasks/[id]`), Group Assignment Team Builder (#35), create new support tickets, and add visible Escalation Matrix (#58).

## 4. Operational Notes & Warnings
- **Next.js 16.5.0 (`cacheComponents` enabled):** Dynamic DB routes use `export const instant = false;` (do **not** use `export const dynamic = "force-dynamic"`).
- **Windows Build & Prisma:**
  - Always build with `npx next build --webpack` (Turbopack hits Windows symlink/junction `EPERM` on `@prisma/client`).
  - If `npm run dev` is running on Windows, `npx prisma generate` will fail with `EPERM` on `query_engine-windows.dll.node` until `node.exe` processes are stopped.
- **Courses boundary:** `src/app/courses/**` and `src/features/courses/**` were redesigned on 2026-12-06 (see `docs/ARCHITECTURE_AND_SCOPE.md`, sections 2-5); coordinate before large changes there.
- **Shared conventions (added 2026-12-06):** format dates only with `src/lib/format.ts` (IST); call `await io()` before reading the current time in a server page; `TodoCard` needs a `nowIso` prop; use `<CoachIcon>` for Coach icons; 12px minimum text; use design tokens, not raw colours.
