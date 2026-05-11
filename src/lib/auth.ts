import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";

export function withAuth(handler: Function) {
  return async (req: Request, context?: any) => {
    const { userId } = auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return handler(req, context, userId);
  };
}
