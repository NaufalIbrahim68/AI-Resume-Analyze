"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import ResumeUpload from "@/components/ResumeUpload";
import { Sparkles, Bot, ShieldCheck } from "lucide-react";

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

      sessionStorage.setItem("resumeAnalysisResult", JSON.stringify(data.data));
      router.push("/result");

    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 md:p-24 selection:bg-indigo-500/30 overflow-hidden">

      {/* Background Animated Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-[blob_7s_infinite]"></div>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-[blob_7s_infinite_2s]"></div>
      <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-[blob_7s_infinite_4s]"></div>

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center">

        {/* Header Section */}
        <div className="flex flex-col items-center mb-10 text-center space-y-6 animate-[float_6s_ease-in-out_infinite]">
          <div className="relative inline-flex mb-2 group">
            <div className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-full blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-pulse"></div>
            <div className="relative inline-flex items-center justify-center px-4 py-1.5 text-sm font-semibold text-white bg-slate-900 rounded-full border border-slate-800">
              <Sparkles className="w-4 h-4 mr-2 text-indigo-400" />
              <span>Version 2.0 AI Engine</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 tracking-tight pb-2">
            Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Resume</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
            Upload your resume and get instant, AI-powered feedback. Discover hidden strengths,
            identify critical gaps, and land your dream job with actionable insights.
          </p>
        </div>

        {/* Upload Component with Glassmorphism */}
        <div className="w-full relative group rounded-3xl z-20">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-full bg-slate-900/60 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-slate-700/50 shadow-2xl">
            <ResumeUpload
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-800/30 border border-slate-700/30 backdrop-blur-sm transition-all hover:bg-slate-800/50">
            <div className="p-3 bg-indigo-500/10 rounded-xl">
              <Bot className="w-6 h-6 text-indigo-400" />
            </div>
            <div className="text-left">
              <h3 className="text-white font-medium">Advanced AI Analysis</h3>
              <p className="text-sm text-slate-400">Powered by cutting-edge Gemini models</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-800/30 border border-slate-700/30 backdrop-blur-sm transition-all hover:bg-slate-800/50">
            <div className="p-3 bg-emerald-500/10 rounded-xl">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="text-left">
              <h3 className="text-white font-medium">100% Private & Secure</h3>
              <p className="text-sm text-slate-400">Files are processed in memory and never stored</p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
