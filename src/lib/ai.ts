import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function chat(messages: any[], opts?: Partial<{ temperature: number; stream: boolean }>) {
  return openai.chat.completions.create({
    model: "gpt-4o",
    messages,
    temperature: opts?.temperature ?? 0.7,
    stream: opts?.stream ?? false,
  });
}

export async function streamChat(messages: any[]) {
  return chat(messages, { stream: true }) as Promise<AsyncIterable<any>>;
}

export async function generateEmbedding(text: string) {
  const res = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });
  return res.data[0].embedding;
}

export async function tailorResume(resumeText: string, jobDescription: string) {
  const res = await chat([
    { role: "system", content: "You are an expert resume writer. Rewrite the resume bullet points to match the job description keywords. Keep facts accurate. Return markdown." },
    { role: "user", content: `Resume:\n${resumeText}\n\nJob Description:\n${jobDescription}\n\nRewrite my resume to highlight relevant experience for this role.` },
  ]);
  return (res as any).choices[0].message.content;
}

export async function generateCoverLetter(resumeText: string, jobDescription: string, company: string, role: string, tone = "professional") {
  const res = await chat([
    { role: "system", content: `You write ${tone} cover letters that are specific (not generic), reference the company and role, and show genuine interest. Keep it under 400 words.` },
    { role: "user", content: `Role: ${role} at ${company}\n\nJob Description: ${jobDescription}\n\nMy Resume: ${resumeText}\n\nWrite a compelling cover letter.` },
  ]);
  return (res as any).choices[0].message.content;
}

export async function generateInterviewQuestions(jd: string) {
  const res = await chat([
    { role: "system", content: "Generate 15 likely interview questions based on this job description. Mix: 5 behavioral, 5 technical, 5 situational. Return as JSON array: [{question, category}]" },
    { role: "user", content: jd },
  ]);
  try {
    return JSON.parse((res as any).choices[0].message.content.replace(/```json|```/g, ""));
  } catch { return []; }
}

export async function scoreMatch(resumeText: string, jd: string) {
  const res = await chat([
    { role: "system", content: "Analyze how well this resume matches the job description. Return JSON: {score: 0-100, matchedSkills: [], missingSkills: [], analysis: string}" },
    { role: "user", content: `Resume:\n${resumeText}\n\nJob Description:\n${jd}` },
  ]);
  try {
    return JSON.parse((res as any).choices[0].message.content.replace(/```json|```/g, ""));
  } catch { return { score: 50, matchedSkills: [], missingSkills: [], analysis: "Analysis unavailable" }; }
}

export async function companyResearch(companyName: string) {
  const res = await chat([
    { role: "system", content: "You are a research analyst. Provide a concise company brief covering: mission, culture, recent news (last 6 months), key products, competitors. Use available knowledge." },
    { role: "user", content: `Research this company: ${companyName}` },
  ]);
  return (res as any).choices[0].message.content;
}

export async function salaryCoach(offerDetails: string) {
  const res = await chat([
    { role: "system", content: "You are a salary negotiation coach. Provide a negotiation script, market range data, and advice based on the offer details given." },
    { role: "user", content: offerDetails },
  ]);
  return (res as any).choices[0].message.content;
}
