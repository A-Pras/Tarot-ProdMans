"use client";

import { useState } from "react";
import { Priority } from "@/lib/types";

interface AddTaskFormProps {
  onAdd: (title: string, priority: Priority) => void;
}

export default function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setTitle("");
    setPriority("medium");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task to the backlog…"
        className="min-w-[220px] flex-1 rounded-md border px-3 py-2 text-sm outline-none"
        style={{
          background: "var(--surface)",
          borderColor: "var(--hairline)",
          color: "var(--text)",
        }}
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        className="rounded-md border px-2 py-2 text-sm outline-none"
        style={{
          background: "var(--surface)",
          borderColor: "var(--hairline)",
          color: "var(--text)",
        }}
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button
        type="submit"
        className="rounded-md px-4 py-2 text-sm font-medium transition-colors"
        style={{ background: "var(--gold)", color: "var(--ink)" }}
      >
        Add
      </button>
    </form>
  );
}
