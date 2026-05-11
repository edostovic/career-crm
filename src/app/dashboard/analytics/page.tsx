"use client";
import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { BarChart3, TrendingUp, Users, Clock } from "lucide-react";

export default function AnalyticsPage() {
  const { isSignedIn } = useUser();
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    if (!isSignedIn) return;
    fetch("/api/jobs").then(r => r.json()).then(setJobs);
  }, [isSignedIn]);

  const stages = ["SAVED","APPLIED","PHONE_SCREEN","INTERVIEW","FINAL_ROUND","OFFER","REJECTED","WITHDRAWN"];
  const counts = stages.map(s => ({ stage: s.replace(/_/g, " "), count: jobs.filter(j => j.status === s).length }));
  const appsPerWeek = Math.max(1, Math.round(jobs.length / 4));

  const offers = jobs.filter(j => j.status === "OFFER").length;
  const interviews = jobs.filter(j => ["PHONE_SCREEN","INTERVIEW","FINAL_ROUND"].includes(j.status)).length;
  const conversionRate = jobs.length > 0 ? Math.round((offers / jobs.length) * 100) : 0;

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 size={24} />
        <h1 className="font-serif-display text-2xl">Analytics</h1>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Applications", value: jobs.length, icon: Users },
          { label: "Active Interviews", value: interviews, icon: TrendingUp },
          { label: "Offers Received", value: offers, icon: TrendingUp },
          { label: "App → Offer Rate", value: `${conversionRate}%`, icon: Clock },
        ].map(m => (
          <div key={m.label} className="bg-white rounded-lg border border-gray-100 p-4">
            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
              <m.icon size={14} /> {m.label}
            </div>
            <div className="text-2xl font-mono-metrics font-bold text-[#1A1A2E]">{m.value}</div>
          </div>
        ))}
      </div>

      {/* Stage Breakdown */}
      <div className="bg-white rounded-lg border border-gray-100 p-4 mb-6">
        <h2 className="text-sm font-medium mb-3">Pipeline Breakdown</h2>
        <div className="space-y-2">
          {counts.map(c => (
            <div key={c.stage} className="flex items-center gap-3">
              <span className="text-xs w-24 text-gray-600">{c.stage}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-3">
                <div className="bg-[#00D084] h-3 rounded-full transition-all" style={{ width: `${Math.min(100, (c.count / Math.max(...counts.map(x => x.count))) * 100)}%` }} />
              </div>
              <span className="text-xs font-mono-metrics text-gray-400 w-8 text-right">{c.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Funnel */}
      <div className="bg-white rounded-lg border border-gray-100 p-4">
        <h2 className="text-sm font-medium mb-3">Application Funnel</h2>
        <div className="flex items-end gap-2 h-40">
          {stages.slice(0, 6).map((s, i) => {
            const count = jobs.filter(j => j.status === s).length;
            const pct = Math.max(5, (count / Math.max(1, ...stages.slice(0,6).map(x => jobs.filter(j => j.status === x).length))) * 100);
            return (
              <div key={s} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-mono-metrics text-gray-400">{count}</span>
                <div className="w-full bg-[#00D084]/20 rounded-t" style={{ height: `${pct}%` }} />
                <span className="text-[10px] text-gray-500 text-center">{s.replace(/_/g, " ")}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
