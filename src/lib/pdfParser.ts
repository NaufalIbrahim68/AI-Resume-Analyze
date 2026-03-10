import PDFParser from "pdf2json";

/**
 * Extracts text from a PDF file using pdf2json
 */
export async function extractTextFromPDF(file: File): Promise<string> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        return new Promise((resolve, reject) => {
            const pdfParser = new PDFParser(null, 1 as any);

            pdfParser.on("pdfParser_dataError", (errData: any) =>
                reject(errData.parserError)
            );

            pdfParser.on("pdfParser_dataReady", () => {
                // extract raw text from parsing output
                const text = pdfParser.getRawTextContent();
                resolve(text);
            });

            pdfParser.parseBuffer(buffer);
        });
    } catch (error) {
        console.error("Error parsing PDF file:", error);
        throw new Error(
            "Failed to extract text from the PDF file. Please ensure it is a valid PDF document."
        );
    }
}
