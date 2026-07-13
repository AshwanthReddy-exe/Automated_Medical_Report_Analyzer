import { Loader2 } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center py-20 space-y-6">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
        <div className="bg-white p-4 rounded-full shadow-lg relative">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-xl font-semibold text-slate-800">Analyzing your report...</h3>
        <p className="text-slate-500 max-w-sm">
          Running OCR extraction and processing through our fine-tuned Medical Llama 3.2 model to generate a patient-friendly explanation.
        </p>
      </div>
    </div>
  );
}
