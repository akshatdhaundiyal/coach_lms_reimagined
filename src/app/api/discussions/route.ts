import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();
  const { sessionId, studentId, question, visibility, isAnonymous } = body as {
    sessionId: string;
    studentId: string;
    question: string;
    visibility?: "CLASS_BOARD" | "FACULTY_ONLY";
    isAnonymous?: boolean;
  };

  if (!sessionId || !studentId || !question?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const created = await prisma.sessionDiscussion.create({
    data: {
      sessionId,
      studentId,
      question: question.trim(),
      visibility: visibility === "FACULTY_ONLY" ? "FACULTY_ONLY" : "CLASS_BOARD",
      isAnonymous: Boolean(isAnonymous),
    },
    include: { student: { select: { name: true } } },
  });

  return NextResponse.json(created, { status: 201 });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const { id } = body as { id: string };

  if (!id) {
    return NextResponse.json({ error: "Missing discussion id" }, { status: 400 });
  }

  const updated = await prisma.sessionDiscussion.update({
    where: { id },
    data: { upvotes: { increment: 1 } },
  });

  return NextResponse.json(updated);
}
