import {
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckSquare,
  LayoutDashboard,
  LifeBuoy,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  BookOpen,
  Calendar,
  CheckSquare,
  Megaphone,
  Building2,
  Briefcase,
  LifeBuoy,
};

export function NavIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] ?? LayoutDashboard;
  return <Icon className={className} />;
}
