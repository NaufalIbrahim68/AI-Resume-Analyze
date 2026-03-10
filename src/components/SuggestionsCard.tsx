import React from "react";
import { CheckCircle2, XCircle, Lightbulb } from "lucide-react";

interface SuggestionsCardProps {
    title: string;
    items: string[];
    type: "strengths" | "weaknesses" | "suggestions";
}

export default function SuggestionsCard({ title, items, type }: SuggestionsCardProps) {
    // Determine styling and icon based on the type of list
    let Icon = Lightbulb;
    let headerColor = "bg-blue-50 text-blue-800 border-blue-100";
    let iconColor = "text-blue-500";
    let ringColor = "ring-blue-50";

    switch (type) {
        case "strengths":
            Icon = CheckCircle2;
            headerColor = "bg-green-50 text-green-800 border-green-100";
            iconColor = "text-green-500";
            ringColor = "ring-green-50";
            break;
        case "weaknesses":
            Icon = XCircle;
            headerColor = "bg-red-50 text-red-800 border-red-100";
            iconColor = "text-red-500";
            ringColor = "ring-red-50";
            break;
        case "suggestions":
            Icon = Lightbulb;
            headerColor = "bg-amber-50 text-amber-800 border-amber-100";
            iconColor = "text-amber-500";
            ringColor = "ring-amber-50";
            break;
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-full flex flex-col">
            <div className={`px-6 py-4 flex items-center space-x-3 border-b ${headerColor}`}>
                <div className={`p-1.5 rounded-full bg-white shadow-sm ring-4 ${ringColor}`}>
                    <Icon className={`w-5 h-5 ${iconColor}`} />
                </div>
                <h3 className="font-bold text-lg">{title}</h3>
            </div>

            <div className="p-6 flex-grow">
                {items && items.length > 0 ? (
                    <ul className="space-y-4">
                        {items.map((item, index) => (
                            <li key={index} className="flex items-start">
                                <span className="inline-block w-2 h-2 mt-2 mr-3 bg-gray-300 rounded-full flex-shrink-0" />
                                <span className="text-gray-700 leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500 italic text-sm text-center py-4">
                        No items to display.
                    </p>
                )}
            </div>
        </div>
    );
}
