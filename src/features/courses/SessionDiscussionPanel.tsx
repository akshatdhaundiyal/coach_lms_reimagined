"use client";

import { useState } from "react";
import { CheckCircle2, EyeOff, Lock, ThumbsUp } from "lucide-react";

export interface DiscussionItem {
  id: string;
  question: string;
  visibility: string;
  isAnonymous: boolean;
  status: string;
  answer: string | null;
  answeredBy: string | null;
  upvotes: number;
  studentId: string;
  student: { name: string };
}

export function SessionDiscussionPanel({
  sessionId,
  studentId,
  initialDiscussions,
}: {
  sessionId: string;
  studentId: string;
  initialDiscussions: DiscussionItem[];
}) {
  const [items, setItems] = useState<DiscussionItem[]>(initialDiscussions);
  const [filter, setFilter] = useState<"ALL" | "ANSWERED" | "MINE">("ALL");
  const [question, setQuestion] = useState("");
  const [visibility, setVisibility] = useState<"CLASS_BOARD" | "FACULTY_ONLY">("CLASS_BOARD");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const filtered = items.filter((item) => {
    if (filter === "ANSWERED") return item.status === "ANSWERED";
    if (filter === "MINE") return item.studentId === studentId;
    return true;
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/discussions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, studentId, question, visibility, isAnonymous }),
      });
      if (res.ok) {
        const created = (await res.json()) as DiscussionItem;
        setItems((prev) => [created, ...prev]);
        setQuestion("");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpvote(id: string) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, upvotes: item.upvotes + 1 } : item))
    );
    await fetch("/api/discussions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5">
        {(["ALL", "ANSWERED", "MINE"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
              filter === f
                ? "bg-[var(--bg-elevated)] text-[var(--accent-primary)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {f === "ALL" ? "All" : f === "ANSWERED" ? "Answered" : "My Doubts"}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
        <textarea
          rows={2}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about this lecture (no batch-wide ping)..."
          className="w-full resize-none bg-transparent text-xs text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2">
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() =>
                setVisibility((v) => (v === "CLASS_BOARD" ? "FACULTY_ONLY" : "CLASS_BOARD"))
              }
              className={`inline-flex items-center gap-1 rounded px-2 py-1 ${
                visibility === "FACULTY_ONLY"
                  ? "bg-amber-500/15 text-amber-300"
                  : "bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
              }`}
            >
              <Lock className="h-3 w-3" />
              {visibility === "FACULTY_ONLY" ? "Faculty/TA Only" : "Class Board"}
            </button>
            <button
              type="button"
              onClick={() => setIsAnonymous((a) => !a)}
              className={`inline-flex items-center gap-1 rounded px-2 py-1 ${
                isAnonymous
                  ? "bg-purple-500/15 text-purple-300"
                  : "bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
              }`}
            >
              <EyeOff className="h-3 w-3" />
              {isAnonymous ? "Anonymous" : "Named"}
            </button>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-md bg-[var(--accent-primary)] px-3 py-1 text-xs font-semibold text-black disabled:opacity-50"
          >
            Post
          </button>
        </div>
      </form>

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <p className="py-4 text-center text-xs text-[var(--text-muted)]">
            No questions yet for this lecture.
          </p>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                <span>
                  {item.isAnonymous ? "Anonymous" : item.student.name}
                  {item.visibility === "FACULTY_ONLY" && " · Private"}
                </span>
                {item.status === "ANSWERED" && (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    Answered
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-[var(--text-primary)]">{item.question}</p>
              {item.answer && (
                <div className="mt-2 rounded bg-[var(--bg-canvas)] p-2 text-xs text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--accent-primary)]">
                    {item.answeredBy ?? "Faculty"}:{" "}
                  </span>
                  {item.answer}
                </div>
              )}
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleUpvote(item.id)}
                  className="inline-flex items-center gap-1 rounded bg-[var(--bg-canvas)] px-2 py-0.5 text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
                >
                  <ThumbsUp className="h-3 w-3" />
                  {item.upvotes}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
