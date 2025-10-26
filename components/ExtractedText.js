import { useState, useRef, useEffect } from "react";
import {
  Copy,
  Download,
  CheckCircle,
  Upload,
  Scan,
  Zap,
  Sparkles,
} from "lucide-react";

export default function ExtractedText({ text, onReset }) {
  const [copied, setCopied] = useState(false);
  const [cidNumbers, setCidNumbers] = useState([]);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (text) {
      extractCIDNumbers(text);
    }
  }, [text]);

  const extractCIDNumbers = (inputText) => {
    if (!inputText) {
      setCidNumbers([]);
      return;
    }

    const cidPatterns = [
      /CID-?(\d+)/gi,
      /Customer[ -]?ID[ -]?(\d+)/gi,
      /Cust[ -]?ID[ -]?(\d+)/gi,
      /CID[:\s-]*(\d+)/gi,
      /Customer[:\s-]*(\d+)/gi,
      /(\b\d{4,}\b)/g,
    ];

    const foundCIDs = new Set();

    cidPatterns.forEach((pattern) => {
      let match;
      while ((match = pattern.exec(inputText)) !== null) {
        const cidNumber = match[1] || match[0];
        if (cidNumber && cidNumber.length >= 4) {
          foundCIDs.add(cidNumber.trim());
        }
      }
    });

    const uniqueCIDs = Array.from(foundCIDs);
    setCidNumbers(uniqueCIDs);
  };

  const getDisplayText = () => {
    if (cidNumbers.length === 0) {
      return "No CID numbers detected in the document.";
    }
    return cidNumbers.join("\n");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getDisplayText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const handleDownload = () => {
    const content = getDisplayText();
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cid-numbers.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const selectAllText = () => {
    if (textareaRef.current) {
      textareaRef.current.select();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between p-8 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-b border-emerald-400/30">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500/20 rounded-2xl blur-lg"></div>
            <div className="relative p-3 bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-emerald-400/30">
              <Zap className="w-7 h-7 text-emerald-400" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">
              CID Extraction Complete
            </h3>
            <p className="text-emerald-400 text-lg">
              AI has successfully processed your document
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center gap-3 px-5 py-3 bg-slate-700/60 hover:bg-slate-700/80 text-white rounded-2xl transition-all duration-300 font-semibold backdrop-blur-lg border border-slate-600/50 hover:border-slate-500/50 hover:scale-105"
          >
            {copied ? (
              <CheckCircle className="w-5 h-5 text-green-400" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-2xl transition-all duration-300 font-semibold shadow-lg hover:shadow-cyan-500/25 hover:scale-105"
          >
            <Download className="w-5 h-5" />
            Download
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-8">
        {/* CID Summary */}
        <div className="bg-slate-700/30 rounded-2xl p-6 border border-slate-600/50 backdrop-blur-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/20 rounded-2xl border border-blue-400/30">
                <Scan className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">
                  CID Detection Summary
                </h4>
                <p className="text-slate-300">
                  {cidNumbers.length > 0
                    ? `AI found ${cidNumbers.length} unique CID number(s)`
                    : "No CID patterns detected in the document"}
                </p>
              </div>
            </div>
            {cidNumbers.length > 0 && (
              <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-2xl font-bold text-lg shadow-lg">
                {cidNumbers.length} CID{cidNumbers.length !== 1 ? "s" : ""}
              </div>
            )}
          </div>
        </div>

        {/* CID Numbers Input Field */}
        <div className="space-y-6">
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={getDisplayText()}
              onClick={selectAllText}
              className="w-full h-80 p-8 border-2 border-slate-600/50 rounded-2xl resize-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all duration-300 font-mono text-white leading-relaxed cursor-text bg-slate-800/40 backdrop-blur-lg shadow-inner"
              readOnly
              placeholder="CID numbers will appear here..."
            />
            {cidNumbers.length > 0 && (
              <div className="absolute top-4 right-4 text-xs text-slate-400 bg-slate-800/80 px-3 py-2 rounded-full border border-slate-600/50 backdrop-blur-lg">
                Click to select all
              </div>
            )}
          </div>

          {/* Success Badge */}
          {cidNumbers.length > 0 && (
            <div className="text-center">
              <span className="inline-flex items-center gap-3 bg-emerald-500/20 text-emerald-400 px-6 py-3 rounded-2xl text-sm font-semibold border border-emerald-400/30 backdrop-blur-lg">
                <Sparkles className="w-5 h-5" />
                Successfully extracted {cidNumbers.length} CID number(s)
              </span>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="flex justify-center pt-4">
          <button
            onClick={onReset}
            className="flex items-center gap-4 px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-2xl transition-all duration-300 font-bold text-lg shadow-2xl hover:shadow-purple-500/25 hover:scale-105"
          >
            <Upload className="w-6 h-6" />
            Process Another Document
          </button>
        </div>
      </div>
    </div>
  );
}
