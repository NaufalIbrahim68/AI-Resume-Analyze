import { GoogleGenerativeAI } from "@google/generative-ai";
import { AnalysisResult } from "@/types/analysis";

export async function analyzeResumeWithAI(resumeText: string): Promise<AnalysisResult> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not set in the environment variables.");
    }

    // Initialize the Google Generative AI client inside the function 
    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash-lite",
        generationConfig: {
            responseMimeType: "application/json",
        }
    });

    const prompt = `
Analyze the following resume and return structured feedback including:
- Resume score from 0 to 100
- Key strengths
- Weaknesses
- Suggested improvements
- Detected technical skills

The response MUST be valid JSON with the exact following schema:
{
  "score": number,
  "strengths": string[],
  "weaknesses": string[],
  "skills": string[],
  "suggestions": string[]
}

Resume Text:
"""
${resumeText}
"""
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const jsonString = response.text();

        // Attempt to parse the exact JSON. Sometimes AI returns markdown code block decorators.
        const cleanJsonString = jsonString.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsedData: AnalysisResult = JSON.parse(cleanJsonString);

        return parsedData;
    } catch (error: any) {
        console.error("AI Analysis failed:", error);
        throw new Error(`Failed to analyze resume with AI: ${error?.message || 'unknown error'}`);
    }
}
