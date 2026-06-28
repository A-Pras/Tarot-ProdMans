"use client";

import { useEffect, useState } from "react";
import { v4 as uuid } from "uuid";
import { Priority, STATUS_ORDER, Status, Task } from "@/lib/types";
import { loadTasks, saveTasks } from "@/lib/storage";
import Column from "@/components/Column";
import AddTaskForm from "@/components/AddTaskForm";
import DrawCard from "@/components/DrawCard";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setTasks(loadTasks());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveTasks(tasks);
  }, [tasks, hydrated]);

  function addTask(title: string, priority: Priority) {
    setTasks((prev) => [
      ...prev,
      { id: uuid(), title, priority, status: "backlog", createdAt: Date.now() },
    ]);
  }

  function shiftStatus(id: string, direction: 1 | -1) {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = STATUS_ORDER.indexOf(t.status);
        const next = STATUS_ORDER[idx + direction] as Status | undefined;
        return next ? { ...t, status: next } : t;
      })
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const backlog = tasks.filter((t) => t.status === "backlog");

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            className="text-3xl"
            style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--gold-soft)" }}
          >
            Tarot ProdMans
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
            A small board for tracking product work — and a nudge for what to focus on next.
          </p>
        </div>
        <DrawCard candidates={backlog} />
      </header>

      <AddTaskForm onAdd={addTask} />

      <div className="flex flex-1 flex-col gap-6 sm:flex-row">
        {STATUS_ORDER.map((status) => (
          <Column
            key={status}
            status={status}
            tasks={tasks.filter((t) => t.status === status)}
            onAdvance={(id) => shiftStatus(id, 1)}
            onRetreat={(id) => shiftStatus(id, -1)}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </main>
  );
}
