import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Memories API",
    endpoints: {
      "GET /api/memories": "List all memories",
      "POST /api/memories": "Create a new memory",
      "GET /api/memories/[id]": "Get a specific memory",
      "PUT /api/memories/[id]": "Update a memory",
      "DELETE /api/memories/[id]": "Delete a memory",
    },
  });
}
