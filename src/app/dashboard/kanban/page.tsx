"use client";
import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Plus, Filter, Search } from "lucide-react";
import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import { PIPELINE_STAGES } from "@/types";
import type { JobApplicationWithRelations } from "@/types";

export default function KanbanPage() {
  const { isSignedIn } = useUser();
  const [jobs, setJobs] = useState<JobApplicationWithRelations[]>([]);
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSignedIn) return;
    fetch(`/api/jobs${search ? `?search=${search}` : ""}`)
      .then(r => r.json())
      .then(data => { setJobs(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [isSignedIn, search]);

  const columns = PIPELINE_STAGES.map(stage => ({
    ...stage,
    items: jobs.filter(j => j.status === stage.id),
  }));

  const handleStatusChange = async (jobId: string, newStatus: string) => {
    await fetch(`/api/jobs/${jobId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: newStatus as any } : j));
  };

  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif-display text-2xl text-[#1A1A2E]">Pipeline</h1>
          <p className="text-sm text-gray-500">{jobs.length} total applications</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search companies or roles..."
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#00D084]/20"
            />
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-[#1A1A2E] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#2a2a4e] transition-colors"
          >
            <Plus size={16} /> Add Job
          </button>
        </div>
      </div>

      {/* Kanban */}
      <div className="flex-1 overflow-auto">
        <KanbanBoard columns={columns} onStatusChange={handleStatusChange} />
      </div>

      {/* Add Job Modal */}
      {showAddModal && <AddJobModal onClose={() => setShowAddModal(false)} onCreated={(j) => { setJobs(prev => [j, ...prev]); setShowAddModal(false); }} />}
    </div>
  );
}

function AddJobModal({ onClose, onCreated }: { onClose: () => void; onCreated: (job: any) => void }) {
  const [form, setForm] = useState({ companyName: "", roleTitle: "", sourceUrl: "", jobDescription: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const job = await res.json();
        onCreated(job);
      }
    } finally { setSubmitting(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-xl p-6 w-full max-w-md space-y-4" onClick={e => e.stopPropagation()}>
        <h2 className="font-serif-display text-xl">Add Job Application</h2>
        <input placeholder="Company Name" value={form.companyName} onChange={e => setForm(p => ({ ...p, companyName: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00D084]/20" />
        <input placeholder="Role Title" value={form.roleTitle} onChange={e => setForm(p => ({ ...p, roleTitle: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00D084]/20" />
        <input placeholder="Job Posting URL (optional)" value={form.sourceUrl} onChange={e => setForm(p => ({ ...p, sourceUrl: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00D084]/20" />
        <textarea placeholder="Paste job description (optional — AI will match to your resume)" value={form.jobDescription} onChange={e => setForm(p => ({ ...p, jobDescription: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm h-24 focus:outline-none focus:ring-2 focus:ring-[#00D084]/20" />
        <div className="flex gap-2 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Cancel</button>
          <button onClick={handleSubmit} disabled={submitting || !form.companyName || !form.roleTitle}
            className="px-4 py-2 text-sm bg-[#1A1A2E] text-white rounded-lg hover:bg-[#2a2a4e] disabled:opacity-50">
            {submitting ? "Saving..." : "Add to Pipeline"}
          </button>
        </div>
      </div>
    </div>
  );
}
