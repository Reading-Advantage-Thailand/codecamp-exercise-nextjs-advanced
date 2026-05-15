import { NextRequest, NextResponse } from "next/server";
import { projects, addProject } from "@/lib/store";

export async function GET(request: NextRequest) {
  const status = request.nextUrl.searchParams.get("status");

  if (status) {
    const filtered = projects.filter((p) => p.status === status);
    return NextResponse.json(filtered);
  }

  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.title || typeof body.title !== "string") {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }
  if (!body.description || typeof body.description !== "string") {
    return NextResponse.json({ error: "description is required" }, { status: 400 });
  }
  if (!["planning", "active", "completed"].includes(body.status)) {
    return NextResponse.json({ error: "status must be planning, active, or completed" }, { status: 400 });
  }
  if (!body.ownerId || typeof body.ownerId !== "number") {
    return NextResponse.json({ error: "ownerId is required" }, { status: 400 });
  }

  const project = addProject({
    title: body.title,
    description: body.description,
    status: body.status,
    ownerId: body.ownerId,
  });
  return NextResponse.json(project, { status: 201 });
}
