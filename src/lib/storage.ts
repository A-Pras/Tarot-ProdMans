import { Task } from "./types";

const STORAGE_KEY = "tarot-prodmans:tasks";

const SEED_TASKS: Task[] = [
  {
    id: "seed-1",
    title: "Map the onboarding drop-off funnel",
    note: "Where are new users actually getting stuck?",
    priority: "high",
    status: "backlog",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
  },
  {
    id: "seed-2",
    title: "Draft PRD for in-app search",
    priority: "medium",
    status: "backlog",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
  },
  {
    id: "seed-3",
    title: "Sync with design on empty states",
    priority: "low",
    status: "in-progress",
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    id: "seed-4",
    title: "Ship v1 of the feedback widget",
    priority: "medium",
    status: "done",
    createdAt: Date.now() - 1000 * 60 * 60 * 48,
  },
];

export function loadTasks(): Task[] {
  if (typeof window === "undefined") return SEED_TASKS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_TASKS;
    const parsed = JSON.parse(raw) as Task[];
    if (!Array.isArray(parsed)) return SEED_TASKS;
    return parsed;
  } catch {
    return SEED_TASKS;
  }
}

export function saveTasks(tasks: Task[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
