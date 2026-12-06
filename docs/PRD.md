# Coach LMS Reimagined — Product Requirements Document

**Status:** Draft v2 · **Date:** 2026-12-06 · **Owner:** Akshat Dhaundiyal
**Scope:** Home and Courses only (Course index, Course page, Session page with Lecture Lens)
**Companion doc:** `ARCHITECTURE_AND_SCOPE.md` (design decisions, data model, repo map)

---

## 1. Summary

Coach (`coach.mastersunion.org`) is the student portal at Masters' Union. Students open it to find out what is on, what is due, and to watch or revisit classes.

**Coach LMS Reimagined** is a redesigned, database-backed front end for Coach. This PRD covers two areas:

1. **Home**, which answers "what's next, then what's due" without any navigation.
2. **Courses**, covering the course list, the course page and the session page with **Lecture Lens**, a study workspace for recordings, slides, notes and quizzes.

It keeps Coach's information architecture and data (the 13 Term 3 courses, real sessions and assignments) so the new UI never disagrees with Coach.

## 2. Problem

- Students have to hunt for the next class, its venue and what is due soon.
- Course pages make it hard to see where you are: which sessions are done, which is next, and what is overdue.
- Reviewing a finished class means a recording and slides with no help finding the right part, taking notes or testing yourself.
- Questions about a session have no obvious place to go, so they get lost.

The student problem board (`coach-problem-board.vercel.app`) holds 68 reported pain points. The full list is not in this repo. Section 10 asks for it to be exported so each requirement below can be traced to a specific item.

## 3. Goals and non-goals

### Goals
1. Show the next event, today's schedule and the most urgent to-dos on one screen.
2. Let a student see their course progress and next action on the course list and the course page.
3. Make a finished session reviewable: watch, read, take notes, check understanding, ask questions.
4. Match Coach's data exactly for courses, sessions and assignments.
5. Keep the code editable in isolation: no hardcoded data in UI components, and each feature changeable without reading unrelated code.

### Non-goals
- Cowork booking, job board, support, global search, peer directory, campus QR and the standalone to-do and schedule pages. They are out of scope for this PRD.
- Replacing Coach's backend or becoming the system of record for grades, attendance or fees.
- Faculty or admin tooling.
- Real AI answers in v1. Lens summaries, Quiz and Ally use labelled sample content until a model integration is scoped.

## 4. Users

| Persona | Needs |
|---|---|
| **Term student (primary)** | See what's next and what's due; track course progress and attendance; revisit lectures; ask questions. |
| **Placement-track student** | Find Placement-mode courses and their sessions quickly. |

Faculty and program office users are out of scope for v1.

## 5. Requirements

Priority: **P0** = ships in v1, **P1** = next, **P2** = later.

### 5.1 Home (`/`)

Information order is "what's next, then what's due".

| Pri | Requirement |
|---|---|
| P0 | **Next up hero** (`NextUpHero`): the first event that has not finished, with countdown, venue, and a link to the course or pre-read. Attendance and fraternity points appear as a quiet footer line. |
| P0 | **Daily schedule** (`DailySchedulePanel`): 5-day strip with finished and live states, below the hero. |
| P0 | **To-do card** (`TodoCard`): one list that opens on the most urgent non-empty bucket (Overdue > Today > Upcoming > Optional). It replaces the old Upcoming Assignments panel. |
| P0 | **Announcement channels**, a secondary left rail, with threaded replies (`POST /api/announcements/replies`). |
| P0 | **Mobile order:** hero, to-do, then channels. |
| P0 | **"Next" rule:** an event is upcoming only if its date is after today, or it is today and its end time is later than now (IST). It is never "the first row" or "date >= today". |
| P1 | Real EVENT / ASSESSMENT / HOLIDAY calendar data in place of seed data. Session events already come from the course sessions. |

### 5.2 Course index (`/courses`)

| Pri | Requirement |
|---|---|
| P0 | Course cards or list rows show type badge, code, title, faculty, section, progress (`done/total` with bar), attendance, and a next-session / next-deadline line. |
| P0 | Filters for Class Type, Course Type and Faculty, plus search, group-by-domain and a card/list toggle. The filter panel is collapsed by default behind a "Filters" button with an active-count badge. |
| P0 | Class Type counts overlap as on Coach (Placement courses also count as InClass). |
| P0 | Attendance shows nothing until a class has been held. |
| P1 | Confirm Course Type counts against Coach (Core 11 / Industry 2). Only two Industry courses are confirmed so far. |

### 5.3 Course page (`/courses/[code]`)

| Pri | Requirement |
|---|---|
| P0 | Header with progress and attendance. |
| P0 | Tabs for Sessions, Discussion, Brief & resources and People, synced to `?tab=`. |
| P0 | One session list in course order (Session 1 to N, never regrouped or reversed). Finished rows are quieter and offer "Watch with Lens". The first unfinished row is tagged "Next" and carries the only filled button. The page opens scrolled to it. |
| P0 | Deadlines in the right column, overdue first and in red. |
| P0 | Course discussion feed (`CourseSubredditFeed`): posts with flair, pinning and upvotes (`POST /api/course-posts`). |
| P1 | Attach slide and recording files to the courses added from Coach (`deckUrl` and `recordingUrl` are empty today). |

### 5.4 Session page and Lecture Lens (`/courses/[code]/sessions/[id]`)

| Pri | Requirement |
|---|---|
| P0 | **Stage** on the left switches between Recording, Slides and Pre-read. Chapters, Transcript and Discussion sit beneath it. |
| P0 | **Lens panel**, sticky on the right, with Summary, Notes, Quiz and Ask Ally. |
| P0 | **Deep links:** `?tab=notes\|summary\|quiz\|ask\|transcript\|doubts` and `?view=deck\|materials`. |
| P0 | **Session discussion** (`POST /api/discussions`): class-board or private questions, anonymous option, upvotes, and faculty answers with open/answered status. |
| P0 | Chapters, transcript and quiz are labelled "Sample" in the UI while they are fixtures. |
| P1 | Real chapters, transcript and quiz generated from each recording. |
| P1 | Notes saved per student. They are in-memory only today. |
| P2 | Real Ally Q&A and generated summaries, with sources shown. |

## 6. Design requirements

- **Theme:** dark, warm near-black surfaces with Masters' Union gold (`#FFC61C`). Inter is the typeface. One cool accent (`--ally`) is reserved for Ally and AI surfaces. Tokens live in `src/styles/tokens.css`.
- **Type:** 12px minimum, up to 32px, using the token scale and no raw pixel sizes.
- **Dates:** all dates and times go through `src/lib/format.ts`, pinned to IST. Server pages call `await io()` before reading the clock and pass `nowIso` down.
- **Icons:** Coach's icon set through `<CoachIcon>`. Navigation uses lucide.
- **Motion:** a single entrance animation (`.rise-in`), with reduced motion respected.
- **Accessibility:** visible focus states and keyboard access to every action, with contrast checked on the dark theme.
- **Responsive:** works on mobile with the bottom nav.

## 7. Data

- `Course` carries the fields Coach's list shows: `section`, `sessionsDone`, `sessionsTotal`, `courseType` (Core | Industry), `mode` (InClass | Placement), `attendancePct` (nullable) and `domain`. `domain` is our own grouping and not a Coach field.
- `Session`, `SessionDiscussion`, `CoursePost`, `Task`, `Announcement`, `AnnouncementReply` and `CalendarEvent` back the pages above.
- **Source of truth:** the 13 Term 3 courses and their sessions and assignments are copied from Coach (`prisma/coach-courses.ts`, `prisma/coach-sessions.ts`). Every SESSION `CalendarEvent` is rebuilt from those sessions, so Home and the course pages cannot disagree.
- `npx tsx prisma/add-coach-courses.ts` refreshes only that data and is idempotent. `prisma/seed.ts` wipes and reseeds everything.

## 8. Technical requirements

- **Stack:** Next.js 16 (App Router, Cache Components), TypeScript, Tailwind 4, Prisma. Dynamic database routes use `export const instant = false;`.
- **No mock data in components.** Every view queries the database. The Lens fixtures are the only exception, and they are labelled.
- **Mutations** go through route handlers in `src/app/api/` (`discussions`, `course-posts`, `announcements/replies`) and check that the signed-in student owns the record.
- **Authentication:** the current student is a seed user. Real sign-in is required before any real student data is stored.
- **Database:** SQLite is what the docs describe. The working tree has an uncommitted change in `prisma/schema.prisma` moving the datasource to PostgreSQL. See Open questions.
- **Windows:** build with `npx next build --webpack`, and stop `next dev` before `npx prisma generate`.

## 9. Success metrics

| Metric | Target (proposed) | How measured |
|---|---|---|
| Time to find the next class and its venue | 0 clicks; visible on Home | Manual check |
| Finding the next session in a course | Page opens on it, with no scrolling | Manual check |
| Data agreement | 0 mismatches between Home and the course pages | Automated check on seeded data |
| Student preference | Majority prefer it to current Coach in a 10-student side-by-side test | Interview |
| Lens use | Most students who open a finished session use at least one Lens tab | Usage events (needs instrumentation) |

These targets are proposals; the owner should confirm or replace them.

## 10. Open questions

1. **Pain-point list.** Export the 68 problem-board items into `docs/` so requirements can be traced to them.
2. **Database.** Is the move to PostgreSQL intended for v1? The README and architecture doc still say SQLite.
3. **Lens content.** Where will real chapters, transcripts and quizzes come from: manual authoring, Coach's data, or generation?
4. **Auth.** Which identity provider will be used, if this goes beyond a prototype?
5. **Metrics.** Are the targets in §9 acceptable?

## 11. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Coach changes its data and our copy goes stale | Wrong sessions shown | Keep the idempotent loaders; move to a data feed if one is offered |
| Lens fixtures mistaken for real content | Misleading study material | Keep the "Sample" labels until real data lands |
| Seed user stands in for real auth | Cannot go live | Gate launch on real sign-in |
| "Next" logic wrong near class end times | Student sees a finished class as next | Keep the end-time rule and cover it with a test |
