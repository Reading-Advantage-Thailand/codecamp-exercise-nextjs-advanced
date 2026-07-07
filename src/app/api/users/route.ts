import { NextRequest, NextResponse } from "next/server";
// Import users and addUser from @/lib/store
import { users, addUser } from "@/lib/store";

// Implement GET handler — return all users as JSON
export async function GET() {
  return NextResponse.json(users, { status: 200 });
}

// Implement POST handler
export async function POST(request: NextRequest) {
  try {
    // Parse the request body with request.json()
    const body = await request.json();
    const { name, email } = body;

    // Validate: name and email are required strings
    if (!name || typeof name !== "string" || !email || typeof email !== "string") {
      // Return 400 if validation fails
      return NextResponse.json(
        { error: "Validation failed: 'name' and 'email' are required strings." },
        { status: 400 }
      );
    }

    // Call addUser() and return 201 with the new user
    const newUser = addUser({ name, email });
    return NextResponse.json(newUser, { status: 201 });

  } catch (error) {
    // ป้องกันกรณีที่ยิง Body มั่วๆ มาแล้วทำให้ระบบ JSON.parse แครช
    return NextResponse.json(
      { error: "Invalid or malformed JSON payload" },
      { status: 400 }
    );
  }
}
