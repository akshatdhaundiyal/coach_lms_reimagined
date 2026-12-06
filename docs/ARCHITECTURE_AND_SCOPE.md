# Coach LMS Reimagined — Scope, Architecture & Design Decisions

## 1. Project Goal
Redesign **Coach LMS** (`coach.mastersunion.org`) as a **modular, database-backed Next.js application** (`App Router + TypeScript + Tailwind CSS + Prisma + SQLite`) so:
- **Zero hardcoded mock data** lives in UI components—every view queries SQLite (`prisma/dev.db`) via Prisma.
- **Modular structure** allows an LLM or developer to edit any feature or theme token without reading unrelated code.
- **68 real student pain points** from `https://coach-problem-board.vercel.app/` directly inform each module's redesign.

---

## 2. Core Design Decisions (Established in Session)

### Visual & Spatial System
- **Theme:** Dark UI with Masters' Union gold (`#FFC61C`, matching Coach), Inter (the face Coach ships), tokens in `src/styles/tokens.css`. Surfaces are warm near-black, not pure black. One cool counter-accent (`--ally`) is reserved for Ally / AI surfaces.
- **Type scale:** 12px floor (`--text-xs`) up to 32px. Nothing in the product is smaller than 12px. Use `text-[length:var(--text-sm)]` style classes, not raw pixel sizes.
- **Dates:** every date/time goes through `src/lib/format.ts`, which pins to IST. Never call `toLocaleDateString()` in a component (it caused hydration errors). Server pages read the clock with `await io()` first (Next 16 Cache Components) and pass `nowIso` down as a prop.
- **Icons:** Coach's own icon set lives in `public/assets/coach/` and is rendered with `<CoachIcon name="..." />` (`src/components/ui/CoachIcon.tsx`), a CSS mask so the glyph takes `currentColor`. Add new names to its `FILES` map. Navigation still uses lucide.
- **Motion:** one entrance (`.rise-in`), reduced-motion respected.

### Home (`/`)
Information order is "what's next, then what's due":
1. **Centre top:** `NextUpHero` - the first event that has not finished (countdown, venue, open course / pre-read), with attendance and fraternity points as a quiet footer line.
2. **Centre below:** `DailySchedulePanel` - 5-day strip, finished/live states.
3. **Right rail:** `TodoCard` - one list; opens on the most urgent non-empty bucket (Overdue > Today > Upcoming > Optional). The old Upcoming Assignments panel was removed as a duplicate.
4. **Left rail:** announcement channels (secondary). On mobile the order is hero, to-do, then channels.

### Courses
- **Index (`/courses`):** matches Coach's list. 13 courses; cards show type badge, code, title, faculty, Section, Progress (`done/total` + bar), Attendance, plus our next-session / next-deadline line. Filters (Class Type, Course Type, Faculty), search, Group by domain and a card/list toggle live in `CourseListView.tsx`; the filter panel is **collapsed by default** behind a "Filters" button with an active-count badge. Class Type counts overlap like Coach (Placement courses also count as InClass).
- **Course (`/courses/[code]`):** header with progress and attendance, tabs (Sessions, Discussion, Brief & resources, People) synced to `?tab=`, sessions in one list in course order (Session 1 to N, never regrouped or reversed): finished rows are quieter with "Watch with Lens", the first unfinished row is tagged "Next" with the only filled button, and the page opens scrolled to it, Deadlines in the right column (overdue shown first and in red). The course-as-subreddit feed (`CourseSubredditFeed`) is unchanged.
- **Session + Lecture Lens (`/courses/[code]/sessions/[id]`):** stage (Recording / Slides / Pre-read) on the left, with Chapters / Transcript / Discussion beneath; a sticky Lens panel on the right with Summary, Notes, Quiz, Ask Ally. Deep links `?tab=notes|summary|quiz|ask|transcript|doubts` and `?view=deck|materials` work. Chapters, transcript lines and the quiz are **sample fixtures** in `lens-sample.ts` (labelled "Sample" in the UI); notes are in-memory only.

### Current-time rule for "next"
A session or event is upcoming only if its date is after today, or it is today and its end time is later than now (IST). Do not use "first row" or "date >= today".

---

## 3. Data Model Notes
`Course` carries the fields Coach's list shows: `section`, `sessionsDone`, `sessionsTotal`, `courseType` (Core | Industry), `mode` (InClass | Placement), `attendancePct` (nullable: Coach shows none until a class is held) and `domain`. **`domain` is our own grouping**, not a Coach field. `progressPct` is legacy and still used by the course header.

### Seed and Coach data
- `prisma/seed.ts` - full reseed. **Wipes** students, posts, replies and discussions. It ends by calling the two loaders below.
- `prisma/coach-courses.ts` - the 13 Term 3 courses copied from coach.mastersunion.org/courses. Four courses keep our original codes (`PRD-305`, `FIN-301`, `ECO-302`, `HRM-304`) because discussions and calendar events reference them; they ARE Coach's DTP7308, FIFI7303, MAST7308 and MAST7307 and use that data.
- `prisma/coach-sessions.ts` - real sessions and assignments for all courses with sessions (the 9 added ones plus the four above), copied from each course's Coach page on 2026-12-06. It also **rebuilds every `CalendarEvent` with category SESSION from these sessions**, so Home and /schedule never disagree with the course pages. Reloading replaces the old sessions of those courses, which cascades to their `SessionDiscussion` rows. Session `weightagePct` is only set for Science of Selling (Coach says every session is 5%). The Session model has no faculty column, so per-session faculty is not stored.
- `npx tsx prisma/add-coach-courses.ts` - applies both loaders **without wiping anything else**. It is idempotent (it replaces only those courses' sessions and tasks).
- After a schema change on Windows, stop `next dev` before `npx prisma generate` (EPERM on the query engine DLL), then `npx prisma db push`.

## 4. Repository Map
- `prisma/schema.prisma`, `seed.ts`, `coach-courses.ts`, `coach-sessions.ts`, `add-coach-courses.ts` - schema and data (see above).
- `src/config/navigation.ts` - single source of truth for sidebar and mobile nav (`short` is the mobile label).
- `src/styles/tokens.css`, `src/app/globals.css` - design tokens, type scale, focus/selection/scrollbar theming.
- `src/lib/format.ts` - IST date helpers. `src/components/ui/CoachIcon.tsx` - Coach icon set.
- `src/components/shell/` - `AppShell`, `Sidebar`, `TopBar`, `MobileNav`, `NavIcon`.
- `src/features/` - `dashboard/` (`NextUpHero`, `DailySchedulePanel`, announcement rail/views), `courses/` (`CourseListView`, `CourseTabsWorkspace`, `SessionLensWorkspace`, `lens-sample.ts`, feed, discussion panel), `todo/`, `schedule/`, `announcements/`.
- `src/app/api/` - mutation endpoints (`discussions/`, `course-posts/`, `announcements/replies/`).
- `assets/references/` - saved snapshots of Coach pages. `HeroBanner.tsx` and `TopStrip.tsx` in `features/dashboard/` are unused leftovers.

## 5. Known Gaps
- Lecture Lens chapters / transcript / quiz are fixtures; notes are not persisted.
- Course Type counts: Coach shows Core 11 / Industry 2. We match only if the Industry courses are Product Growth and CEP General Portfolio (the two we could confirm).
- Faculty, venue and weightage per session are only partly known: Coach shows "To be decided" for most upcoming rooms, and Product Growth session 9's title is truncated on Coach's page (kept with an ellipsis).
- Announcements, cowork, jobs and the other calendar events (EVENT/ASSESSMENT/HOLIDAY) are still seed data.
- New-course Slides / Pre-read have no files attached (`deckUrl` / `recordingUrl` are empty).
