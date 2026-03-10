import { NextRequest, NextResponse } from "next/server";
import { extractTextFromPDF } from "@/lib/pdfParser";

export const runtime = "nodejs";
import { analyzeResumeWithAI } from "@/lib/aiClient";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File | null;

        if (!file) {
            return NextResponse.json(
                { error: "No file provided" },
                { status: 400 }
            );
        }

        if (file.type !== "application/pdf") {
            return NextResponse.json(
                { error: "Invalid file type. Only PDF is allowed." },
                { status: 400 }
            );
        }

        // 1. Extract text from the PDF file
        const resumeText = await extractTextFromPDF(file);

        if (!resumeText || resumeText.trim().length === 0) {
            return NextResponse.json(
                { error: "Could not extract any text from the PDF. It might be scanned or empty." },
                { status: 400 }
            );
        }

        // 2. Send the extracted text to the AI for analysis
        const analysisResult = await analyzeResumeWithAI(resumeText);

        // 3. Return the result directly (Stateless)
        return NextResponse.json({ success: true, data: analysisResult });

    } catch (error: any) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: error?.message || "An unexpected error occurred during analysis." },
            { status: 500 }
        );
    }
}
