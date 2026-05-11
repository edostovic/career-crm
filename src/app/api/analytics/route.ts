import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { prisma } from "@/lib/db";

export async function GET() {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const jobs = await prisma.jobApplication.findMany({ where: { userId } });
  const total = jobs.length;
  const offered = jobs.filter(j => j.status === "OFFER").length;
  const interviewed = jobs.filter(j => ["PHONE_SCREEN","INTERVIEW","FINAL_ROUND"].includes(j.status)).length;
  const stages = ["SAVED","APPLIED","PHONE_SCREEN","INTERVIEW","FINAL_ROUND","OFFER","REJECTED"];
  const byStage = stages.map(s => ({ stage: s, count: jobs.filter(j => j.status === s).length }));

  return NextResponse.json({
    total,
    offered,
    interviewed,
    conversionRate: total > 0 ? Math.round((offered / total) * 100) : 0,
    byStage,
    applicationsPerWeek: Math.max(1, Math.round(total / 4)),
    avgMatchScore: Math.round(
      jobs.filter(j => j.matchScore).reduce((a, j) => a + (j.matchScore || 0), 0) /
      Math.max(1, jobs.filter(j => j.matchScore).length)
    ),
  });
}
