import { NextRequest, NextResponse } from "next/server";
// Import projects and addProject from @/lib/store
import { projects, addProject } from "@/lib/store";

// Implement GET handler
// - Return all projects as JSON
// - Support ?status= query parameter to filter projects
export async function GET(request: NextRequest) {
  try {
    const status = request.nextUrl.searchParams.get("status");

    // Filter projects locally if status parameter is provided
    if (status) {
      const filteredProjects = projects.filter(
        (project) => project.status.toLowerCase() === status.toLowerCase()
      );
      return NextResponse.json(filteredProjects, { status: 200 });
    }

    // Return all projects if no filter is applied
    return NextResponse.json(projects, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// Implement POST handler
// - Parse and validate the request body
// - Required: title, description, status, ownerId
// - Return 400 if validation fails
// - Call addProject() and return 201
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, status, ownerId } = body;

    // Validate: Required fields must be non-empty strings
    if (
      !title || typeof title !== "string" ||
      !description || typeof description !== "string" ||
      !status || typeof status !== "string" ||
      !ownerId || typeof ownerId !== "string"
    ) {
      return NextResponse.json(
        { 
          error: "Validation failed: 'title', 'description', 'status', and 'ownerId' are required strings." 
        },
        { status: 400 }
      );
    }

    // Optional status validation to match expected standard schema values
    const validStatuses = ["active", "completed", "pending"];
    if (!validStatuses.includes(status.toLowerCase())) {
      return NextResponse.json(
        { 
          error: "Validation failed: 'status' must be one of: 'active', 'completed', or 'pending'." 
        },
        { status: 400 }
      );
    }

    // Call addProject() and return 201 with the newly created project
    const newProject = addProject({
      title,
      description,
      status: status.toLowerCase() as "active" | "completed" | "pending",
      ownerId
    });

    return NextResponse.json(newProject, { status: 201 });

  } catch (error) {
    // Catch JSON parsing errors or any database store write errors safely
    return NextResponse.json(
      { error: "Invalid or malformed JSON payload" },
      { status: 400 }
    );
  }
}
