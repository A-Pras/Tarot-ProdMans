"use client";

import { useState } from "react";
import { Task } from "@/lib/types";

interface DrawCardProps {
  candidates: Task[];
}

export default function DrawCard({ candidates }: DrawCardProps) {
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [picked, setPicked] = useState<Task | null>(null);

  function draw() {
    if (candidates.length === 0) return;
    const choice = candidates[Math.floor(Math.random() * candidates.length)];
    setPicked(choice);
    setOpen(true);
    setFlipped(false);
    // Flip on next frame so the transition actually plays.
    requestAnimationFrame(() => requestAnimationFrame(() => setFlipped(true)));
  }

  function close() {
    setOpen(false);
    setFlipped(false);
    setPicked(null);
  }

  return (
    <>
      <button
        onClick={draw}
        disabled={candidates.length === 0}
        className="rounded-md border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40"
        style={{
          borderColor: "var(--gold)",
          color: "var(--gold-soft)",
          fontFamily: "var(--font-display)",
        }}
        title={candidates.length === 0 ? "Nothing left in the backlog to draw" : "Draw a card from the backlog"}
      >
        Draw a card
      </button>

      {open && picked && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: "rgba(10, 8, 16, 0.72)" }}
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <div
            className="relative h-72 w-52"
            style={{ perspective: "1000px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`flip-card-inner relative h-full w-full ${flipped ? "is-flipped" : ""}`}>
              {/* Card back */}
              <div
                className="flip-face absolute inset-0 flex items-center justify-center rounded-2xl border-2"
                style={{ borderColor: "var(--gold)", background: "var(--surface-raised)" }}
              >
                <div
                  className="h-16 w-16 rotate-45 border"
                  style={{ borderColor: "var(--violet)" }}
                  aria-hidden
                />
              </div>

              {/* Card face: the chosen task */}
              <div
                className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between rounded-2xl border-2 p-5"
                style={{ borderColor: "var(--gold)", background: "var(--surface-raised)" }}
              >
                <span
                  className="text-xs uppercase tracking-[0.18em]"
                  style={{ color: "var(--violet)", fontFamily: "var(--font-utility)" }}
                >
                  Focus next
                </span>
                <p className="text-lg leading-snug" style={{ fontFamily: "var(--font-display)" }}>
                  {picked.title}
                </p>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  priority: {picked.priority}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {open && (
        <button
          onClick={close}
          className="fixed bottom-10 left-1/2 z-50 -translate-x-1/2 rounded-md px-4 py-2 text-sm"
          style={{ background: "var(--gold)", color: "var(--ink)" }}
        >
          Close
        </button>
      )}
    </>
  );
}
