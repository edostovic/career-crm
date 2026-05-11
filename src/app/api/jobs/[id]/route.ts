import { prisma } from "@/lib/db";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";
import { z } from "zod";

const statusSchema = z.object({
  status: z.enum(["SAVED","APPLIED","PHONE_SCREEN","INTERVIEW","FINAL_ROUND","OFFER","REJECTED","WITHDRAWN"]),
  note: z.string().optional(),
});

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const job = await prisma.jobApplication.findFirst({
    where: { id: params.id, userId },
    include: {
      statusHistory: { orderBy: { changedAt: "desc" } },
      coverLetters: true,
      contacts: { include: { contact: true } },
      tasks: { orderBy: { createdAt: "desc" } },
      documents: true,
    },
  });
  if (!job) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(job);
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const isStatusUpdate = body.status !== undefined;

  if (isStatusUpdate) {
    const parsed = statusSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

    const current = await prisma.jobApplication.findFirst({ where: { id: params.id, userId } });
    if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const [updated] = await prisma.$transaction([
      prisma.jobApplication.update({
        where: { id: params.id },
        data: { status: parsed.data.status },
      }),
      prisma.statusHistory.create({
        data: {
          jobAppId: params.id,
          fromStatus: current.status,
          toStatus: parsed.data.status,
          note: parsed.data.note,
        },
      }),
    ]);
    return NextResponse.json(updated);
  }

  const updated = await prisma.jobApplication.update({
    where: { id: params.id },
    data: body,
  });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.jobApplication.deleteMany({ where: { id: params.id, userId } });
  return NextResponse.json({ success: true });
}
