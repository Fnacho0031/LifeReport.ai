
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="pt-28 pb-12 text-center px-4">
      <div className="inline-block mb-4 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/10 text-red-500 text-[9px] font-black uppercase tracking-[0.2em]">
        2025 Annual Audit Protocol
      </div>
      <h1 className="text-5xl md:text-7xl font-black font-display mb-6 tracking-tighter leading-[0.9]">
        2025 人生<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-600">审计报告.</span>
      </h1>
      <p className="max-w-sm mx-auto text-zinc-500 text-xs md:text-sm leading-relaxed px-6 font-medium">
        差不多得了，别再自欺欺人了。<br />
        把 2025 的数字废料喂给 AI，领取你的专属“人生收据”。
      </p>
    </div>
  );
};

export default Hero;
