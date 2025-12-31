
import React, { useState } from 'react';
import { UploadedImage, LifeReport } from './types';
import Hero from './components/Hero';
import Uploader from './components/Uploader';
import ReportCard from './components/ReportCard';
import { generateLifeReport } from './services/geminiService';
import { AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [report, setReport] = useState<LifeReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAddImages = (files: FileList) => {
    const newImages = Array.from(files).map((file) => ({
      id: Math.random().toString(36).substring(7),
      file,
      preview: URL.createObjectURL(file),
      status: 'pending' as const,
    }));
    setImages((prev) => [...prev, ...newImages]);
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => {
      const filtered = prev.filter((img) => img.id !== id);
      const removed = prev.find((img) => img.id === id);
      if (removed) URL.revokeObjectURL(removed.preview);
      return filtered;
    });
  };

  const handleGenerate = async () => {
    setIsProcessing(true);
    setError(null);
    try {
      const fileList = images.map((img) => img.file);
      const result = await generateLifeReport(fileList);
      setReport(result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || '2025 审计失败。AI 表示不想直面你的消费数据。');
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setReport(null);
    setImages([]);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden selection:bg-red-500 selection:text-white bg-[#0a0a0a] text-zinc-100">
      {/* Background Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-black/60 backdrop-blur-xl border-b border-white/5">
        <div className="font-display font-black text-xl tracking-tighter flex items-center gap-2 cursor-pointer group" onClick={reset}>
           <div className="w-8 h-8 rounded-sm bg-zinc-100 flex items-center justify-center group-hover:bg-red-500 transition-colors">
             <div className="w-4 h-1 bg-black"></div>
           </div>
           人生审计<span className="text-zinc-600">.2025</span>
        </div>
        <div className="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-widest text-zinc-500">
           <a href="#" className="hover:text-white transition-colors">PROTOCOL</a>
           <a href="#" className="hover:text-white transition-colors">ARCHIVE</a>
        </div>
        <div className="text-[9px] font-mono text-zinc-600 bg-zinc-900 px-3 py-1.5 rounded-full border border-white/5">
           NODE: ROBERT-v4_STABLE
        </div>
      </nav>

      <main className="relative z-10">
        {!report ? (
          <>
            <Hero />
            <Uploader 
              images={images} 
              onAddImages={handleAddImages} 
              onRemoveImage={handleRemoveImage}
              isProcessing={isProcessing}
              onGenerate={handleGenerate}
            />
            {error && (
              <div className="max-w-md mx-auto mt-8 p-4 rounded-lg bg-red-950/30 border border-red-500/20 text-red-500 text-[10px] font-bold flex items-center gap-3 uppercase">
                <AlertCircle size={14} />
                {error}
              </div>
            )}
            
            <div className="max-w-md mx-auto mt-24 p-8 border-t border-zinc-900/50">
               <h4 className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-6">User Guide / 使用协议</h4>
               <ul className="text-[10px] text-zinc-500 flex flex-col gap-4 font-medium uppercase tracking-tight">
                 <li className="flex gap-4">
                    <span className="text-zinc-700">01.</span>
                    <span>提取各平台 2025 年度总结（网易云/淘宝/饿了么）。</span>
                 </li>
                 <li className="flex gap-4">
                    <span className="text-zinc-700">02.</span>
                    <span>批量上传，AI 将根据你的数据特征动态生成收据、票根或宣言。</span>
                 </li>
                 <li className="flex gap-4">
                    <span className="text-zinc-700">03.</span>
                    <span>面对真实的 Robert 风格锐评，虽然扎心但很公平。</span>
                 </li>
               </ul>
            </div>
          </>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pt-20">
            <div className="max-w-md mx-auto px-4">
              <button 
                onClick={reset}
                className="flex items-center gap-2 text-zinc-600 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest mb-6"
              >
                <RefreshCw size={12} />
                RESET TIMELINE / 重新审计
              </button>
            </div>
            <ReportCard report={report} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
