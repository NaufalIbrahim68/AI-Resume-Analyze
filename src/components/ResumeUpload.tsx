import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileText, Loader2, AlertCircle } from "lucide-react";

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
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
            {/* Dropzone Area */}
            <div
                {...getRootProps()}
                className={`w-full p-10 border-2 border-dashed rounded-2xl transition-all duration-300 cursor-pointer flex flex-col items-center justify-center min-h-[250px]
          ${isDragActive
                        ? "border-blue-500 bg-blue-50"
                        : isDragReject || error
                            ? "border-red-400 bg-red-50"
                            : "border-gray-300 hover:border-blue-400 hover:bg-slate-50"
                    }
        `}
            >
                <input {...getInputProps()} />

                {selectedFile ? (
                    <div className="flex flex-col items-center space-y-4 text-center">
                        <div className="p-4 bg-green-100 rounded-full text-green-600">
                            <FileText className="w-10 h-10" />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-800 text-lg">
                                {selectedFile.name}
                            </p>
                            <p className="text-sm text-gray-500">
                                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • PDF Document
                            </p>
                        </div>
                        <p className="text-sm text-blue-600 font-medium">
                            Click or drag to replace the file
                        </p>
                    </div>
                ) : (
                    <div className="flex flex-col items-center space-y-4 text-center">
                        <div
                            className={`p-4 rounded-full ${isDragActive ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"
                                }`}
                        >
                            <UploadCloud className="w-10 h-10" />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-800 text-lg">
                                {isDragActive
                                    ? "Drop your resume here..."
                                    : "Drag & drop your resume"}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                Only PDF files are supported
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="mt-4 flex items-center space-x-2 text-red-600 bg-red-50 px-4 py-3 rounded-xl w-full">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}

            {/* Action Button */}
            <button
                onClick={handleAnalyzeClick}
                disabled={!selectedFile || isLoading}
                className={`mt-8 w-full md:w-auto px-10 py-4 rounded-full font-bold text-white text-lg shadow-lg transition-all duration-300 transform ${!selectedFile || isLoading
                        ? "bg-gray-400 cursor-not-allowed opacity-70"
                        : "bg-blue-600 hover:bg-blue-700 hover:-translate-y-1 hover:shadow-blue-500/30"
                    } flex items-center justify-center`}
            >
                {isLoading ? (
                    <>
                        <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                        Analyzing Resume...
                    </>
                ) : (
                    "Analyze Resume"
                )}
            </button>
        </div>
    );
}
