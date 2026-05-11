import { JobStatus } from "@prisma/client";

export type JobApplicationWithRelations = {
  id: string;
  companyName: string;
  companyLogo?: string | null;
  roleTitle: string;
  jobDescription?: string | null;
  sourceUrl?: string | null;
  status: JobStatus;
  appliedAt?: Date | null;
  salaryMin?: number | null;
  salaryMax?: number | null;
  location?: string | null;
  remote: boolean;
  matchScore?: number | null;
  notes?: string | null;
  deadline?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  statusHistory?: any[];
  coverLetters?: any[];
  contacts?: any[];
  tasks?: any[];
  documents?: any[];
};

export type KanbanColumn = {
  id: JobStatus;
  title: string;
  items: JobApplicationWithRelations[];
};

export const PIPELINE_STAGES: { id: JobStatus; title: string; color: string }[] = [
  { id: "SAVED", title: "Saved", color: "bg-gray-200" },
  { id: "APPLIED", title: "Applied", color: "bg-blue-200" },
  { id: "PHONE_SCREEN", title: "Phone Screen", color: "bg-cyan-200" },
  { id: "INTERVIEW", title: "Interview", color: "bg-indigo-200" },
  { id: "FINAL_ROUND", title: "Final Round", color: "bg-violet-200" },
  { id: "OFFER", title: "Offer", color: "bg-green-200" },
  { id: "REJECTED", title: "Rejected", color: "bg-red-200" },
  { id: "WITHDRAWN", title: "Withdrawn", color: "bg-gray-400" },
];
