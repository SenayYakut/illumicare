import { NextRequest, NextResponse } from "next/server";
import { chunkText } from "@/lib/rag";
import { vectorStore } from "@/lib/vectorStore";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const provider = (formData.get("provider") as string) || "Unknown Provider";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    let text: string;

    if (file.name.endsWith(".pdf")) {
      const pdfParse = (await import("pdf-parse")).default;
      const buffer = Buffer.from(await file.arrayBuffer());
      const pdfData = await pdfParse(buffer);
      text = pdfData.text;
    } else if (file.name.endsWith(".txt")) {
      text = await file.text();
    } else {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload a PDF or TXT file." },
        { status: 400 }
      );
    }

    const chunks = chunkText(text, provider, file.name);
    vectorStore.addChunks(chunks);

    return NextResponse.json({
      success: true,
      chunksAdded: chunks.length,
      fileName: file.name,
    });
  } catch (error) {
    console.error("Upload error:", error);
    const message = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
