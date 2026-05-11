"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, DollarSign, Calendar, ChevronRight, Building2 } from "lucide-react";
import type { KanbanColumn, JobApplicationWithRelations } from "@/types";

export function KanbanBoard({ columns, onStatusChange }: {
  columns: KanbanColumn[];
  onStatusChange: (jobId: string, newStatus: string) => void;
}) {
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, jobId: string) => {
    setDraggingId(jobId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", jobId);
  };

  const handleDrop = (e: React.DragEvent, status: string) => {
    e.preventDefault();
    const jobId = e.dataTransfer.getData("text/plain");
    if (jobId) onStatusChange(jobId, status);
    setDraggingId(null);
  };

  return (
    <div className="flex gap-4 h-full kanban-scroll overflow-x-auto pb-4">
      {columns.map(col => (
        <div
          key={col.id}
          onDragOver={e => e.preventDefault()}
          onDrop={e => handleDrop(e, col.id)}
          className="flex-shrink-0 w-72 bg-gray-50/50 rounded-xl flex flex-col"
        >
          {/* Column Header */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${col.color.replace("bg-", "bg-")}`} />
              <span className="text-sm font-medium text-gray-700">{col.title}</span>
            </div>
            <span className="text-xs text-gray-400 font-mono-metrics">{col.items.length}</span>
          </div>

          {/* Cards */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            <AnimatePresence>
              {col.items.map(job => (
                <motion.div
                  key={job.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  draggable
                  onDragStart={e => handleDragStart(e, job.id)}
                  className={`card-hover bg-white rounded-lg p-3 border border-gray-100 cursor-grab active:cursor-grabbing
                    ${draggingId === job.id ? "opacity-50" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    {job.companyLogo ? (
                      <img src={job.companyLogo} alt="" className="w-8 h-8 rounded" />
                    ) : (
                      <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center">
                        <Building2 size={14} className="text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-[#1A1A2E] truncate">{job.roleTitle}</h3>
                      <p className="text-xs text-gray-500 truncate">{job.companyName}</p>
                    </div>
                    {job.matchScore != null && (
                      <span className={`text-xs font-mono-metrics px-1.5 py-0.5 rounded font-medium
                        ${job.matchScore >= 80 ? "text-[#00D084] bg-[#00D084]/10" :
                          job.matchScore >= 50 ? "text-yellow-600 bg-yellow-50" : "text-gray-400 bg-gray-50"}`}>
                        {job.matchScore}%
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-400">
                    {job.location && <span className="flex items-center gap-1"><MapPin size={10} />{job.location}</span>}
                    {job.salaryMin && <span className="flex items-center gap-1"><DollarSign size={10} />{job.salaryMin}k-{job.salaryMax}k</span>}
                    {job.deadline && <span className="flex items-center gap-1"><Calendar size={10} />{new Date(job.deadline).toLocaleDateString()}</span>}
                  </div>

                  {job.remote && <span className="inline-block text-[10px] text-[#00D084] bg-[#00D084]/10 px-1.5 py-0.5 rounded mt-1">Remote</span>}
                </motion.div>
              ))}
            </AnimatePresence>

            {col.items.length === 0 && (
              <div className="text-center py-8 text-xs text-gray-300">
                Drop applications here
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
