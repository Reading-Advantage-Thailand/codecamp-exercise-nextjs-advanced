import { NextRequest, NextResponse } from "next/server";
import { findProject, updateProject, deleteProject } from "@/lib/store";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const projectId = Number(id);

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

    if (title === undefined && description === undefined && status === undefined && ownerId === undefined) {
      return NextResponse.json(
        { error: "Validation failed: At least one field must be provided for update." },
        { status: 400 }
      );
    }

    const existingProject = findProject(projectId);
    if (!existingProject) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    // Build a partial update object containing only the defined fields
    const updateData: Record<string, any> = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) updateData.status = status;
    if (ownerId !== undefined) updateData.ownerId = ownerId;

    const updated = updateProject(projectId, updateData);
    return NextResponse.json(updated, { status: 200 });

  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body or server error" },
      { status: 400 }
    );
  }
}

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

    const existingProject = findProject(projectId);
    if (!existingProject) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    deleteProject(projectId);
    return new NextResponse(null, { status: 204 });

  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
