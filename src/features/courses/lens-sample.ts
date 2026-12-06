// SAMPLE lecture-lens content. The schema stores only `transcriptSummary` per session, so
// chapters, transcript lines and the practice question below are placeholders shown with a
// "Sample" label in the UI. Replace with a `SessionChapter` / `TranscriptLine` / `QuizItem`
// table when the recording pipeline exists; the component props already match these shapes.

export interface Chapter {
  seconds: number;
  label: string;
}
export interface TranscriptLine {
  seconds: number;
  text: string;
}
export interface QuizItem {
  question: string;
  options: string[];
  answerIndex: number;
  explain: string;
}

export const SAMPLE_CHAPTERS: Chapter[] = [
  { seconds: 0, label: "Session framing & context" },
  { seconds: 252, label: "Core activation funnel breakdown" },
  { seconds: 1125, label: "D7 retention & aha-moment analysis" },
  { seconds: 2530, label: "Case discussion & Q&A" },
];

export const SAMPLE_TRANSCRIPT: TranscriptLine[] = [
  { seconds: 0, text: "Let's get started. Today we connect activation to the retention curves from last session." },
  { seconds: 252, text: "Let's break down the core activation funnel and where users drop off." },
  { seconds: 1125, text: "Notice how D7 retention stabilises once the aha-moment is reached in the first session." },
  { seconds: 2530, text: "Open floor: pick one funnel step you would instrument first, and say why." },
];

export const SAMPLE_QUIZ: QuizItem = {
  question: "Which metric best captures early product-market fit in a B2C cohort?",
  options: [
    "Total registered users",
    "D7 retention of activated users",
    "Monthly page views",
    "Support tickets closed",
  ],
  answerIndex: 1,
  explain:
    "Retention of users who reached the aha-moment shows people come back without prompting, which is what fit looks like early on.",
};

export const mmss = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
