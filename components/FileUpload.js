import { useCallback, useState } from "react";
import { Upload, FileText, Image, CloudUpload, ArrowUp } from "lucide-react";

export default function FileUpload({ onFileUpload }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  }, []);

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFile = (file) => {
    const validImageTypes = ["image/png", "image/jpeg", "image/jpg"];
    const validPdfType = "application/pdf";

    if (validImageTypes.includes(file.type) || file.type === validPdfType) {
      onFileUpload(file);
    } else {
      alert("Please upload a valid image (PNG, JPG, JPEG) or PDF file.");
    }
  };

  return (
    <div className="w-full">
      <div
        className={`relative rounded-3xl p-12 text-center transition-all duration-500 cursor-pointer group border-2 border-dashed backdrop-blur-lg
          ${
            isDragging
              ? "border-cyan-400 bg-cyan-500/10 scale-105 shadow-2xl shadow-cyan-500/25"
              : "border-slate-600 hover:border-cyan-400/60 bg-slate-700/30 hover:bg-slate-700/50"
          }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById("file-input").click()}
      >
        <input
          id="file-input"
          type="file"
          accept=".png,.jpg,.jpeg,.pdf"
          onChange={handleFileInput}
          className="hidden"
        />

        {/* Animated Background */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <div className="relative z-10">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500 opacity-75"></div>
              <div className="relative p-6 bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 group-hover:scale-110 transition-transform duration-500">
                <CloudUpload className="w-12 h-12 text-cyan-400" />
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mb-4 group-hover:scale-105 transition-transform duration-300">
            Drop your files here
          </h3>

          <p className="text-slate-400 mb-6 text-lg group-hover:text-slate-300 transition-colors duration-300">
            or <span className="text-cyan-400 font-semibold">browse</span> to
            choose
          </p>

          <div className="flex justify-center gap-6 mb-6">
            <div className="flex items-center gap-3 bg-slate-800/60 px-5 py-3 rounded-2xl border border-slate-600/50 backdrop-blur-lg group-hover:border-cyan-400/30 transition-all duration-300">
              <Image className="w-5 h-5 text-cyan-400" />
              <span className="text-slate-300 font-medium">Images</span>
            </div>
            <div className="flex items-center gap-3 bg-slate-800/60 px-5 py-3 rounded-2xl border border-slate-600/50 backdrop-blur-lg group-hover:border-blue-400/30 transition-all duration-300">
              <FileText className="w-5 h-5 text-blue-400" />
              <span className="text-slate-300 font-medium">PDF</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-slate-500 text-sm">
            <ArrowUp className="w-4 h-4" />
            <span>Drag & drop supported</span>
          </div>
        </div>
      </div>
    </div>
  );
}
