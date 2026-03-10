import React from "react";

interface ResumeScoreProps {
    score: number;
}

export default function ResumeScore({ score }: ResumeScoreProps) {
    // Determine color based on score
    let colorClass = "text-green-500";
    let circleColorClass = "stroke-green-500";
    let subtitle = "Excellent Resume";

    if (score < 50) {
        colorClass = "text-red-500";
        circleColorClass = "stroke-red-500";
        subtitle = "Needs Major Improvement";
    } else if (score < 75) {
        colorClass = "text-yellow-500";
        circleColorClass = "stroke-yellow-500";
        subtitle = "Good, But Can Be Better";
    }

    // Calculate SVG circle offset based on percentage
    const circleRadius = 50;
    const circleCircumference = 2 * Math.PI * circleRadius;
    const strokeDashoffset =
        circleCircumference - (score / 100) * circleCircumference;

    return (
        <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Overall Score</h2>

            <div className="relative flex items-center justify-center w-40 h-40">
                {/* Background Circle */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="80"
                        cy="80"
                        r={circleRadius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-gray-100"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx="80"
                        cy="80"
                        r={circleRadius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={circleCircumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className={`${circleColorClass} transition-all duration-1000 ease-out`}
                    />
                </svg>

                {/* Score Text */}
                <div className="absolute flex flex-col items-center justify-center">
                    <span className={`text-4xl font-extrabold ${colorClass}`}>
                        {score}
                    </span>
                    <span className="text-gray-400 text-sm font-medium">/ 100</span>
                </div>
            </div>

            <p className="mt-6 font-medium text-gray-600 text-center">{subtitle}</p>
        </div>
    );
}
