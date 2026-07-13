import { FileText, ShieldAlert, HeartPulse, Brain } from "lucide-react";

export function Hero() {
  return (
    <div className="text-center space-y-4 py-8">
      <div className="flex justify-center mb-6">
        <div className="p-3 bg-primary/10 rounded-full">
          <HeartPulse className="w-10 h-10 text-primary" />
        </div>
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-slate-900">
        Medical Report Analyzer
      </h1>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto">
        Upload your lab reports and medical documents. Our fine-tuned Medical Llama 3.2 model breaks down complex medical jargon into simple, understandable language.
      </p>
      
      <div className="flex items-center justify-center gap-6 text-sm text-slate-500 pt-4">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-500" />
          <span>Supports PDF</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-500" />
          <span>Informational Only. Not a Doctor.</span>
        </div>
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-violet-500" />
          <span>Fine-Tuned LLM</span>
        </div>
      </div>
    </div>
  );
}
