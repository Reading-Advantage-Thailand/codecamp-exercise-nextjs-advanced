import { NextRequest, NextResponse } from "next/server";
import { users, addUser } from "@/lib/store";

export async function GET() {
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.name || typeof body.name !== "string") {
    return NextResponse.json({ error: "name is required" }, { status: 400 });
  }
  if (!body.email || typeof body.email !== "string") {
    return NextResponse.json({ error: "email is required" }, { status: 400 });
  }

  const user = addUser({ name: body.name, email: body.email });
  return NextResponse.json(user, { status: 201 });
}
