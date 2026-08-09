import { NextResponse } from "next/server";
import { deleteTask, updateTask } from "@/lib/data";

type Params = {
  params: Promise<{
    id: string;
    taskId: string;
  }>;
};

export async function PATCH(
  request: Request,
  { params }: Params
) {
  const { id, taskId } = await params;

  const body = await request.json();

  const task = await updateTask(id, taskId, body);

  if (!task) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(task);
}

export async function DELETE(
  request: Request,
  { params }: Params
) {
  const { id, taskId } = await params;

  const deleted = await deleteTask(id, taskId);

  if (!deleted) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    message: "Task deleted successfully",
  });
}