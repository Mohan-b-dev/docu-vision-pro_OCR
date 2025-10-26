import { useEffect, useState } from "react";
import { createWorker } from "tesseract.js";
import { FileText, Image, ChevronLeft, ChevronRight } from "lucide-react";

export default function FilePreview({
  preview,
  file,
  fileType,
  onTextExtracted,
  isProcessing,
  onProcessingStart,
  onProcessingEnd,
}) {
  const [pdfPages, setPdfPages] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [pdfError, setPdfError] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (fileType === "pdf" && preview) {
      loadAllPdfPages();
    }
  }, [fileType, preview]);

  const loadPDFJS = async () => {
    if (typeof window === "undefined") return null;

    try {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;
      return pdfjsLib;
    } catch (error) {
      console.error("Failed to load PDF.js:", error);
      return null;
    }
  };

  const loadAllPdfPages = async () => {
    try {
      const pdfjsLib = await loadPDFJS();
      if (!pdfjsLib) {
        throw new Error("PDF.js failed to load");
      }

      const pdf = await pdfjsLib.getDocument(preview).promise;
      setTotalPages(pdf.numPages);

      // Load all pages as images
      const pages = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise;

        const imageData = canvas.toDataURL("image/png");
        pages.push({
          pageNumber: i,
          imageData: imageData,
          text: "", // Will be populated during OCR
        });
      }

      setPdfPages(pages);
      console.log(`Loaded ${pages.length} PDF pages`);
    } catch (error) {
      console.error("PDF loading error:", error);
      setPdfError("Failed to load PDF pages.");
    }
  };

  const extractTextFromAllPages = async () => {
    onProcessingStart?.();
    setProgress(0);

    try {
      let allText = "";

      for (let i = 0; i < pdfPages.length; i++) {
        const page = pdfPages[i];
        setProgress(Math.round(((i + 1) / pdfPages.length) * 100));

        console.log(`Processing page ${i + 1} of ${pdfPages.length}`);

        const worker = await createWorker("eng");
        const result = await worker.recognize(page.imageData);
        const pageText = result.data.text.trim();

        await worker.terminate();

        // Add page header and text
        allText += `--- Page ${i + 1} ---\n\n${pageText}\n\n`;

        // Update the page with extracted text
        const updatedPages = [...pdfPages];
        updatedPages[i].text = pageText;
        setPdfPages(updatedPages);

        console.log(`Page ${i + 1} completed: ${pageText.length} characters`);
      }

      setProgress(100);
      onTextExtracted?.(allText.trim());
    } catch (error) {
      console.error("Multi-page OCR Error:", error);
      onTextExtracted?.("Error extracting text from PDF pages.");
    } finally {
      onProcessingEnd?.();
    }
  };

  const extractTextFromImage = async (imageSrc) => {
    onProcessingStart?.();
    setProgress(0);

    try {
      setProgress(30);
      const worker = await createWorker("eng");

      setProgress(70);
      const result = await worker.recognize(imageSrc);
      const text = result.data.text;

      setProgress(100);
      await worker.terminate();
      onTextExtracted?.(text.trim());
    } catch (error) {
      console.error("OCR Error:", error);
      onTextExtracted?.("Error extracting text.");
    } finally {
      onProcessingEnd?.();
    }
  };

  const handleImageExtraction = async () => {
    await extractTextFromImage(preview);
  };

  // Start processing when isProcessing becomes true
  useEffect(() => {
    if (isProcessing) {
      if (fileType === "image") {
        handleImageExtraction();
      } else if (fileType === "pdf") {
        if (pdfPages.length > 0) {
          extractTextFromAllPages();
        } else {
          onTextExtracted?.("PDF pages are still loading. Please try again.");
          onProcessingEnd?.();
        }
      }
    }
  }, [isProcessing]);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const getCurrentPageImage = () => {
    return pdfPages.find((page) => page.pageNumber === currentPage)?.imageData;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-blue-100 rounded-lg">
          {fileType === "image" ? (
            <Image className="w-5 h-5 text-blue-600" />
          ) : (
            <FileText className="w-5 h-5 text-blue-600" />
          )}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{file.name}</h3>
          <p className="text-sm text-gray-500">
            {fileType.toUpperCase()} • {(file.size / 1024 / 1024).toFixed(2)} MB
            {fileType === "pdf" && totalPages > 0 && ` • ${totalPages} pages`}
          </p>
        </div>
      </div>

      <div className="border rounded-xl p-4 bg-gray-50">
        {fileType === "image" ? (
          <div className="text-center">
            <img
              src={preview}
              alt="Uploaded preview"
              className="max-h-96 mx-auto rounded-lg shadow-sm"
            />
            <p className="text-sm text-gray-600 mt-2">Image Preview</p>
          </div>
        ) : (
          <div className="text-center">
            {/* PDF Page Navigation */}
            {totalPages > 0 && (
              <div className="flex items-center justify-center gap-4 mb-4">
                <button
                  onClick={prevPage}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg bg-white border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <span className="font-medium text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg bg-white border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* PDF Page Preview */}
            {getCurrentPageImage() ? (
              <div>
                <img
                  src={getCurrentPageImage()}
                  alt={`PDF Page ${currentPage}`}
                  className="max-h-96 mx-auto rounded-lg shadow-sm border"
                />
                <p className="text-sm text-gray-600 mt-2">
                  Preview of page {currentPage}
                  {pdfPages[currentPage - 1]?.text &&
                    ` • Text extracted: ${
                      pdfPages[currentPage - 1].text.length
                    } characters`}
                </p>
              </div>
            ) : (
              <div className="py-12">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  {pdfPages.length > 0
                    ? "Loading page preview..."
                    : "Loading PDF pages..."}
                </p>
                {pdfError && (
                  <p className="text-red-500 text-sm mt-2">{pdfError}</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {isProcessing && fileType === "pdf" && (
        <div className="text-center text-sm text-blue-600">
          Processing PDF: {progress}% complete
          {pdfPages.length > 0 &&
            ` (Page ${Math.ceil((progress / 100) * pdfPages.length)} of ${
              pdfPages.length
            })`}
        </div>
      )}
    </div>
  );
}
