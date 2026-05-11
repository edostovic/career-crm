import { prisma } from "@/lib/db";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";
import { z } from "zod";

const createSchema = z.object({
  companyName: z.string().min(1),
  roleTitle: z.string().min(1),
  jobDescription: z.string().optional(),
  sourceUrl: z.string().url().optional(),
  status: z.enum(["SAVED","APPLIED","PHONE_SCREEN","INTERVIEW","FINAL_ROUND","OFFER","REJECTED","WITHDRAWN"]).optional(),
  salaryMin: z.number().int().optional(),
  salaryMax: z.number().int().optional(),
  location: z.string().optional(),
  remote: z.boolean().optional(),
  deadline: z.string().datetime().optional(),
});

export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const job = await prisma.jobApplication.create({
    data: {
      userId,
      ...parsed.data,
      deadline: parsed.data.deadline ? new Date(parsed.data.deadline) : undefined,
    },
  });

  await prisma.statusHistory.create({
    data: { jobAppId: job.id, toStatus: job.status },
  });

  return NextResponse.json(job);
}

export async function GET(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const search = searchParams.get("search");

  const where: any = { userId };
  if (status) where.status = status;
  if (search) where.OR = [
    { roleTitle: { contains: search, mode: "insensitive" } },
    { companyName: { contains: search, mode: "insensitive" } },
  ];

  const jobs = await prisma.jobApplication.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    include: { statusHistory: { orderBy: { changedAt: "desc" }, take: 5 } },
  });

  return NextResponse.json(jobs);
}
