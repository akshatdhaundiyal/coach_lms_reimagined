// Term 3 course list as shown on coach.mastersunion.org/courses (13 courses).
// Codes, titles, faculty, section, x/y progress and attendance are copied from the live page.
// `domain` is NOT on Coach's list view; it is our grouping for "Group by domain".
import type { PrismaClient } from "@prisma/client";

interface CoachCourse {
  code: string;
  title: string;
  faculty: string;
  mode: "InClass" | "Placement";
  courseType: "Core" | "Industry";
  domain: string;
  section: number;
  sessionsDone: number;
  sessionsTotal: number;
  attendancePct: number | null;
  credits: number;
}

export const COACH_COURSES: CoachCourse[] = [
  { code: "CEP1", title: "Career Enhancement Practicum", faculty: "", mode: "Placement", courseType: "Core", domain: "Career", section: 6, sessionsDone: 1, sessionsTotal: 1, attendancePct: 100, credits: 0 },
  { code: "CEP-GP", title: "CEP General Portfolio", faculty: "", mode: "Placement", courseType: "Industry", domain: "Career", section: 2, sessionsDone: 1, sessionsTotal: 1, attendancePct: 100, credits: 0 },
  { code: "DTP7306", title: "AI In Business - 3", faculty: "Mr. Ashwin Prasad", mode: "InClass", courseType: "Core", domain: "Technology", section: 6, sessionsDone: 5, sessionsTotal: 15, attendancePct: 80, credits: 3 },
  { code: "DTP7307", title: "Makers Lab", faculty: "Anant Prasad", mode: "InClass", courseType: "Core", domain: "Technology", section: 6, sessionsDone: 0, sessionsTotal: 5, attendancePct: null, credits: 1 },
  { code: "DTP7308", title: "Product Growth", faculty: "Mr. Bhanu Potta", mode: "InClass", courseType: "Industry", domain: "Technology", section: 1, sessionsDone: 5, sessionsTotal: 9, attendancePct: 100, credits: 2 },
  { code: "FIFI7303", title: "Financial Modelling - A", faculty: "", mode: "InClass", courseType: "Core", domain: "Finance & Economics", section: 6, sessionsDone: 0, sessionsTotal: 10, attendancePct: null, credits: 3 },
  { code: "MAST7306", title: "Digital Marketing - A", faculty: "Miss. Aparna Lal", mode: "InClass", courseType: "Core", domain: "Marketing & Sales", section: 6, sessionsDone: 1, sessionsTotal: 5, attendancePct: 100, credits: 1 },
  { code: "MAST7307", title: "Human Resource Management - B", faculty: "Prof. Tathagata Bhowmik", mode: "InClass", courseType: "Core", domain: "People & Strategy", section: 6, sessionsDone: 0, sessionsTotal: 5, attendancePct: null, credits: 2 },
  { code: "MAST7308", title: "Macroeconomics - A", faculty: "Dr. Garima Chaklader", mode: "InClass", courseType: "Core", domain: "Finance & Economics", section: 6, sessionsDone: 0, sessionsTotal: 10, attendancePct: null, credits: 3 },
  { code: "PGP0007", title: "Knowledge Sessions", faculty: "", mode: "InClass", courseType: "Core", domain: "General", section: 6, sessionsDone: 0, sessionsTotal: 0, attendancePct: null, credits: 0 },
  { code: "SAMA7303", title: "Market Research", faculty: "", mode: "InClass", courseType: "Core", domain: "Marketing & Sales", section: 6, sessionsDone: 3, sessionsTotal: 20, attendancePct: 100, credits: 4 },
  { code: "SAMA7304", title: "Science Of Selling - B", faculty: "Mr. Rishabh Ladha", mode: "InClass", courseType: "Core", domain: "Marketing & Sales", section: 6, sessionsDone: 3, sessionsTotal: 10, attendancePct: 100, credits: 2 },
  { code: "SAMA7306", title: "B2B Marketing", faculty: "", mode: "InClass", courseType: "Core", domain: "Marketing & Sales", section: 3, sessionsDone: 0, sessionsTotal: 10, attendancePct: null, credits: 2 },
];

// Our original demo courses keep their codes (sessions, tasks and calendar events point at
// them). They map onto four of Coach's 13 rows, so they take that row's faculty and counts.
const DEMO_COURSE_FIELDS: Record<string, Partial<CoachCourse>> = {
  "PRD-305": { credits: 2, faculty: "Mr. Bhanu Potta", sessionsDone: 5, sessionsTotal: 9, section: 1, courseType: "Industry", domain: "Technology" },
  "FIN-301": { credits: 2, faculty: "", sessionsDone: 0, sessionsTotal: 10, section: 6, domain: "Finance & Economics" },
  "ECO-302": { credits: 2, faculty: "Dr. Garima Chaklader", sessionsDone: 0, sessionsTotal: 10, section: 6, domain: "Finance & Economics" },
  "HRM-304": { credits: 1, title: "Human Resource Management - B", faculty: "Prof. Tathagata Bhowmik", sessionsDone: 0, sessionsTotal: 5, section: 6, domain: "People & Strategy" },
};

export async function upsertCoachCourses(prisma: PrismaClient) {
  for (const [code, data] of Object.entries(DEMO_COURSE_FIELDS)) {
    await prisma.course.updateMany({ where: { code }, data });
  }
  // Skip Coach rows that the four demo courses already stand in for.
  const standIns = new Set(["DTP7308", "FIFI7303", "MAST7307", "MAST7308"]);
  for (const c of COACH_COURSES) {
    if (standIns.has(c.code)) continue;
    const { code, ...rest } = c;
    await prisma.course.upsert({
      where: { code },
      update: rest,
      create: { code, ...rest, progressPct: c.sessionsTotal ? Math.round((c.sessionsDone / c.sessionsTotal) * 100) : 0 },
    });
  }
}
