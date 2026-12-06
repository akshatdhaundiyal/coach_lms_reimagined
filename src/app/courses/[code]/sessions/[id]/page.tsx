import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { getActiveStudent } from "@/features/dashboard/queries";
import { SessionLensWorkspace } from "@/features/courses/SessionLensWorkspace";
import { fmtDayMonth } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function SessionDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string; id: string }>;
  searchParams: Promise<{ view?: string; tab?: string }>;
}) {
  const [{ code, id }, query] = await Promise.all([params, searchParams]);
  const [student, session] = await Promise.all([
    getActiveStudent(),
    prisma.session.findUnique({
      where: { id },
      include: {
        course: true,
        discussions: {
          include: { student: { select: { name: true } } },
          orderBy: [{ upvotes: "desc" }, { createdAt: "desc" }],
        },
      },
    }),
  ]);

  if (!student || !session || session.course.code !== code) notFound();

  return (
    <AppShell student={student}>
      <div className="space-y-5">
        <header className="rise-in">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            <Link href={`/courses/${code}`} className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> {session.course.title}
            </Link>
          </nav>
          <h1 className="mt-2 text-[length:var(--text-xl)] font-semibold leading-tight">{session.title}</h1>
          <p className="tnum mt-0.5 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            {session.course.faculty} · {fmtDayMonth(session.date)} · {session.startTime} – {session.endTime} ·{" "}
            {session.room}
            {session.weightagePct ? ` · ${session.weightagePct}% of grade` : ""}
          </p>
        </header>

        <div className="rise-in">
          <SessionLensWorkspace
            session={session}
            studentId={student.id}
            initialDiscussions={session.discussions}
            initialView={query.view}
            initialTab={query.tab}
          />
        </div>
      </div>
    </AppShell>
  );
}
