export const instant = false;
import { io } from "next/cache";
import { AppShell } from "@/components/shell/AppShell";
import { getActiveStudent } from "@/features/dashboard/queries";
import { TodoCard } from "@/features/todo/TodoCard";
import { prisma } from "@/lib/prisma";



export default async function TasksPage() {
  await io();
  const nowIso = new Date().toISOString();
  const [student, tasks] = await Promise.all([
    getActiveStudent(),
    prisma.task.findMany({
      include: { course: true },
      orderBy: [{ isMandatory: "desc" }, { dueDate: "asc" }],
    }),
  ]);

  if (!student) return null;

  return (
    <AppShell student={student}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">To-Do &amp; Tasks</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Graded assignments and mandatory quizzes are separated from optional Coach Forms.
          </p>
        </div>
        <TodoCard tasks={tasks} nowIso={nowIso} />
      </div>
    </AppShell>
  );
}

