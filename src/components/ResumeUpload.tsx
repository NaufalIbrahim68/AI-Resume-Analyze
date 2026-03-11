import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileText, Loader2, AlertCircle, CheckCircle2, Sparkles } from "lucide-react";

interface ResumeUploadProps {
    onAnalyze: (file: File) => void;
    isLoading: boolean;
    error: string | null;
}

export default function ResumeUpload({
    onAnalyze,
    isLoading,
    error,
}: ResumeUploadProps) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            setSelectedFile(acceptedFiles[0]);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive, isDragReject } =
        useDropzone({
            onDrop,
            accept: {
                "application/pdf": [".pdf"],
            },
            multiple: false,
        });

    const handleAnalyzeClick = () => {
        if (selectedFile) {
            onAnalyze(selectedFile);
        }
    };

    return (
        <div className="w-full flex flex-col items-center">
            {/* Dropzone Area */}
            <div
                {...getRootProps()}
                className={`w-full p-10 rounded-2xl transition-all duration-300 cursor-pointer flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden group
                    ${isDragActive
                        ? "bg-indigo-500/10 border-indigo-500/50"
                        : isDragReject || error
                            ? "bg-red-500/10 border-red-500/50"
                            : "bg-slate-800/40 border-slate-700 hover:bg-slate-800/60 hover:border-indigo-500/50"
                    } border-2 border-dashed
                `}
            >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <input {...getInputProps()} />

                {selectedFile ? (
                    <div className="flex flex-col items-center space-y-4 text-center z-10 animate-in fade-in zoom-in duration-300">
                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full blur opacity-30"></div>
                            <div className="relative p-4 bg-slate-900 rounded-full border border-emerald-500/30">
                                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                            </div>
                        </div>
                        <div>
                            <p className="font-semibold text-white text-xl">
                                {selectedFile.name}
                            </p>
                            <p className="text-sm text-slate-400 mt-1">
                                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • PDF Document
                            </p>
                        </div>
                        <p className="text-sm text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
                            Click or drag to replace the file
                        </p>
                    </div>
                ) : (
                    <div className="flex flex-col items-center space-y-6 text-center z-10">
                        <div
                            className={`p-5 rounded-full transition-all duration-300 ${isDragActive
                                ? "bg-indigo-500 text-white shadow-[0_0_30px_rgba(99,102,241,0.5)] scale-110"
                                : "bg-slate-800 text-indigo-400 border border-slate-700/50 shadow-inner group-hover:scale-110 group-hover:border-indigo-500/30"
                                }`}
                        >
                            <UploadCloud className="w-10 h-10" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-200 text-xl">
                                {isDragActive
                                    ? "Drop to Analyze..."
                                    : "Drag & drop your resume"}
                            </p>
                            <p className="text-sm text-slate-400 mt-2">
                                Supports PDF up to 10MB
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="mt-6 flex items-center space-x-3 text-red-400 bg-red-500/10 border border-red-500/20 px-5 py-4 rounded-xl w-full backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}

            {/* Action Button */}
            <button
                onClick={(e) => { e.stopPropagation(); handleAnalyzeClick(); }}
                disabled={!selectedFile || isLoading}
                className={`relative mt-8 w-full md:w-auto px-12 py-4 rounded-full font-bold text-white text-lg tracking-wide transition-all duration-300 overflow-hidden group ${!selectedFile || isLoading
                        ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                        : "bg-indigo-600 hover:bg-indigo-500 border border-indigo-500 shadow-[0_0_40px_rgba(79,70,229,0.4)] hover:shadow-[0_0_60px_rgba(79,70,229,0.6)] hover:-translate-y-1"
                    }`}
            >
                {/* Button shine effect */}
                {!(!selectedFile || isLoading) && (
                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine_1.5s_ease-out] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
                )}

                <div className="relative flex items-center justify-center">
                    {isLoading ? (
                        <>
                            <Loader2 className="w-6 h-6 mr-3 animate-spin text-indigo-300" />
                            <span className="animate-pulse">Analyzing Profile...</span>
                        </>
                    ) : (
                        <>
                            <span>Start Analysis</span>
                            <Sparkles className="w-5 h-5 ml-2 text-indigo-200" />
                        </>
                    )}
                </div>
            </button>
        </div>
    );
}
