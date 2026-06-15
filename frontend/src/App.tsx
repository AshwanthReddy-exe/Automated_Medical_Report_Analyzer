import { useState } from 'react';
import { Hero } from './components/layout/Hero';
import { FileUpload } from './components/upload/FileUpload';
import { LoadingScreen } from './components/upload/LoadingScreen';
import { ResultsDashboard } from './components/dashboard/ResultsDashboard';
import { AnalysisResponse } from './types/api';
import { Button } from './components/ui/button';
import { RefreshCw, AlertCircle } from 'lucide-react';

function App() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleFileUpload = async (file: File) => {
    setStatus('loading');
    setData(null);
    setErrorMsg('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      // Using Vite proxy /analyze -> localhost:8000/analyze
      const response = await fetch('/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        if (response.status === 503) {
          throw new Error('The AI model is currently overloaded. Please try again in a moment.');
        }
        throw new Error(`Failed to analyze report (HTTP ${response.status})`);
      }

      const result: AnalysisResponse = await response.json();
      setData(result);
      setStatus('success');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'An unexpected error occurred while analyzing the report.');
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setData(null);
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center">M</span>
            Report Analyzer
          </div>
          {status === 'success' && (
            <Button onClick={handleReset} variant="outline" size="sm" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Analyze Another
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {status === 'idle' && (
          <div className="animate-in fade-in duration-500">
            <Hero />
            <FileUpload onFileUpload={handleFileUpload} />
          </div>
        )}

        {status === 'loading' && (
          <div className="animate-in fade-in duration-500">
            <LoadingScreen />
          </div>
        )}

        {status === 'error' && (
          <div className="max-w-xl mx-auto mt-12 animate-in fade-in duration-500">
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 text-center space-y-4">
              <div className="flex justify-center">
                <AlertCircle className="w-12 h-12 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-destructive">Analysis Failed</h3>
              <p className="text-slate-600">{errorMsg}</p>
              <Button onClick={handleReset} variant="default" className="mt-4">
                Try Again
              </Button>
            </div>
          </div>
        )}

        {status === 'success' && data && (
          <ResultsDashboard data={data} />
        )}
      </main>
    </div>
  );
}

export default App;
