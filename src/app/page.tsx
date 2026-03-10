"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import ResumeUpload from "@/components/ResumeUpload";
import { FileSearch } from "lucide-react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleAnalyze = async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze resume");
      }

      // We are stateless, so pass the result stringified via query params,
      // or using sessionStorage. Since query params might hit URL length limits
      // with large suggestions, we'll use sessionStorage for this simple stateless app.
      sessionStorage.setItem("resumeAnalysisResult", JSON.stringify(data.data));

      router.push("/result");

    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 md:p-24 selection:bg-blue-200">

      <div className="w-full max-w-4xl flex flex-col items-center bg-white p-10 md:p-16 rounded-3xl shadow-xl shadow-blue-900/5">

        {/* Header Section */}
        <div className="flex flex-col items-center mb-12 text-center space-y-4">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 mb-2">
            <FileSearch className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 tracking-tight">
            AI Resume Analyzer
          </h1>
          <p className="text-lg text-gray-500 max-w-xl leading-relaxed">
            Upload your resume and get instant, AI-powered feedback. Discover your strengths,
            identify weaknesses, and receive actionable suggestions to land your dream job.
          </p>
        </div>

        {/* Upload Component */}
        <ResumeUpload
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
          error={error}
        />

        {/* Footer info */}
        <p className="mt-12 text-sm text-gray-400 text-center flex items-center justify-center space-x-1">
          <span>Your privacy is protected. Files are processed securely and never stored.</span>
        </p>
      </div>

    </main>
  );
}
