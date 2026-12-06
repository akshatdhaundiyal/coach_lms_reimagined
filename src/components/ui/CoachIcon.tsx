// Coach's own icon set (extracted from coach.mastersunion.org into /public/assets/coach).
// The source SVGs are single-colour, so we render them as a CSS mask: the glyph takes
// `currentColor`, which lets one asset serve idle, hover, and active states.

const FILES = {
  lens: "Lens logo_1780559665211.svg",
  summary: "summary_1781863982048.svg",
  notebook: "notebook_1781864170054.svg",
  quiz: "quiz_1781864250433.svg",
  ai: "ai_1781864311724.svg",
  sessions: "sessions_1778049568781.svg",
  assignments: "assignments_1778049630524.svg",
  grades: "grades_1778049757458.svg",
  messages: "messegs_1778052054346.svg",
  classmates: "viewClassmates_1778052131849.svg",
  announcements: "announcements_1778052208765.svg",
  resources: "resources_1778052276263.svg",
  brief: "courseBrief_1778049482351.svg",
  updates: "UpdatesIcon_1778048582557.svg",
  clock: "clockIcon.svg",
  alert: "alert.svg",
  hourglass: "hourGlass.svg",
  star: "star-08_1790069755952.svg",
  trend: "line-chart-up-02_1777619431851.svg",
} as const;

export type CoachIconName = keyof typeof FILES;

export function CoachIcon({
  name,
  className = "h-4 w-4",
}: {
  name: CoachIconName;
  className?: string;
}) {
  const url = `url("/assets/coach/${encodeURI(FILES[name])}")`;
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        WebkitMask: `${url} center / contain no-repeat`,
        mask: `${url} center / contain no-repeat`,
      }}
    />
  );
}
