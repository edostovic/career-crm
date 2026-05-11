import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { prisma } from "@/lib/db";
import { tailorResume, scoreMatch } from "@/lib/ai";

export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { action, resumeText, jobDescription, jobId } = body;

  if (action === "tailor") {
    const tailored = await tailorResume(resumeText, jobDescription);
    return NextResponse.json({ content: tailored });
  }

  if (action === "score") {
    const score = await scoreMatch(resumeText, jobDescription);
    if (jobId) {
      await prisma.jobApplication.update({
        where: { id: jobId },
        data: { matchScore: score.score },
      });
    }
    return NextResponse.json(score);
  }

  if (action === "save") {
    const resume = await prisma.masterResume.upsert({
      where: { userId },
      create: { userId, parsedData: body.data, rawText: resumeText },
      update: { parsedData: body.data, rawText: resumeText },
    });
    return NextResponse.json(resume);
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
