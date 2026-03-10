import React from "react";

interface SkillTagsProps {
    skills: string[];
}

export default function SkillTags({ skills }: SkillTagsProps) {
    if (!skills || skills.length === 0) {
        return (
            <div className="text-gray-500 italic text-sm">
                No technical skills detected.
            </div>
        );
    }

    return (
        <div className="flex flex-wrap gap-2 mt-4">
            {skills.map((skill, index) => (
                <span
                    key={index}
                    className="px-4 py-1.5 bg-blue-50 text-blue-700 text-sm font-semibold rounded-full border border-blue-100 shadow-sm"
                >
                    {skill}
                </span>
            ))}
        </div>
    );
}
