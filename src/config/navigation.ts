export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  section: "primary" | "academics" | "campus" | "career" | "tools";
  badge?: string;
  short?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", href: "/", icon: "LayoutDashboard", section: "primary" },
  { id: "courses", label: "Courses", href: "/courses", icon: "BookOpen", section: "academics" },
  { id: "schedule", label: "Schedule", href: "/schedule", icon: "Calendar", section: "academics" },
  { id: "tasks", label: "To-Do & Tasks", href: "/tasks", icon: "CheckSquare", section: "academics" },
  { id: "announcements", label: "Announcements", href: "/announcements", icon: "Megaphone", section: "academics" },
  { id: "cowork", label: "Cowork Rooms", href: "/cowork", icon: "Building2", section: "campus" },
  { id: "jobs", label: "Job Board", short: "Jobs", href: "/jobs", icon: "Briefcase", section: "career" },
  { id: "support", label: "Help & Support", href: "/support", icon: "LifeBuoy", section: "tools" },
];

export const MOBILE_NAV_IDS = ["dashboard", "courses", "schedule", "cowork", "jobs"];
