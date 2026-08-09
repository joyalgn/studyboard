import { NextResponse } from "next/server";
import { createGroup, getGroups } from "@/lib/data";

export async function GET() {
  const groups = await getGroups();

  return NextResponse.json(groups);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name || !body.subject) {
    return NextResponse.json(
      { error: "Name and subject are required" },
      { status: 400 }
    );
  }

  const group = await createGroup({
    name: body.name,
    subject: body.subject,
    memberCount: body.memberCount ?? 1,
  });

  return NextResponse.json(group, { status: 201 });
} 