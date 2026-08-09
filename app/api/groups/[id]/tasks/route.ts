import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createTask } from "@/lib/data";

type Params = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: Request,
  { params }: Params
) {
  const { id } = await params;

  const group = await prisma.group.findUnique({
    where: { id },
  });

  if (!group) {
    return NextResponse.json(
      { error: "Group not found" },
      { status: 404 }
    );
  }

  const tasks = await prisma.task.findMany({
    where: { groupId: id },
  });

  return NextResponse.json(tasks);
}

export async function POST(
  request: Request,
  { params }: Params
) {
  const { id } = await params;

  const body = await request.json();

  if (!body.title) {
    return NextResponse.json(
      { error: "Title is required" },
      { status: 400 }
    );
  }

  const task = await createTask(id, body.title);

  if (!task) {
    return NextResponse.json(
      { error: "Group not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(task, { status: 201 });
}