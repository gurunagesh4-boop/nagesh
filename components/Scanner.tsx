import React, { useState } from 'react';
import { analyzeManifest } from '../services/geminiService';
import { AnalysisResult, ThreatLevel } from '../types';
import { SAMPLE_MANIFEST_BENIGN, SAMPLE_MANIFEST_MALICIOUS } from '../constants';
import { AlertTriangle, CheckCircle, FileCode, Loader2, Play, UploadCloud } from 'lucide-react';

interface ScannerProps {
  onScanComplete: (result: AnalysisResult) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onScanComplete }) => {
  const [manifestContent, setManifestContent] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!manifestContent.trim()) {
      setError("Please enter or paste a valid Android Manifest XML.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await analyzeManifest(manifestContent);
      onScanComplete(result);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadSample = (type: 'safe' | 'malicious') => {
    if (type === 'safe') {
      setManifestContent(SAMPLE_MANIFEST_BENIGN.trim());
    } else {
      setManifestContent(SAMPLE_MANIFEST_MALICIOUS.trim());
    }
    setError(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* Input Area */}
      <div className="lg:col-span-2 flex flex-col space-y-4">
        <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6 flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileCode className="text-cyber-accent" />
              Manifest Source Code
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={() => loadSample('safe')}
                className="text-xs bg-cyber-700 hover:bg-cyber-600 text-gray-300 px-3 py-1 rounded-md transition-colors"
              >
                Load Safe Sample
              </button>
              <button 
                 onClick={() => loadSample('malicious')}
                 className="text-xs bg-cyber-700 hover:bg-cyber-600 text-cyber-danger px-3 py-1 rounded-md transition-colors"
              >
                Load Malicious Sample
              </button>
            </div>
          </div>
          
          <textarea
            value={manifestContent}
            onChange={(e) => setManifestContent(e.target.value)}
            placeholder="Paste AndroidManifest.xml content here..."
            className="flex-1 w-full bg-cyber-900 border border-cyber-700 rounded-lg p-4 font-mono text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-cyber-accent resize-none min-h-[400px]"
            spellCheck={false}
          />
          
          {error && (
            <div className="mt-4 p-3 bg-red-900/30 border border-red-800 text-red-200 rounded-lg text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              {error}
            </div>
          )}

          <div className="mt-4 flex justify-end">
             <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all
                ${isAnalyzing 
                  ? 'bg-cyber-700 cursor-not-allowed opacity-70' 
                  : 'bg-cyber-accent hover:bg-sky-500 shadow-lg shadow-sky-900/50'}
              `}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing Intelligence...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  Start Analysis
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Instructions / Sidebar */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">How it works</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3">
              <div className="bg-cyber-700 p-2 rounded-lg">
                <UploadCloud className="w-5 h-5 text-cyber-accent" />
              </div>
              <span>
                <strong className="block text-gray-200">1. Input Data</strong>
                Paste the <code>AndroidManifest.xml</code> or a JSON list of permissions from the target application.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-cyber-700 p-2 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-cyber-warning" />
              </div>
              <span>
                <strong className="block text-gray-200">2. Pattern Recognition</strong>
                Our AI model scans for dangerous permission combinations (e.g., READ_SMS + INTERNET).
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-cyber-700 p-2 rounded-lg">
                <CheckCircle className="w-5 h-5 text-cyber-success" />
              </div>
              <span>
                <strong className="block text-gray-200">3. Verdict</strong>
                Receive a comprehensive risk score and classification (Safe, Suspicious, or Malicious).
              </span>
            </li>
          </ul>
        </div>
        
        <div className="bg-gradient-to-br from-cyber-800 to-cyber-900 border border-cyber-700 rounded-xl p-6">
          <h4 className="text-white font-semibold mb-2">Supported Formats</h4>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-cyber-700 rounded text-xs text-gray-300">XML</span>
            <span className="px-2 py-1 bg-cyber-700 rounded text-xs text-gray-300">JSON</span>
            <span className="px-2 py-1 bg-cyber-700 rounded text-xs text-gray-300">Plain Text</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scanner;
