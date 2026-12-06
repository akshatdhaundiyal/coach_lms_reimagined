# Coach LMS Reimagined

A database-backed redesign of Coach LMS (coach.mastersunion.org) built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind 4 and Prisma on SQLite.

Read `docs/ARCHITECTURE_AND_SCOPE.md` first (design decisions, data model, repo map, known gaps). `AGENTS.md` warns that this Next.js version has breaking changes; check `node_modules/next/dist/docs/` before writing framework code.

## Run it

```bash
npm install
npx prisma db push          # create/update prisma/dev.db
npx tsx prisma/seed.ts      # full reseed (wipes data) incl. the 13 Coach courses
npm run dev                 # http://localhost:3000
```

To refresh only the Coach course list, sessions and assignments without wiping anything else:

```bash
npx tsx prisma/add-coach-courses.ts
```

## Windows notes
- Build with `npx next build --webpack` (Turbopack hits symlink `EPERM` on `@prisma/client`).
- Stop `next dev` before `npx prisma generate`.

## Conventions
IST-only dates via `src/lib/format.ts`; `await io()` before reading the clock in server pages; Coach icons via `<CoachIcon>`; design tokens in `src/styles/tokens.css`; minimum text size 12px.
