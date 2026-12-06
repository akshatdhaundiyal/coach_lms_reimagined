"use client";

import { useRef, useState } from "react";
import { ExternalLink, Send } from "lucide-react";
import { CoachIcon, type CoachIconName } from "@/components/ui/CoachIcon";
import {
  SessionDiscussionPanel,
  type DiscussionItem,
} from "./SessionDiscussionPanel";
import {
  SAMPLE_CHAPTERS,
  SAMPLE_QUIZ,
  SAMPLE_TRANSCRIPT,
  mmss,
} from "./lens-sample";

interface SessionData {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  room: string;
  weightagePct: number | null;
  transcriptSummary: string | null;
  recordingUrl: string | null;
  deckUrl: string | null;
}

type Stage = "video" | "deck" | "materials";
type BelowTab = "chapters" | "transcript" | "discussion";
type LensTab = "summary" | "notes" | "quiz" | "ask";

interface Note {
  id: number;
  at: number;
  text: string;
}

const LENS_TABS: { key: LensTab; label: string; icon: CoachIconName }[] = [
  { key: "summary", label: "Summary", icon: "summary" },
  { key: "notes", label: "Notes", icon: "notebook" },
  { key: "quiz", label: "Quiz", icon: "quiz" },
  { key: "ask", label: "Ask Ally", icon: "ai" },
];

// Old deep links (?tab=notes | transcript | doubts | quiz) keep working.
function resolveInitial(initialTab?: string): { lens: LensTab; below: BelowTab } {
  switch (initialTab) {
    case "transcript":
      return { lens: "summary", below: "transcript" };
    case "doubts":
    case "discussion":
      return { lens: "summary", below: "discussion" };
    case "quiz":
      return { lens: "quiz", below: "chapters" };
    case "ask":
      return { lens: "ask", below: "chapters" };
    case "summary":
      return { lens: "summary", below: "chapters" };
    default:
      return { lens: "notes", below: "chapters" };
  }
}

export function SessionLensWorkspace({
  session,
  studentId,
  initialDiscussions,
  initialView = "video",
  initialTab,
}: {
  session: SessionData;
  studentId: string;
  initialDiscussions: DiscussionItem[];
  initialView?: string;
  initialTab?: string;
}) {
  const start = resolveInitial(initialTab);
  const [stage, setStage] = useState<Stage>(
    initialView === "deck" || initialView === "materials" ? initialView : "video"
  );
  const [below, setBelow] = useState<BelowTab>(start.below);
  const [lens, setLens] = useState<LensTab>(start.lens);

  // Playback position drives chapter highlight and note timestamps.
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cursor, setCursor] = useState(0);

  function seek(seconds: number) {
    setCursor(seconds);
    setStage("video");
    const v = videoRef.current;
    if (v) {
      v.currentTime = seconds;
      void v.play().catch(() => {});
    }
  }

  const activeChapter = [...SAMPLE_CHAPTERS].reverse().find((c) => c.seconds <= cursor) ?? SAMPLE_CHAPTERS[0];

  // Notes
  const [notes, setNotes] = useState<Note[]>([]);
  const [draft, setDraft] = useState("");
  function addNote(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setNotes((prev) => [{ id: Date.now(), at: cursor, text }, ...prev]);
    setDraft("");
  }

  // Quiz
  const [picked, setPicked] = useState<number | null>(null);

  // Ally
  const [allyPrompt, setAllyPrompt] = useState("");
  const [allyMessages, setAllyMessages] = useState<{ role: "ally" | "user"; text: string }[]>([]);
  function askAlly(e: React.FormEvent) {
    e.preventDefault();
    const q = allyPrompt.trim();
    if (!q) return;
    setAllyMessages((prev) => [
      ...prev,
      { role: "user", text: q },
      {
        role: "ally",
        text:
          session.transcriptSummary ??
          "I don't have a transcript for this session yet. Check the slides or pre-read in the meantime.",
      },
    ]);
    setAllyPrompt("");
  }

  const stageButtons: { key: Stage; label: string; icon: CoachIconName }[] = [
    { key: "video", label: "Recording", icon: "lens" },
    { key: "deck", label: "Slides", icon: "sessions" },
    { key: "materials", label: "Pre-read", icon: "resources" },
  ];
  const belowTabs: { key: BelowTab; label: string }[] = [
    { key: "chapters", label: "Chapters" },
    { key: "transcript", label: "Transcript" },
    { key: "discussion", label: `Discussion ${initialDiscussions.length}` },
  ];

  const sampleBadge = (
    <span className="rounded bg-[var(--bg-hover)] px-1.5 py-0.5 text-[length:var(--text-xs)] font-medium text-[var(--text-secondary)]">
      Sample
    </span>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      <div className="min-w-0 space-y-4 lg:col-span-8">
        <div role="tablist" aria-label="Session material" className="inline-flex rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          {stageButtons.map((b) => (
            <button
              key={b.key}
              type="button"
              role="tab"
              aria-selected={stage === b.key}
              onClick={() => setStage(b.key)}
              className={`inline-flex items-center gap-2 rounded-[var(--radius-sm)] px-3.5 py-1.5 text-[length:var(--text-sm)] font-medium transition-colors ${
                stage === b.key
                  ? "bg-[var(--accent-primary)] text-[var(--accent-ink)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <CoachIcon name={b.icon} className="h-4 w-4" />
              {b.label}
            </button>
          ))}
        </div>

        {/* Stage */}
        <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {stage === "video" &&
            (session.recordingUrl ? (
              <video
                ref={videoRef}
                src={session.recordingUrl}
                controls
                className="h-full w-full bg-black"
                onTimeUpdate={(e) => setCursor(Math.floor(e.currentTarget.currentTime))}
              />
            ) : (
              <div className="max-w-sm px-6 text-center">
                <CoachIcon name="lens" className="mx-auto h-12 w-12 text-[var(--accent-primary)]" />
                <p className="mt-4 text-[length:var(--text-lg)] font-semibold">Recording isn&apos;t up yet</p>
                <p className="mt-1 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
                  Recordings usually post within a day of the session. Slides and the pre-read are available now.
                </p>
              </div>
            ))}
          {stage === "deck" && (
            <div className="max-w-sm px-6 text-center">
              <CoachIcon name="sessions" className="mx-auto h-12 w-12 text-[var(--accent-primary)]" />
              {session.deckUrl ? (
                <>
                  <p className="mt-4 text-[length:var(--text-lg)] font-semibold">Slide deck</p>
                  <a
                    href={session.deckUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent-primary)] px-4 py-2 text-[length:var(--text-sm)] font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-primary-hover)]"
                  >
                    Open slides <ExternalLink className="h-4 w-4" />
                  </a>
                </>
              ) : (
                <>
                  <p className="mt-4 text-[length:var(--text-lg)] font-semibold">No slides uploaded</p>
                  <p className="mt-1 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
                    Faculty haven&apos;t shared a deck for this session yet.
                  </p>
                </>
              )}
            </div>
          )}
          {stage === "materials" && (
            <div className="max-w-sm px-6 text-center">
              <CoachIcon name="resources" className="mx-auto h-12 w-12 text-[var(--accent-primary)]" />
              <p className="mt-4 text-[length:var(--text-lg)] font-semibold">Pre-read &amp; case material</p>
              <p className="mt-1 text-[length:var(--text-sm)] text-[var(--text-secondary)]">
                Nothing attached to this session yet.
              </p>
            </div>
          )}
        </div>

        {/* Below the stage: navigate the recording, or talk about it */}
        <section className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div role="tablist" aria-label="Session detail" className="flex gap-1 border-b border-[var(--border-subtle)] px-2">
            {belowTabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={below === t.key}
                onClick={() => setBelow(t.key)}
                className={`-mb-px border-b-2 px-3 py-3 text-[length:var(--text-sm)] font-medium transition-colors ${
                  below === t.key
                    ? "border-[var(--accent-primary)] text-[var(--accent-primary)]"
                    : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-4">
            {below === "chapters" && (
              <div>
                <div className="mb-2 flex items-center gap-2">{sampleBadge}</div>
                <ol className="space-y-1.5">
                  {SAMPLE_CHAPTERS.map((c) => {
                    const on = c === activeChapter;
                    return (
                      <li key={c.seconds}>
                        <button
                          type="button"
                          onClick={() => seek(c.seconds)}
                          className={`flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-left text-[length:var(--text-sm)] transition-colors ${
                            on
                              ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                              : "hover:bg-[var(--bg-hover)]"
                          }`}
                        >
                          <span className="tnum w-12 shrink-0 font-semibold text-[var(--accent-primary)]">
                            {mmss(c.seconds)}
                          </span>
                          <span>{c.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}

            {below === "transcript" && (
              <div>
                <div className="mb-2">{sampleBadge}</div>
                <ol className="space-y-1">
                  {SAMPLE_TRANSCRIPT.map((l) => (
                    <li key={l.seconds}>
                      <button
                        type="button"
                        onClick={() => seek(l.seconds)}
                        className="flex w-full gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-left text-[length:var(--text-sm)] hover:bg-[var(--bg-hover)]"
                      >
                        <span className="tnum w-12 shrink-0 font-semibold text-[var(--accent-primary)]">
                          {mmss(l.seconds)}
                        </span>
                        <span className="text-[var(--text-secondary)]">{l.text}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {below === "discussion" && (
              <SessionDiscussionPanel
                sessionId={session.id}
                studentId={studentId}
                initialDiscussions={initialDiscussions}
              />
            )}
          </div>
        </section>
      </div>

      {/* Lens: the study companion, pinned beside the stage */}
      <aside className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:sticky lg:top-20 lg:col-span-4">
        <div className="flex items-center gap-2 px-4 pt-4">
          <CoachIcon name="lens" className="h-5 w-5 text-[var(--accent-primary)]" />
          <h2 className="text-[length:var(--text-base)] font-semibold">Lecture Lens</h2>
        </div>

        <div role="tablist" aria-label="Lens tools" className="mt-3 grid grid-cols-4 gap-1 border-b border-[var(--border-subtle)] px-2">
          {LENS_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={lens === t.key}
              onClick={() => setLens(t.key)}
              className={`-mb-px flex flex-col items-center gap-1 border-b-2 px-1 py-2.5 text-[length:var(--text-xs)] font-medium transition-colors ${
                lens === t.key
                  ? "border-[var(--accent-primary)] text-[var(--accent-primary)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <CoachIcon name={t.icon} className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-4 text-[length:var(--text-sm)]">
          {lens === "summary" && (
            <div className="space-y-3">
              <p className="leading-relaxed text-[var(--text-primary)]">
                {session.transcriptSummary ?? "A summary appears here once the recording is processed."}
              </p>
              <p className="tnum text-[var(--text-muted)]">
                {session.startTime} – {session.endTime} · {session.room}
                {session.weightagePct ? ` · ${session.weightagePct}% of grade` : ""}
              </p>
            </div>
          )}

          {lens === "notes" && (
            <div className="space-y-3">
              <form onSubmit={addNote} className="space-y-2">
                <label htmlFor="lens-note" className="text-[var(--text-secondary)]">
                  Note at <span className="tnum font-semibold text-[var(--accent-primary)]">{mmss(cursor)}</span>
                </label>
                <textarea
                  id="lens-note"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={3}
                  placeholder="What do you want to remember?"
                  className="w-full resize-none rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="rounded-[var(--radius-sm)] bg-[var(--accent-primary)] px-3.5 py-1.5 font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-primary-hover)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Save note
                </button>
              </form>
              {notes.length === 0 ? (
                <p className="text-[var(--text-secondary)]">
                  Notes you save stay pinned to the moment in the lecture where you wrote them.
                </p>
              ) : (
                <ul className="space-y-2">
                  {notes.map((n) => (
                    <li key={n.id} className="rounded-[var(--radius-sm)] bg-[var(--bg-elevated)] p-3">
                      <button
                        type="button"
                        onClick={() => seek(n.at)}
                        className="tnum font-semibold text-[var(--accent-primary)] hover:underline"
                      >
                        {mmss(n.at)}
                      </button>
                      <p className="mt-0.5 text-[var(--text-primary)]">{n.text}</p>
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-[length:var(--text-xs)] text-[var(--text-muted)]">
                Notes live in this tab only until saving to your account is built.
              </p>
            </div>
          )}

          {lens === "quiz" && (
            <div className="space-y-3">
              <div>{sampleBadge}</div>
              <p className="font-medium text-[var(--text-primary)]">{SAMPLE_QUIZ.question}</p>
              <ul className="space-y-2">
                {SAMPLE_QUIZ.options.map((o, i) => {
                  const answered = picked !== null;
                  const right = i === SAMPLE_QUIZ.answerIndex;
                  const mine = picked === i;
                  return (
                    <li key={o}>
                      <button
                        type="button"
                        disabled={answered}
                        onClick={() => setPicked(i)}
                        className={`w-full rounded-[var(--radius-sm)] border px-3 py-2 text-left transition-colors ${
                          answered && right
                            ? "border-[var(--status-success)] bg-[var(--status-success)]/10"
                            : answered && mine
                            ? "border-[var(--status-danger)] bg-[var(--status-danger)]/10"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)]"
                        }`}
                      >
                        {o}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {picked !== null && (
                <div className="rounded-[var(--radius-sm)] bg-[var(--bg-elevated)] p-3 text-[var(--text-secondary)]">
                  <p className="font-semibold text-[var(--text-primary)]">
                    {picked === SAMPLE_QUIZ.answerIndex ? "Correct" : "Not quite"}
                  </p>
                  <p className="mt-1">{SAMPLE_QUIZ.explain}</p>
                  <button
                    type="button"
                    onClick={() => setPicked(null)}
                    className="mt-2 font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    Try again
                  </button>
                </div>
              )}
            </div>
          )}

          {lens === "ask" && (
            <div className="flex flex-col gap-3">
              {allyMessages.length === 0 ? (
                <div className="flex items-center gap-3 rounded-[var(--radius-md)] bg-[var(--ally-soft)] p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/coach/allySide.svg" alt="" className="h-14 w-auto" />
                  <p className="text-[var(--text-primary)]">
                    Ask Ally about a concept, a formula, or where something was covered in this lecture.
                  </p>
                </div>
              ) : (
                <div className="max-h-72 space-y-2 overflow-y-auto" aria-live="polite">
                  {allyMessages.map((m, i) => (
                    <div
                      key={i}
                      className={`rounded-[var(--radius-sm)] p-3 ${
                        m.role === "ally"
                          ? "bg-[var(--ally-soft)] text-[var(--text-primary)]"
                          : "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="font-semibold text-[var(--ally)]">{m.role === "ally" ? "Ally" : "You"}</span>
                      <p className="mt-0.5">{m.text}</p>
                    </div>
                  ))}
                </div>
              )}
              <form onSubmit={askAlly} className="flex gap-2">
                <label htmlFor="ally-q" className="sr-only">
                  Ask Ally about this lecture
                </label>
                <input
                  id="ally-q"
                  type="text"
                  value={allyPrompt}
                  onChange={(e) => setAllyPrompt(e.target.value)}
                  placeholder="Ask about this lecture"
                  className="min-w-0 flex-1 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--ally)] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  className="rounded-[var(--radius-sm)] bg-[var(--ally)] px-3 text-[var(--ally-ink)] transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
