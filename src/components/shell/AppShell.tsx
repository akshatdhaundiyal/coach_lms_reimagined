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
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <TopBar
        studentName={student.name}
        term={student.term}
        points={student.points}
      />
      <div className="flex min-w-0 flex-1">
        <Sidebar
          studentName={student.name}
          cohort={student.cohort}
          section={student.section}
        />
        <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 p-4 pb-20 lg:p-8">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
