
import React from 'react';
import { Upload, X, FileImage, Loader2 } from 'lucide-react';
import { UploadedImage } from '../types';

interface UploaderProps {
  images: UploadedImage[];
  onAddImages: (files: FileList) => void;
  onRemoveImage: (id: string) => void;
  isProcessing: boolean;
  onGenerate: () => void;
}

const Uploader: React.FC<UploaderProps> = ({ images, onAddImages, onRemoveImage, isProcessing, onGenerate }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onAddImages(e.target.files);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 mt-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {images.map((img) => (
          <div key={img.id} className="relative group aspect-[3/4] rounded-xl overflow-hidden glass-card">
            <img src={img.preview} alt="preview" className="w-full h-full object-cover" />
            <button
              onClick={() => onRemoveImage(img.id)}
              disabled={isProcessing}
              className="absolute top-2 right-2 p-1.5 bg-black/50 backdrop-blur-md rounded-full text-white/80 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X size={16} />
            </button>
            {isProcessing && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
            )}
          </div>
        ))}

        {images.length < 8 && !isProcessing && (
          <label className="cursor-pointer aspect-[3/4] flex flex-col items-center justify-center border-2 border-dashed border-zinc-800 rounded-xl bg-zinc-900/50 hover:bg-zinc-800/50 hover:border-zinc-600 transition-all">
            <Upload className="w-8 h-8 text-zinc-600 mb-2" />
            <span className="text-xs text-zinc-500 font-bold uppercase">喂食截图</span>
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileChange} 
            />
          </label>
        )}
      </div>

      <div className="flex justify-center mt-12">
        <button
          onClick={onGenerate}
          disabled={images.length === 0 || isProcessing}
          className={`
            px-10 py-4 rounded-full font-black text-sm transition-all flex items-center gap-3 uppercase tracking-tighter
            ${images.length === 0 || isProcessing 
              ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed border-2 border-transparent' 
              : 'bg-white text-black hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)] border-2 border-white'
            }
          `}
        >
          {isProcessing ? (
            <>
              <Loader2 className="animate-spin w-4 h-4" />
              正在拆穿你的伪装...
            </>
          ) : (
            <>
              确认被审计 (2025)
              <FileImage size={18} />
            </>
          )}
        </button>
      </div>
      
      {isProcessing && (
         <p className="text-center text-zinc-500 mt-6 text-xs animate-pulse font-mono uppercase">
            [ 分析虚荣心... 识别深夜emo... 计算精神贫瘠度... ]
         </p>
      )}
    </div>
  );
};

export default Uploader;
