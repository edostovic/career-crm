import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { generateInterviewQuestions, companyResearch, scoreMatch } from "@/lib/ai";

export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();

  if (body.action === "questions" || req.url?.includes("questions")) {
    const questions = await generateInterviewQuestions(body.jobDescription);
    return NextResponse.json(questions);
  }

  if (body.action === "research" || req.url?.includes("research")) {
    const research = await companyResearch(body.companyName);
    return NextResponse.json({ content: research });
  }

  if (body.action === "feedback") {
    const fb = await scoreMatch(body.answer, body.question);
    return NextResponse.json({ content: fb.analysis || "Good answer. Consider adding specific metrics and outcomes." });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
