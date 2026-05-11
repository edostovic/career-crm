"use client";
import { useState } from "react";
import { Sparkles, BookOpen, DollarSign } from "lucide-react";

export default function InterviewPrepPage() {
  const [jd, setJd] = useState("");
  const [questions, setQuestions] = useState<any[]>([]);
  const [research, setResearch] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [offerText, setOfferText] = useState("");
  const [coaching, setCoaching] = useState("");
  const [loading, setLoading] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");

  const generateQuestions = async () => {
    setLoading("questions");
    const res = await fetch("/api/interview/questions", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobDescription: jd }),
    });
    const data = await res.json();
    setQuestions(data);
    setLoading(null);
  };

  const getResearch = async () => {
    setLoading("research");
    const res = await fetch("/api/interview/research", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companyName }),
    });
    const data = await res.json();
    setResearch(data.content);
    setLoading(null);
  };

  const getCoaching = async () => {
    setLoading("coach");
    const res = await fetch("/api/salary/coach", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ offerDetails: offerText }),
    });
    const data = await res.json();
    setCoaching(data.content);
    setLoading(null);
  };

  const submitAnswer = async () => {
    setLoading("feedback");
    const selected = questions.find(q => true)?.question || "";
    const res = await fetch("/api/interview/feedback", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: selected, answer }),
    });
    const data = await res.json();
    setFeedback(data.content);
    setLoading(null);
  };

  return (
    <div className="p-6 max-w-5xl">
      <h1 className="font-serif-display text-2xl mb-6">Interview Prep</h1>
      <div className="grid grid-cols-2 gap-6">
        {/* Questions Generator */}
        <div className="bg-white rounded-lg border border-gray-100 p-4 space-y-3">
          <h2 className="text-sm font-medium flex items-center gap-2"><Sparkles size={16} /> Generate Questions</h2>
          <textarea value={jd} onChange={e => setJd(e.target.value)} placeholder="Paste job description..."
            className="w-full h-24 p-2 border border-gray-200 rounded text-sm" />
          <button onClick={generateQuestions} disabled={loading === "questions" || !jd}
            className="px-3 py-1.5 bg-[#1A1A2E] text-white rounded text-sm disabled:opacity-50">
            {loading === "questions" ? "Generating..." : "Generate 15 Questions"}
          </button>
          {questions.length > 0 && (
            <div className="space-y-2 mt-2">
              {questions.map((q, i) => (
                <div key={i} className={`p-2 rounded text-xs border ${q.category === "behavioral" ? "border-blue-100 bg-blue-50" : q.category === "technical" ? "border-indigo-100 bg-indigo-50" : "border-amber-100 bg-amber-50"}`}>
                  <span className="text-[10px] uppercase font-medium text-gray-400">{q.category}</span>
                  <p>{q.question}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Practice Mode */}
        <div className="bg-white rounded-lg border border-gray-100 p-4 space-y-3">
          <h2 className="text-sm font-medium flex items-center gap-2"><BookOpen size={16} /> Practice Mode</h2>
          <textarea value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Type your answer to one of the questions above..."
            className="w-full h-24 p-2 border border-gray-200 rounded text-sm" />
          <button onClick={submitAnswer} disabled={loading === "feedback" || !answer}
            className="px-3 py-1.5 border border-gray-200 rounded text-sm disabled:opacity-50">
            {loading === "feedback" ? "Analyzing..." : "Get Feedback"}
          </button>
          {feedback && <div className="text-xs p-2 bg-gray-50 rounded whitespace-pre-wrap">{feedback}</div>}
        </div>

        {/* Company Research */}
        <div className="bg-white rounded-lg border border-gray-100 p-4 space-y-3">
          <h2 className="text-sm font-medium flex items-center gap-2"><BookOpen size={16} /> Company Research</h2>
          <input value={companyName} onChange={e => setCompanyName(e.target.value)} placeholder="Company name..."
            className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm" />
          <button onClick={getResearch} disabled={loading === "research" || !companyName}
            className="px-3 py-1.5 bg-[#1A1A2E] text-white rounded text-sm disabled:opacity-50">
            {loading === "research" ? "Researching..." : "Research"}
          </button>
          {research && <div className="text-xs whitespace-pre-wrap p-2 bg-gray-50 rounded">{research}</div>}
        </div>

        {/* Salary Coach */}
        <div className="bg-white rounded-lg border border-gray-100 p-4 space-y-3">
          <h2 className="text-sm font-medium flex items-center gap-2"><DollarSign size={16} /> Salary Negotiation Coach</h2>
          <textarea value={offerText} onChange={e => setOfferText(e.target.value)} placeholder="Paste offer details: base, equity, bonus, benefits..."
            className="w-full h-24 p-2 border border-gray-200 rounded text-sm" />
          <button onClick={getCoaching} disabled={loading === "coach" || !offerText}
            className="px-3 py-1.5 border border-[#00D084] text-[#00D084] rounded text-sm disabled:opacity-50">
            {loading === "coach" ? "Analyzing..." : "Get Negotiation Script"}
          </button>
          {coaching && <div className="text-xs whitespace-pre-wrap p-2 bg-gray-50 rounded">{coaching}</div>}
        </div>
      </div>
    </div>
  );
}
