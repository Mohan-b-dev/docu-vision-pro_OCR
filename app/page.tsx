"use client";

import { useState } from "react";
import FileUpload from "../components/FileUpload";
import FilePreview from "../components/FilePreview";
import OCRProgress from "../components/OCRProgress";
import ExtractedText from "../components/ExtractedText";
import { Upload, FileText, Image, Scan, Zap, Sparkles } from "lucide-react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [extractedText, setExtractedText] = useState("");
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [fileType, setFileType] = useState("");

  const handleFileUpload = (uploadedFile) => {
    setFile(uploadedFile);
    setExtractedText("");
    setProgress(0);

    const fileUrl = URL.createObjectURL(uploadedFile);
    setPreview(fileUrl);

    if (uploadedFile.type.startsWith("image/")) {
      setFileType("image");
    } else if (uploadedFile.type === "application/pdf") {
      setFileType("pdf");
    }
  };

  const handleTextExtracted = (text) => {
    setExtractedText(text);
    setIsProcessing(false);
    setProgress(100);
  };

  const handleProcessingStart = () => {
    setIsProcessing(true);
    setProgress(0);
  };

  const handleProcessingEnd = () => {};

  const resetUpload = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    setExtractedText("");
    setProgress(0);
    setIsProcessing(false);
    setFileType("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-lg opacity-75 animate-pulse"></div>
              <div className="relative p-4 bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl">
                <Scan className="w-10 h-10 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-5xl font-bold text-white mb-3 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                VisionX
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                AI-powered document intelligence for instant CID extraction
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/40 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden">
              <div className="p-8">
                {!file ? (
                  <div className="text-center">
                    <h2 className="text-2xl font-semibold text-white mb-4">
                      Upload Document
                    </h2>
                    <p className="text-slate-400 mb-8 text-lg">
                      Drag & drop or browse files to begin
                    </p>
                    <FileUpload onFileUpload={handleFileUpload} />
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* File Preview Section */}
                    <div className="bg-slate-700/30 rounded-2xl p-6 border border-slate-600/50 backdrop-blur-lg">
                      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
                        <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-400/30">
                          <FileText className="w-5 h-5 text-blue-400" />
                        </div>
                        Document Preview
                      </h3>
                      <FilePreview
                        preview={preview}
                        file={file}
                        fileType={fileType}
                        onTextExtracted={handleTextExtracted}
                        isProcessing={isProcessing}
                        onProcessingStart={handleProcessingStart}
                        onProcessingEnd={handleProcessingEnd}
                      />
                    </div>

                    {/* OCR Progress */}
                    {isProcessing && (
                      <div className="bg-blue-500/10 rounded-2xl p-6 border border-blue-400/30 backdrop-blur-lg">
                        <OCRProgress progress={progress} fileType={fileType} />
                      </div>
                    )}

                    {/* Extracted Text */}
                    {extractedText && (
                      <div className="bg-slate-700/30 rounded-2xl border border-slate-600/50 backdrop-blur-lg overflow-hidden">
                        <ExtractedText
                          text={extractedText}
                          onReset={resetUpload}
                        />
                      </div>
                    )}

                    {/* Action Buttons */}
                    {!extractedText && !isProcessing && (
                      <div className="flex gap-4 justify-center pt-4">
                        <button
                          onClick={resetUpload}
                          className="px-8 py-4 border border-slate-600 text-slate-300 rounded-2xl hover:bg-slate-700/50 transition-all duration-300 font-medium backdrop-blur-lg"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleProcessingStart}
                          className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-2xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 font-medium shadow-lg hover:shadow-cyan-500/25 hover:scale-105"
                        >
                          <Zap className="w-5 h-5 inline mr-2" />
                          Extract CID Numbers
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Features Card */}
            <div className="bg-slate-800/40 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                How It Works
              </h3>
              <div className="space-y-5">
                {[
                  {
                    step: "01",
                    title: "Upload",
                    desc: "Drag & drop your files",
                    icon: "📁",
                  },
                  {
                    step: "02",
                    title: "Process",
                    desc: "AI scans for CID patterns",
                    icon: "🤖",
                  },
                  {
                    step: "03",
                    title: "Extract",
                    desc: "Get clean CID numbers",
                    icon: "🎯",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl border border-cyan-400/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl">{item.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-cyan-400 text-sm font-mono mb-1">
                        {item.step}
                      </div>
                      <h4 className="font-semibold text-white">{item.title}</h4>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Supported Formats */}
            <div className="bg-slate-800/40 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">
                Supported Formats
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-slate-700/30 rounded-2xl border border-slate-600/50 backdrop-blur-lg hover:border-cyan-400/30 transition-all duration-300">
                  <Image className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <span className="text-sm font-semibold text-white">
                    Images
                  </span>
                  <p className="text-xs text-slate-400 mt-1">PNG, JPG, JPEG</p>
                </div>
                <div className="text-center p-4 bg-slate-700/30 rounded-2xl border border-slate-600/50 backdrop-blur-lg hover:border-blue-400/30 transition-all duration-300">
                  <FileText className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                  <span className="text-sm font-semibold text-white">
                    Documents
                  </span>
                  <p className="text-xs text-slate-400 mt-1">PDF Files</p>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl border border-cyan-400/20 shadow-2xl p-6 backdrop-blur-xl">
              <h3 className="text-lg font-semibold text-white mb-6">
                AI Capabilities
              </h3>
              <div className="space-y-4">
                {[
                  {
                    label: "Processing Speed",
                    value: "Instant",
                    color: "text-cyan-400",
                  },
                  { label: "Accuracy", value: "High", color: "text-green-400" },
                  {
                    label: "Multi-Format",
                    value: "Yes",
                    color: "text-blue-400",
                  },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center"
                  >
                    <span className="text-slate-300 text-sm">{stat.label}</span>
                    <span className={`font-semibold ${stat.color}`}>
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
