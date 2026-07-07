import { NextRequest, NextResponse } from "next/server";
// Import findProject, updateProject, deleteProject from @/lib/store
import { findProject, updateProject, deleteProject } from "@/lib/store";

type RouteContext = { params: Promise<{ id: string }> };

// Implement GET handler — return project by ID, 404 if not found
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const projectId = Number(id);

    // Validate if the ID is a valid number
    if (isNaN(projectId)) {
      return NextResponse.json(
        { error: "Invalid project ID format. Must be a number." },
        { status: 400 }
      );
    }

    const project = findProject(projectId);

    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(project, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// Implement PUT handler — update project, validate body, 404 if not found
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const projectId = Number(id);

    if (isNaN(projectId)) {
      return NextResponse.json(
        { error: "Invalid project ID format. Must be a number." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { title, description, status, ownerId } = body;

    // Validate that at least one field is provided for update
    if (!title && !description && !status && !ownerId) {
      return NextResponse.json(
        { error: "Validation failed: At least one field (title, description, status, ownerId) must be provided for update." },
        { status: 400 }
      );
    }

    // Check if project exists before trying to update
    const existingProject = findProject(projectId);
    if (!existingProject) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    // Call store function to update the resource
    const updated = updateProject(projectId, { title, description, status, ownerId });
    return NextResponse.json(updated, { status: 200 });

  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body or server error" },
      { status: 400 }
    );
  }
}

// Implement DELETE handler — delete project, return 204, 404 if not found
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const projectId = Number(id);

    if (isNaN(projectId)) {
      return NextResponse.json(
        { error: "Invalid project ID format. Must be a number." },
        { status: 400 }
      );
    }

    // Check if the project exists before attempting deletion
    const existingProject = findProject(projectId);
    if (!existingProject) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    // Call store function to delete
    deleteProject(projectId);

    // Return a 204 No Content response for successful deletion
    return new NextResponse(null, { status: 204 });

  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
