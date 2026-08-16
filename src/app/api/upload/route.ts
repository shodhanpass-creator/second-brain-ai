import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // In production, this would upload to Supabase Storage
    // For now, we'll return a mock response
    return NextResponse.json({
      message: "File uploaded successfully",
      file: {
        name: file.name,
        size: file.size,
        type: file.type,
        url: URL.createObjectURL(file),
      },
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 }
    );
  }
}
