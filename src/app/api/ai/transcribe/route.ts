import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get("audio") as File;

    if (!audioFile) {
      return NextResponse.json(
        { error: "No audio file provided" },
        { status: 400 }
      );
    }

    const openaiApiKey = process.env.OPENAI_API_KEY;

    if (!openaiApiKey) {
      return NextResponse.json({
        transcription:
          "This is a demo transcription. In production, this would use OpenAI's Whisper API to transcribe your audio recording. The transcription would include the full text of what was said in the recording.",
      });
    }

    const formDataForWhisper = new FormData();
    formDataForWhisper.append("file", audioFile);
    formDataForWhisper.append("model", "whisper-1");
    formDataForWhisper.append("language", "en");

    const response = await fetch(
      "https://api.openai.com/v1/audio/transcriptions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiApiKey}`,
        },
        body: formDataForWhisper,
      }
    );

    if (!response.ok) {
      throw new Error("Transcription failed");
    }

    const data = await response.json();
    return NextResponse.json({ transcription: data.text });
  } catch (error) {
    console.error("Transcription error:", error);
    return NextResponse.json(
      { error: "Failed to transcribe audio" },
      { status: 500 }
    );
  }
}
