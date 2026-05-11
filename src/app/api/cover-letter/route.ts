import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { prisma } from "@/lib/db";
import { generateCoverLetter } from "@/lib/ai";

export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { resumeText, jobDescription, company, role, tone, jobId, action } = body;

  if (action === "generate") {
    const content = await generateCoverLetter(resumeText, jobDescription, company, role, tone);
    return NextResponse.json({ content });
  }

  if (action === "save") {
    const cl = await prisma.coverLetter.create({
      data: { userId, jobAppId: jobId, content: body.content, tone: tone || "professional" },
    });
    return NextResponse.json(cl);
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
