"use client";

import { Priority, Status, STATUS_ORDER, STATUS_LABELS, Task } from "@/lib/types";

const PRIORITY_COLOR: Record<Priority, string> = {
  high: "var(--crimson)",
  medium: "var(--gold)",
  low: "var(--sage)",
};

interface TaskCardProps {
  task: Task;
  onAdvance: (id: string) => void;
  onRetreat: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onAdvance, onRetreat, onDelete }: TaskCardProps) {
  const idx = STATUS_ORDER.indexOf(task.status);
  const canAdvance = idx < STATUS_ORDER.length - 1;
  const canRetreat = idx > 0;

  return (
    <div
      className="group relative rounded-lg border p-4 transition-all hover:-translate-y-0.5"
      style={{
        background: "var(--surface-raised)",
        borderColor: "var(--hairline)",
      }}
    >
      <span
        aria-hidden
        className="absolute right-3 top-3 h-2 w-2 rotate-45"
        style={{ background: PRIORITY_COLOR[task.priority] }}
      />
      <p className="pr-6 font-medium leading-snug" style={{ fontFamily: "var(--font-display)" }}>
        {task.title}
      </p>
      {task.note && (
        <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
          {task.note}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between text-xs" style={{ fontFamily: "var(--font-utility)" }}>
        <span style={{ color: "var(--text-muted)" }}>{task.priority}</span>
        <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
          {canRetreat && (
            <button
              onClick={() => onRetreat(task.id)}
              className="rounded px-2 py-1 hover:bg-white/5"
              style={{ color: "var(--violet)" }}
              aria-label={`Move back to ${STATUS_LABELS[STATUS_ORDER[idx - 1]]}`}
            >
              ←
            </button>
          )}
          {canAdvance && (
            <button
              onClick={() => onAdvance(task.id)}
              className="rounded px-2 py-1 hover:bg-white/5"
              style={{ color: "var(--gold)" }}
              aria-label={`Move forward to ${STATUS_LABELS[STATUS_ORDER[idx + 1] as Status]}`}
            >
              →
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            className="rounded px-2 py-1 hover:bg-white/5"
            style={{ color: "var(--text-muted)" }}
            aria-label="Remove task"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
