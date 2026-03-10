"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalysisResult } from "@/types/analysis";
import ResumeScore from "@/components/ResumeScore";
import SkillTags from "@/components/SkillTags";
import SuggestionsCard from "@/components/SuggestionsCard";
import { ArrowLeft, Award, Zap } from "lucide-react";

export default function ResultPage() {
    const router = useRouter();
    const [result, setResult] = useState<AnalysisResult | null>(null);

    useEffect(() => {
        // Retrieve the analysis result from sessionStorage
        const storedResult = sessionStorage.getItem("resumeAnalysisResult");

        if (storedResult) {
            try {
                setResult(JSON.parse(storedResult));
            } catch (e) {
                console.error("Failed to parse result data");
                router.push("/");
            }
        } else {
            // If no result is found, redirect to home
            router.push("/");
        }
    }, [router]);

    if (!result) {
        // Show a blank/loading state briefly before redirect happens
        return <div className="min-h-screen bg-slate-50"></div>;
    }

    return (
        <main className="min-h-screen bg-slate-50 py-12 px-6 md:px-24">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header navigation */}
                <div className="flex items-center justify-between mb-8">
                    <button
                        onClick={() => {
                            sessionStorage.removeItem("resumeAnalysisResult");
                            router.push("/");
                        }}
                        className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors py-2 px-4 rounded-full hover:bg-white bg-transparent"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span className="font-medium">Analyze Another Resume</span>
                    </button>

                    <div className="flex items-center space-x-2 text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
                        <Zap className="w-5 h-5 text-indigo-500" />
                        <span className="font-semibold text-sm tracking-wide">AI-Powered Analysis complete</span>
                    </div>
                </div>

                {/* Top Section - Score and Skills */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Score Box */}
                    <div className="lg:col-span-1">
                        <ResumeScore score={result.score} />
                    </div>

                    {/* Technical Skills Box */}
                    <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                <Award className="w-6 h-6" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">Detected Skills</h2>
                        </div>
                        <p className="text-gray-500 mb-2 text-sm">Skills successfully identified from your resume content.</p>
                        <div className="flex-grow flex items-start">
                            <SkillTags skills={result.skills} />
                        </div>
                    </div>
                </div>

                {/* Bottom Section - Detailed Feedback */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <SuggestionsCard
                        title="Key Strengths"
                        items={result.strengths}
                        type="strengths"
                    />
                    <SuggestionsCard
                        title="Weaknesses"
                        items={result.weaknesses}
                        type="weaknesses"
                    />
                    <SuggestionsCard
                        title="Suggestions for Improvement"
                        items={result.suggestions}
                        type="suggestions"
                    />
                </div>

            </div>
        </main>
    );
}
