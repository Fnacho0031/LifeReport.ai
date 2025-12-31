
import React from 'react';
import { LifeReport } from '../types';
import { Download, Share2, Scissors, Zap, Ticket, FileText, Ban, Fingerprint, Activity } from 'lucide-react';

interface ReportCardProps {
  report: LifeReport;
}

const ReportCard: React.FC<ReportCardProps> = ({ report }) => {
  const isTicket = report.styleTheme === 'TICKET';
  const isManifestO = report.styleTheme === 'MANIFESTO';

  const getThemeStyles = () => {
    switch (report.styleTheme) {
      case 'TICKET':
        return {
          wrapper: "bg-slate-900",
          paper: "bg-[#f4f7ff] text-indigo-900 border-x-4 border-indigo-200",
          accent: "text-indigo-600",
          stampColor: "text-indigo-600",
          divider: "border-indigo-100",
          card: "bg-white border-indigo-100",
          title: "精神资产票根 / SPIRITUAL TICKET"
        };
      case 'MANIFESTO':
        return {
          wrapper: "bg-zinc-950",
          paper: "bg-zinc-900 text-zinc-100 border border-zinc-800",
          accent: "text-emerald-500",
          stampColor: "text-emerald-500",
          divider: "border-zinc-800",
          card: "bg-zinc-800/40 border-zinc-700/50",
          title: "2025 赛博生存宣言 / MANIFESTO"
        };
      default: // RECEIPT
        return {
          wrapper: "bg-neutral-200",
          paper: "receipt-paper",
          accent: "text-zinc-500",
          stampColor: "text-blue-600", // Soft blue stamp instead of red
          divider: "border-zinc-200",
          card: "bg-zinc-50 border-zinc-100",
          title: "年度人生审计收据 / LIFE RECEIPT"
        };
    }
  };

  const styles = getThemeStyles();

  return (
    <div className="max-w-md mx-auto px-4 py-12 relative font-mono-receipt">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none select-none z-0">
        <Activity size={400} />
      </div>

      <div 
        id="report-receipt" 
        className={`${styles.paper} p-8 flex flex-col gap-8 shadow-2xl relative z-10 overflow-hidden rounded-sm`}
      >
        {/* Subtle Paper Texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>

        {/* Header */}
        <div className={`text-center border-b-2 border-dashed ${styles.divider} pb-6 flex flex-col gap-1 relative z-10`}>
          <div className="flex justify-center mb-3">
             {isTicket ? <Ticket size={40} className={styles.accent} /> : isManifestO ? <FileText size={40} className={styles.accent} /> : <div className="text-3xl font-black tracking-tighter">AUDIT.25</div>}
          </div>
          <h2 className="text-sm font-black tracking-tight uppercase opacity-80">{styles.title}</h2>
          <div className="flex justify-between mt-6 text-[9px] font-bold opacity-40">
            <span>#{report.receiptId}</span>
            <span>DATE: {report.generatedAt}</span>
          </div>
        </div>

        {/* The Stamp (Label) */}
        <div className="flex justify-center py-6 relative z-10">
          <div className={`stamp ${styles.stampColor} text-2xl font-black tracking-tight font-display bg-white/10`}>
            {report.personaLabel}
          </div>
        </div>

        {/* The Roast (The Critique) */}
        <div className={`${styles.card} p-6 rounded-lg relative z-10 border-l-4 ${styles.accent.replace('text-', 'border-')}`}>
          <div className="flex items-center gap-2 mb-3">
             <div className={`w-2 h-2 rounded-full animate-pulse ${styles.accent.replace('text-', 'bg-')}`}></div>
             <span className="text-[9px] font-black uppercase tracking-widest opacity-60">Robert's System Note:</span>
          </div>
          <p className="leading-relaxed text-sm font-medium font-handwriting">
            「{report.aiRoast}」
          </p>
        </div>

        {/* Data Ingredients */}
        <div className="flex flex-col gap-3 relative z-10">
          <p className="font-black text-[10px] uppercase tracking-widest opacity-40">成分分析 / COMPOSITION</p>
          <div className="flex flex-col gap-2">
            {report.annualIngredients.map((ing, idx) => (
              <div key={idx} className="flex justify-between items-end text-xs">
                <span>{ing.name}</span>
                <div className={`flex-1 border-b border-dotted ${styles.divider} mx-2 mb-1`}></div>
                <span className="font-black">{ing.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Itemized Detail */}
        <div className="flex flex-col gap-5 relative z-10">
          <p className="font-black text-[10px] uppercase tracking-widest opacity-40">审计取证 / ITEMIZATION</p>
          {report.aggregatedMetrics.map((app, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <div className="flex justify-between items-center font-black text-xs uppercase">
                <span>[{app.appName}]</span>
                <span className={styles.accent}>{app.primaryValue}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {app.metrics.map((m, midx) => (
                  <div key={midx} className="flex flex-col p-2 bg-black/5 rounded text-[10px]">
                    <span className="opacity-40 font-bold">{m.label}</span>
                    <span className="font-black">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* The Exchange (Absurd Economics) */}
        <div className={`pt-8 border-t-2 border-dashed ${styles.divider} flex flex-col gap-4 relative z-10`}>
          <div className={`flex items-center gap-2 font-black text-[10px] uppercase tracking-widest ${styles.accent}`}>
            <Zap size={14} fill="currentColor" />
            荒诞换算 / ABSURD EXCHANGE
          </div>
          {report.exchanges.map((ex, idx) => (
            <div key={idx} className={`${styles.card} p-4 rounded-lg shadow-sm`}>
              <div className="text-[9px] opacity-40 mb-1 font-bold">{ex.original}</div>
              <div className="text-sm font-black leading-tight mb-2">≈ {ex.equivalent}</div>
              <div className="text-[8px] opacity-30 italic leading-tight">逻辑: {ex.logic}</div>
            </div>
          ))}
        </div>

        {/* Total Summary */}
        <div className="mt-8 pt-4 border-t-4 border-current relative z-10">
          <div className="flex justify-between text-lg font-black mb-1">
            <span>TOTAL RESULT</span>
            <span className="truncate ml-4">{report.userPersona}</span>
          </div>
          <div className="flex justify-between text-[9px] font-bold opacity-30 uppercase">
            <span>Audit Level</span>
            <span>2025 Standard Compliance: LOW</span>
          </div>
        </div>

        {/* Footer Text */}
        <div className="mt-8 py-4 opacity-30 text-[9px] text-center font-bold relative z-10">
           <p className="tracking-widest mb-1">THIS AUDIT IS FOR ENTERTAINMENT ONLY.</p>
           <p>人生是旷野，但你的旷野里全是消费账单。😅</p>
        </div>

        {/* Paper End Decoration */}
        {!isTicket && <div className="receipt-jagged"></div>}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 mt-12 no-print relative z-20">
         <button className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white text-black font-black text-sm hover:bg-zinc-100 transition-all shadow-xl active:scale-95 border border-zinc-200">
            <Download size={18} />
            封存这份尴尬 (SAVE)
         </button>
         <button className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-zinc-900 text-white font-black text-sm hover:bg-zinc-800 transition-all shadow-xl active:scale-95">
            <Share2 size={18} />
            展示你的虚无 (SHARE)
         </button>
      </div>

      <div className="mt-12 text-center text-zinc-600 flex items-center justify-center gap-2 text-[9px] opacity-20 uppercase tracking-[0.6em] font-black">
        <Scissors size={10} />
        CUT HERE TO RESET YOUR LIFE
      </div>
    </div>
  );
};

export default ReportCard;
