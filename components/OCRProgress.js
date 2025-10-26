import { Loader, Scan, Cpu } from "lucide-react";

export default function OCRProgress({ progress, fileType = "file" }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-5">
        <div className="relative">
          <div className="absolute inset-0 bg-cyan-500/20 rounded-2xl blur-md animate-pulse"></div>
          <div className="relative p-4 bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-cyan-400/30">
            <Cpu className="w-8 h-8 text-cyan-400 animate-pulse" />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-4">
            <span className="font-semibold text-white text-xl">
              {fileType === "pdf"
                ? "Processing PDF Document"
                : "Analyzing Image"}
            </span>
            <span className="text-cyan-400 font-bold text-xl">{progress}%</span>
          </div>
          <div className="w-full bg-slate-700/50 rounded-full h-3 backdrop-blur-lg">
            <div
              className="bg-gradient-to-r from-cyan-400 to-blue-500 h-3 rounded-full transition-all duration-700 ease-out shadow-lg shadow-cyan-400/25"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-700/30 rounded-2xl p-5 border border-slate-600/50 backdrop-blur-lg">
        <div className="flex items-center gap-4">
          <Scan className="w-6 h-6 text-cyan-400 animate-pulse" />
          <div>
            <p className="text-cyan-100 font-medium text-lg">
              AI is scanning your document
            </p>
            <p className="text-slate-400 mt-1">
              {fileType === "pdf"
                ? "Extracting text from all pages and detecting CID patterns..."
                : "Analyzing image content for CID number recognition..."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
