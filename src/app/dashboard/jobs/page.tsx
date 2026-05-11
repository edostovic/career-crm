"use client";
import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { ExternalLink, Building2, MapPin, DollarSign, Calendar } from "lucide-react";

export default function JobsPage() {
  const { isSignedIn } = useUser();
  const [jobs, setJobs] = useState<any[]>([]);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    if (!isSignedIn) return;
    fetch("/api/jobs").then(r => r.json()).then(setJobs);
  }, [isSignedIn]);

  const filtered = filter === "ALL" ? jobs : jobs.filter(j => j.status === filter);

  return (
    <div className="p-6">
      <h1 className="font-serif-display text-2xl mb-4">All Jobs</h1>

      <div className="flex gap-2 mb-4 flex-wrap">
        {["ALL","SAVED","APPLIED","INTERVIEW","OFFER","REJECTED"].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 text-xs rounded-lg ${filter === s ? "bg-[#1A1A2E] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
            {s === "ALL" ? "All" : s.replace(/_/g, " ")}
          </button>
        ))}
      </div>

      <div className="grid gap-3">
        {filtered.map(job => (
          <Link key={job.id} href={`/dashboard/jobs/${job.id}`}
            className="bg-white rounded-lg p-4 border border-gray-100 card-hover flex items-start gap-4">
            {job.companyLogo ? <img src={job.companyLogo} className="w-10 h-10 rounded" /> :
              <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center"><Building2 size={18} className="text-gray-400" /></div>}
            <div className="flex-1">
              <h3 className="font-medium">{job.roleTitle}</h3>
              <p className="text-sm text-gray-500">{job.companyName}</p>
              <div className="flex gap-3 mt-1 text-xs text-gray-400">
                {job.location && <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>}
                {job.salaryMin && <span className="flex items-center gap-1"><DollarSign size={12} />{job.salaryMin}k-{job.salaryMax}k</span>}
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded font-medium
              ${job.status === "OFFER" ? "bg-green-100 text-green-700" :
                job.status === "REJECTED" ? "bg-red-100 text-red-700" :
                job.status === "INTERVIEW" ? "bg-indigo-100 text-indigo-700" :
                "bg-gray-100 text-gray-600"}`}>
              {job.status.replace(/_/g, " ")}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
