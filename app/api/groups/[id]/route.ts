import { NextResponse } from "next/server";
import {
  deleteGroup,
  getGroupById,
  updateGroup,
} from "@/lib/data";

type Params = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: Request,
  { params }: Params
) {
  const { id } = await params;

  const group = await getGroupById(id);

  if (!group) {
    return NextResponse.json(
      { error: "Group not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(group);
}

export async function PATCH(
  request: Request,
  { params }: Params
) {
  const { id } = await params;

  const body = await request.json();

  const group = await updateGroup(id, body);

  if (!group) {
    return NextResponse.json(
      { error: "Group not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(group);
}

export async function DELETE(
  request: Request,
  { params }: Params
) {
  const { id } = await params;

  const deleted = await deleteGroup(id);

  if (!deleted) {
    return NextResponse.json(
      { error: "Group not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    message: "Group deleted successfully",
  });
}