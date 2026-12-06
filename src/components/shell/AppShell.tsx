import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { MobileNav } from "./MobileNav";

interface AppShellProps {
  student: {
    name: string;
    cohort: string;
    section: string;
    term: number;
    points: number;
  };
  children: React.ReactNode;
}

export function AppShell({ student, children }: AppShellProps) {
  return (
    <div className="flex min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Sidebar
        studentName={student.name}
        cohort={student.cohort}
        section={student.section}
        term={student.term}
      />
      <div className="flex min-w-0 flex-1 flex-col pb-16 lg:pb-0">
        <TopBar
          studentName={student.name}
          term={student.term}
          points={student.points}
        />
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
