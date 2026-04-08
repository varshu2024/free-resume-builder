import React from 'react';
import { ShieldCheck, FileText, Zap, BarChart3, Target, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';

const ATSGuide: React.FC = () => {
  const factors = [
    { label: "Keyword Match", weight: "60-70%", icon: Target, color: "text-violet-400", desc: "Skills (Python, React), Tools (Docker, AWS), and Roles." },
    { label: "Structure & Format", weight: "10-15%", icon: FileText, color: "text-blue-400", desc: "Simple layouts with standard headings (Experience, Education)." },
    { label: "Experience Relevance", weight: "10-15%", icon: Zap, color: "text-amber-400", desc: "Projects and internships matching the target tech stack." },
    { label: "Measurable Impact", weight: "5-10%", icon: BarChart3, color: "text-emerald-400", desc: "Quantified achievements (e.g., 'Improved by 30%')." }
  ];

  const scores = [
    { range: "90-100%", status: "Highly Likely", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { range: "75-89%", status: "Good Standing", icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-500/10" },
    { range: "50-74%", status: "Risky", icon: XCircle, color: "text-orange-500", bg: "bg-orange-500/10" },
    { range: "<50%", status: "Auto-Rejected", icon: XCircle, color: "text-rose-500", bg: "bg-rose-500/10" }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      
      {/* SCORING FACTORS */}
      <section className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">How ATS Scoring Works</h3>
        <div className="grid gap-3">
          {factors.map((f, i) => (
            <div key={i} className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-xl flex items-start gap-4 hover:border-violet-500/30 transition-colors">
              <div className={`p-2 rounded-lg bg-slate-900 ${f.color}`}>
                <f.icon size={18} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                   <h4 className="text-xs font-bold text-white">{f.label}</h4>
                   <span className="text-[10px] font-black text-slate-400">{f.weight}</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed italic">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SCORE RANGE */}
      <section className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Shortlisting Range</h3>
        <div className="grid grid-cols-2 gap-3">
          {scores.map((s, i) => (
            <div key={i} className={`p-3 rounded-xl border border-white/5 ${s.bg} flex flex-col items-center text-center gap-2`}>
              <s.icon size={16} className={s.color} />
              <div className="text-[11px] font-black text-white">{s.range}</div>
              <div className={`text-[8px] font-bold uppercase tracking-widest ${s.color}`}>{s.status}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRO TIPS */}
      <section className="bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 border border-violet-500/20 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-violet-400" size={18} />
          <h3 className="text-xs font-black uppercase tracking-wider text-white">ATS Pro Tips</h3>
        </div>
        <ul className="space-y-3">
          {[
            "Mirror the JD: Use exact keywords like 'Python' and 'REST API'.",
            "Strong Skills Section: Group by Languages, Frameworks, and Tools.",
            "Fresher Tip: Heavily emphasize projects with measurable impact.",
            "Use Action Words: Designed, Implemented, Optimized, Built.",
            "Correct File Type: Always export as PDF for maximum parsing accuracy."
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-[10px] leading-relaxed text-slate-300">
               <div className="mt-1 w-1 h-1 rounded-full bg-violet-400 shrink-0"></div>
               {tip}
            </li>
          ))}
        </ul>
        <div className="pt-2">
           <p className="text-[9px] font-bold text-violet-400 uppercase tracking-tighter opacity-80 italic">Tip: Create a unique resume for every job description!</p>
        </div>
      </section>

    </div>
  );
};

export default ATSGuide;
