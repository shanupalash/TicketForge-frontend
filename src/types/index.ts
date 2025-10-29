// src/types/index.ts
export interface UserSummary {
  id: number;
  username: string;
}

export interface Comment {
  id: number;
  text: string;
  createdAt: string;
  user: UserSummary;
}

export interface Ticket {
  id: number;
  subject: string;
  description: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  createdAt: string;
  createdBy: UserSummary;
  assignee: UserSummary | null;
  comments: Comment[];
  rating?: number;
  feedback?: string;
  canUpdateStatus: boolean;
}
