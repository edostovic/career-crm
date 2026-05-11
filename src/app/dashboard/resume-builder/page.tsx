"use client";
import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { FileText, Sparkles, Download, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ResumeBuilderPage() {
  const { isSignedIn, user } = useUser();
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [tailored, setTailored] = useState("");
  const [score, setScore] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"edit" | "tailor" | "score">("edit");

  useEffect(() => {
    if (!isSignedIn) return;
    fetch("/api/resume", { method: "POST", body: JSON.stringify({ action: "get" }) })
      .then(r => r.json()).then(d => { if (d.rawText) setResumeText(d.rawText); }).catch(() => {});
  }, [isSignedIn]);

  const handleTailor = async () => {
    setLoading(true);
    const res = await fetch("/api/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "tailor", resumeText, jobDescription }),
    });
    const data = await res.json();
    setTailored(data.content);
    setActiveTab("tailor");
    setLoading(false);
  };

  const handleScore = async () => {
    setLoading(true);
    const res = await fetch("/api/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "score", resumeText, jobDescription }),
    });
    const data = await res.json();
    setScore(data);
    setActiveTab("score");
    setLoading(false);
  };

  const saveResume = async () => {
    await fetch("/api/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save", resumeText, data: { text: resumeText } }),
    });
  };

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/dashboard/kanban" className="p-1 hover:bg-gray-100 rounded"><ArrowLeft size={20} /></Link>
        <h1 className="font-serif-display text-2xl">Resume Builder</h1>
        <button onClick={saveResume} className="ml-auto text-sm text-gray-500 hover:text-[#00D084]">Save</button>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {/* Left: Resume Input */}
        <div className="col-span-3 space-y-4">
          <div className="bg-white rounded-lg border border-gray-100 p-4">
            <h2 className="text-sm font-medium mb-2 flex items-center gap-2"><FileText size={16} /> Master Resume</h2>
            <textarea value={resumeText} onChange={e => setResumeText(e.target.value)}
              className="w-full h-64 p-3 border border-gray-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#00D084]/20"
              placeholder="Paste your full resume text here..." />
          </div>

          <div className="bg-white rounded-lg border border-gray-100 p-4">
            <h2 className="text-sm font-medium mb-2">Job Description to Target</h2>
            <textarea value={jobDescription} onChange={e => setJobDescription(e.target.value)}
              className="w-full h-32 p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00D084]/20"
              placeholder="Paste job description for tailoring / matching..." />
          </div>

          <div className="flex gap-2">
            <button onClick={handleTailor} disabled={loading || !resumeText || !jobDescription}
              className="flex items-center gap-2 px-4 py-2 bg-[#1A1A2E] text-white rounded-lg text-sm hover:bg-[#2a2a4e] disabled:opacity-50">
              <Sparkles size={16} /> {loading ? "Thinking..." : "Tailor Resume"}
            </button>
            <button onClick={handleScore} disabled={loading || !resumeText || !jobDescription}
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50">
              Match Score
            </button>
          </div>
        </div>

        {/* Right: Output */}
        <div className="col-span-2 space-y-3">
          {activeTab === "tailor" && tailored && (
            <div className="bg-white rounded-lg border border-[#00D084]/20 p-4">
              <h2 className="text-sm font-medium mb-2 flex items-center gap-2 text-[#00D084]"><Sparkles size={16} /> Tailored Resume</h2>
              <div className="text-sm whitespace-pre-wrap">{tailored}</div>
              <button className="flex items-center gap-1 mt-3 text-xs text-gray-500 hover:text-[#00D084]">
                <Download size={12} /> Export PDF
              </button>
            </div>
          )}

          {activeTab === "score" && score && (
            <div className="bg-white rounded-lg border border-gray-100 p-4 space-y-3">
              <h2 className="text-sm font-medium">Match Analysis</h2>
              <div className="flex items-center gap-3">
                <div className={`text-2xl font-mono-metrics font-bold
                  ${score.score >= 80 ? "text-[#00D084]" : score.score >= 50 ? "text-yellow-600" : "text-gray-400"}`}>
                  {score.score}%
                </div>
                <div className="text-xs text-gray-500">Match Score</div>
              </div>
              {score.matchedSkills?.length > 0 && (
                <div><div className="text-xs text-gray-500 mb-1">✅ Matched Skills</div>
                  <div className="flex flex-wrap gap-1">{score.matchedSkills.map((s: string) =>
                    <span key={s} className="text-xs px-1.5 py-0.5 bg-[#00D084]/10 text-[#00D084] rounded">{s}</span>)}
                  </div>
                </div>
              )}
              {score.missingSkills?.length > 0 && (
                <div><div className="text-xs text-gray-500 mb-1">⚠️ Missing Skills</div>
                  <div className="flex flex-wrap gap-1">{score.missingSkills.map((s: string) =>
                    <span key={s} className="text-xs px-1.5 py-0.5 bg-red-50 text-red-600 rounded">{s}</span>)}
                  </div>
                </div>
              )}
              <p className="text-xs text-gray-500">{score.analysis}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
