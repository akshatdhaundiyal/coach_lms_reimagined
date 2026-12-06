// Adds/updates the Coach course list WITHOUT wiping other data: `npx tsx prisma/add-coach-courses.ts`
import { PrismaClient } from "@prisma/client";
import { upsertCoachCourses } from "./coach-courses";
import { loadCoachSessions } from "./coach-sessions";

const prisma = new PrismaClient();
upsertCoachCourses(prisma)
  .then(() => loadCoachSessions(prisma))
  .then(async () => {
    console.log("courses:", await prisma.course.count(), "sessions:", await prisma.session.count(), "tasks:", await prisma.task.count());
  })
  .finally(() => prisma.$disconnect());
