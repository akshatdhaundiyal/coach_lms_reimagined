import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();
  const { announcementId, studentId, content } = body as {
    announcementId: string;
    studentId: string;
    content: string;
  };

  if (!announcementId || !studentId || !content?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const reply = await prisma.announcementReply.create({
    data: {
      announcementId,
      studentId,
      body: content.trim(),
    },
    include: { student: { select: { name: true } } },
  });

  return NextResponse.json(reply, { status: 201 });
}
