import { NextRequest, NextResponse } from "next/server";
import { users, addUser } from "@/lib/store";

export async function GET() {
  return NextResponse.json(users, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email } = body;

    if (!name || typeof name !== "string" || !email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Validation failed: 'name' and 'email' are required strings." },
        { status: 400 }
      );
    }

    const newUser = addUser({ name, email });
    return NextResponse.json(newUser, { status: 201 });

  } catch (error) {
    // Prevent system crash caused by empty or malformed JSON payloads from client requests
    return NextResponse.json(
      { error: "Invalid or malformed JSON payload" },
      { status: 400 }
    );
  }
}
