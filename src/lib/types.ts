export type Priority = "low" | "medium" | "high";

export type Status = "backlog" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  note?: string;
  priority: Priority;
  status: Status;
  createdAt: number;
}

export const STATUS_LABELS: Record<Status, string> = {
  backlog: "Backlog",
  "in-progress": "In Progress",
  done: "Done",
};

export const STATUS_ORDER: Status[] = ["backlog", "in-progress", "done"];

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const PRIORITY_ORDER: Priority[] = ["high", "medium", "low"];
