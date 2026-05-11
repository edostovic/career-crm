"use client";
import { useState } from "react";
import { Sparkles, Copy, Check } from "lucide-react";

export default function CoverLettersPage() {
  const [jobDescription, setJd] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [tone, setTone] = useState("professional");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    const res = await fetch("/api/cover-letter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "generate", resumeText: "(use resume builder)", jobDescription, company, role, tone
      }),
    });
    const data = await res.json();
    setResult(data.content);
    setLoading(false);
  };

  const copy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="font-serif-display text-2xl mb-6">Cover Letter Generator</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-3">
          <input placeholder="Company" value={company} onChange={e => setCompany(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
          <input placeholder="Role Title" value={role} onChange={e => setRole(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
          <select value={tone} onChange={e => setTone(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm">
            <option value="professional">Professional</option>
            <option value="conversational">Conversational</option>
            <option value="bold">Bold / Confident</option>
          </select>
          <textarea placeholder="Paste job description..." value={jobDescription} onChange={e => setJd(e.target.value)}
            className="w-full h-48 p-3 border border-gray-200 rounded-lg text-sm" />
          <button onClick={generate} disabled={loading || !company || !role}
            className="flex items-center gap-2 px-4 py-2 bg-[#1A1A2E] text-white rounded-lg text-sm hover:bg-[#2a2a4e] disabled:opacity-50">
            <Sparkles size={16} /> {loading ? "Generating..." : "Generate Cover Letter"}
          </button>
        </div>
        <div className="bg-white rounded-lg border border-gray-100 p-4 min-h-[300px]">
          {result ? (
            <>
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-sm font-medium">Your Cover Letter</h2>
                <button onClick={copy} className="text-xs text-gray-500 hover:text-[#00D084] flex items-center gap-1">
                  {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <div className="text-sm whitespace-pre-wrap">{result}</div>
            </>
          ) : (
            <div className="text-center py-12 text-gray-300 text-sm">Your cover letter will appear here</div>
          )}
        </div>
      </div>
    </div>
  );
}
