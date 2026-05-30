import { useState, useEffect, useRef, useCallback } from 'react';
import { Upload, CheckCircle2, AlertTriangle, RefreshCw, FileText, Image as ImageIcon } from 'lucide-react';

type ScanState = 'IDLE' | 'UPLOADING' | 'SCANNING' | 'RESULT';
type ScanResult = 'AUTHENTIC' | 'AI_GENERATED';

export default function Verifier() {
  const [currentState, setCurrentState] = useState<ScanState>('IDLE');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    setSelectedFile(file);
    
    // Create preview URL if it's an image
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
    
    setCurrentState('UPLOADING');
    setUploadProgress(0);
  }, []);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const onFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  }, [handleFile]);

  const triggerFileInput = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const resetScanner = useCallback(() => {
    setCurrentState('IDLE');
    setUploadProgress(0);
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setScanResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [previewUrl]);

  // Uploading state timer
  useEffect(() => {
    if (currentState === 'UPLOADING') {
      const duration = 1500; // 1.5 seconds
      const intervalTime = 50;
      const step = 100 / (duration / intervalTime);
      
      const timer = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setCurrentState('SCANNING');
            return 100;
          }
          return prev + step;
        });
      }, intervalTime);
      
      return () => clearInterval(timer);
    }
  }, [currentState]);

  // Scanning state timer
  useEffect(() => {
    if (currentState === 'SCANNING') {
      const timer = setTimeout(() => {
        // Randomly select result
        const isAuthentic = Math.random() > 0.5;
        setScanResult(isAuthentic ? 'AUTHENTIC' : 'AI_GENERATED');
        setCurrentState('RESULT');
      }, 3000); // 3 seconds of scanning
      
      return () => clearTimeout(timer);
    }
  }, [currentState]);

  // Cleanup object URLs
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#161616] rounded-aura-md border border-[#161616] shadow-aura-border p-8 md:p-12">
      {/* Hidden file input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={onFileInputChange} 
        className="hidden" 
        accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
      />

      <div className="flex flex-col items-center justify-center min-h-[400px]">
        {currentState === 'IDLE' && (
          <div 
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`w-full h-[400px] flex flex-col items-center justify-center border-2 border-dashed rounded-aura-sm transition-all duration-300 ${isDragActive ? 'border-aura-authentic bg-aura-authentic/5 scale-[1.02]' : 'border-neutral-700 bg-neutral-950/50 hover:border-neutral-500 hover:bg-neutral-900/50'}`}
          >
            <div className="w-20 h-20 bg-neutral-900 rounded-full flex items-center justify-center mb-6 shadow-lg">
              <Upload className={`w-10 h-10 ${isDragActive ? 'text-aura-authentic' : 'text-neutral-400'}`} />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3">Drag & Drop Media to Verify</h3>
            <p className="text-neutral-400 mb-8 max-w-md text-center text-sm">
              Upload images, audio, video, or documents to instantly detect AI synthesis, deepfakes, or digital tampering.
            </p>
            <button 
              onClick={triggerFileInput}
              className="bg-white text-black font-extrabold px-8 py-4 rounded-aura-xs hover:bg-neutral-200 active:scale-95 transition-all duration-200 shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-aura-authentic/50"
            >
              Select File from Device
            </button>
          </div>
        )}

        {currentState === 'UPLOADING' && (
          <div className="w-full max-w-lg flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-neutral-900 rounded-aura-xs flex items-center justify-center mb-6 border border-neutral-800">
              {selectedFile?.type.startsWith('image/') ? (
                <ImageIcon className="w-8 h-8 text-neutral-400" />
              ) : (
                <FileText className="w-8 h-8 text-neutral-400" />
              )}
            </div>
            <h3 className="text-xl font-bold text-white mb-2 truncate w-full text-center">
              Uploading {selectedFile?.name || 'File'}...
            </h3>
            <p className="text-neutral-500 mb-8 text-sm font-medium">
              Encrypting and transferring to local secure enclave
            </p>
            
            <div className="w-full bg-neutral-900 h-3 rounded-full overflow-hidden border border-neutral-800">
              <div 
                className="h-full bg-white transition-all duration-75 ease-linear rounded-full"
                style={{ width: `${Math.round(uploadProgress)}%` }}
              />
            </div>
            <div className="w-full flex justify-end mt-2">
              <span className="text-sm font-bold text-neutral-400 tabular-nums">{Math.round(uploadProgress)}%</span>
            </div>
          </div>
        )}

        {currentState === 'SCANNING' && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-500">
            <h3 className="text-2xl font-extrabold text-white mb-2">Analysis in Progress</h3>
            <p className="text-neutral-400 mb-8 font-mono text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-aura-authentic animate-pulse"></span>
              Analyzing pixel noise, EXIF data, and structural patterns...
            </p>
            
            <div className="relative w-full max-w-md rounded-aura-xs overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-950 aspect-video flex items-center justify-center">
              {previewUrl ? (
                <img src={previewUrl} alt="Preview" className="w-full h-full object-contain opacity-50" />
              ) : (
                <FileText className="w-24 h-24 text-neutral-700 opacity-50" />
              )}
              
              {/* Laser Grid Animation */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-30" />
                <div 
                  className="absolute left-0 w-full h-0.5 bg-aura-authentic shadow-[0_0_15px_3px_rgba(16,185,129,0.5)]"
                  style={{
                    animation: 'scan 2s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate'
                  }}
                />
                <style>{`
                  @keyframes scan {
                    0% { top: 0%; }
                    100% { top: 100%; }
                  }
                `}</style>
              </div>
            </div>
          </div>
        )}

        {currentState === 'RESULT' && scanResult && (
          <div className="w-full max-w-2xl flex flex-col items-center animate-in slide-in-from-bottom-4 fade-in duration-500">
            {scanResult === 'AUTHENTIC' ? (
              <div className="w-full bg-emerald-950/20 border border-aura-authentic/30 rounded-aura-sm p-8 md:p-10 flex flex-col items-center text-center shadow-[0_0_40px_rgba(16,185,129,0.05)]">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                  <CheckCircle2 className="w-10 h-10 text-aura-authentic" />
                </div>
                <h3 className="text-3xl font-extrabold text-white mb-4">Safe & Authentic</h3>
                <p className="text-lg text-emerald-200/80 leading-relaxed mb-6">
                  This media contains verified photographic markers and no algorithmic signatures. It was captured by a standard physical sensor.
                </p>
                <div className="bg-black/40 rounded-aura-xs py-3 px-6 w-full flex justify-between items-center border border-emerald-900/50">
                  <span className="text-neutral-400 text-sm font-medium">Confidence Score</span>
                  <span className="text-aura-authentic font-bold font-mono text-lg">99.8%</span>
                </div>
              </div>
            ) : (
              <div className="w-full bg-amber-950/20 border border-aura-suspicious/30 rounded-aura-sm p-8 md:p-10 flex flex-col items-center text-center shadow-[0_0_40px_rgba(245,158,11,0.05)]">
                <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                  <AlertTriangle className="w-10 h-10 text-aura-suspicious" />
                </div>
                <h3 className="text-3xl font-extrabold text-white mb-4">Warning: AI Generated</h3>
                <p className="text-lg text-amber-200/80 leading-relaxed mb-6">
                  Warning: Structural anomalies detected. High probability of AI synthesis. Inconsistent noise patterns map to known generative adversarial networks.
                </p>
                <div className="bg-black/40 rounded-aura-xs py-3 px-6 w-full flex justify-between items-center border border-amber-900/50">
                  <span className="text-neutral-400 text-sm font-medium">Synthesis Probability</span>
                  <span className="text-aura-suspicious font-bold font-mono text-lg">94.2%</span>
                </div>
              </div>
            )}
            
            <button 
              onClick={resetScanner}
              className="mt-10 flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-bold px-8 py-4 rounded-aura-xs transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neutral-700"
            >
              <RefreshCw className="w-5 h-5" />
              Scan Another File
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
