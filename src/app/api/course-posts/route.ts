import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();
  const { courseId, studentId, sessionId, title, content, flair, isAnonymous } = body as {
    courseId: string;
    studentId: string;
    sessionId?: string | null;
    title: string;
    content: string;
    flair?: string;
    isAnonymous?: boolean;
  };

  if (!courseId || !studentId || !title?.trim() || !content?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const created = await prisma.coursePost.create({
    data: {
      courseId,
      studentId,
      sessionId: sessionId || null,
      title: title.trim(),
      body: content.trim(),
      flair: flair || "GENERAL",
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
    return NextResponse.json({ error: "Missing post id" }, { status: 400 });
  }

  const updated = await prisma.coursePost.update({
    where: { id },
    data: { upvotes: { increment: 1 } },
  });

  return NextResponse.json(updated);
}
