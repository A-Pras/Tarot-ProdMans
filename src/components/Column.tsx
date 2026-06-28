"use client";

import { Status, STATUS_LABELS, Task } from "@/lib/types";
import TaskCard from "./TaskCard";

interface ColumnProps {
  status: Status;
  tasks: Task[];
  onAdvance: (id: string) => void;
  onRetreat: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function Column({ status, tasks, onAdvance, onRetreat, onDelete }: ColumnProps) {
  return (
    <div className="flex min-w-[280px] flex-1 flex-col gap-3">
      <div className="flex items-baseline justify-between px-1">
        <h2
          className="text-sm uppercase tracking-[0.14em]"
          style={{ color: "var(--violet)", fontFamily: "var(--font-utility)" }}
        >
          {STATUS_LABELS[status]}
        </h2>
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 rounded-xl border border-dashed p-3" style={{ borderColor: "var(--hairline)" }}>
        {tasks.length === 0 && (
          <p className="px-1 text-sm italic" style={{ color: "var(--text-muted)" }}>
            Nothing here yet.
          </p>
        )}
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onAdvance={onAdvance} onRetreat={onRetreat} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
