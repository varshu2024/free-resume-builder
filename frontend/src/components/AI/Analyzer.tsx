import React, { useState } from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Upload, CheckCircle2, AlertTriangle, XCircle, Sparkles, Loader2, ChevronRight, Zap, Target } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

interface AnalysisSection {
    name: string;
    score: number;
    status: 'good' | 'warning' | 'critical';
    improvements: string[];
}

interface AnalysisResult {
    score: number;
    keyword_match: number;
    overall_feedback: string;
    sections: AnalysisSection[];
    tips: string[];
    extracted_data?: any;
}

const BarChart = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const ScoreRing = ({ score, size = 120 }: { score: number, size?: number }) => {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  
  return (
    <div className="relative flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size/2} cy={size/2} r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
        <circle cx={size/2} cy={size/2} r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className={`transition-all duration-1000 ${score > 80 ? 'text-emerald-500' : score > 50 ? 'text-amber-500' : 'text-rose-500'}`} />
      </svg>
      <div className="absolute flex flex-col items-center">
         <span className="text-4xl font-black italic tracking-tighter text-white">{score}</span>
         <span className="text-[8px] font-black uppercase text-slate-500 tracking-tighter">ATS SCORE</span>
      </div>
    </div>
  );
};

const Analyzer: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { setAll } = useResumeStore();

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setErrorMsg('');
    
    const formData = new FormData();
    formData.append('file', file);
    if (jd) formData.append('job_description', jd);

    try {
      const response = await axios.post(`${API_BASE_URL}/ats/analyze`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
      if (response.data.extracted_data) {
          setAll({ content: response.data.extracted_data });
      }
    } catch (err: any) {
      console.error("Analysis failed:", err);
      setErrorMsg(err.response?.data?.detail || "An unexpected error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {!result ? (
        <div className="space-y-6">
           {errorMsg && (
             <div className="p-4 bg-rose-500/10 border border-rose-500/50 rounded-2xl flex gap-3 text-rose-400">
                <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                <p className="text-xs font-medium leading-relaxed">{errorMsg}</p>
             </div>
           )}

           <div className={`p-10 border-2 border-dashed rounded-3xl transition-all flex flex-col items-center text-center gap-4 ${file ? 'border-violet-500 bg-violet-500/5 shadow-[0_0_50px_rgba(139,92,246,0.1)]' : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'}`}>
              <div className={`p-5 rounded-2xl bg-slate-900 border border-slate-800 ${file ? 'text-violet-400' : 'text-slate-500'}`}>
                 <Upload size={32} />
              </div>
              <div>
                 <p className="text-sm font-black text-white uppercase tracking-widest">{file ? file.name : "Upload Your Resume"}</p>
                 <p className="text-[10px] text-slate-500 mt-2 uppercase font-black tracking-tighter">Support: TEXT-BASED PDF ONLY</p>
              </div>
              <input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer" />
              {file && (
                <button onClick={() => setFile(null)} className="text-[10px] text-rose-400 font-black uppercase tracking-widest hover:underline px-4 py-1.5 bg-rose-400/5 rounded-full border border-rose-400/10">Clear Selection</button>
              )}
           </div>

           <div className="space-y-3">
              <div className="flex items-center gap-2">
                 <Target size={14} className="text-violet-400" />
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Match against Job Description</label>
              </div>
              <textarea 
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                placeholder="Paste the job requirements here for an optimized match..."
                className="w-full h-32 bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs text-white outline-none focus:border-violet-500/50 transition-colors resize-none scrollbar-hide"
              />
           </div>

           <button 
             onClick={handleUpload}
             disabled={!file || loading}
             className="w-full py-5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] hover:shadow-[0_0_40px_rgba(139,92,246,0.4)] transition-all flex items-center justify-center gap-3 disabled:opacity-50 group"
           >
             {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} className="group-hover:rotate-12 transition" />}
             {loading ? "Parsing Resume Analytics..." : "Generate Optimization Report"}
           </button>
        </div>
      ) : (
        <div className="space-y-8 pb-10">
            {/* MAIN SCORE REPORT */}
            <div className="p-8 bg-slate-950 border border-slate-800 rounded-3xl flex flex-col items-center text-center gap-6 relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 p-4 opacity-10 blur-sm">
                  <Target size={140} className="text-violet-500" />
               </div>
               
               <ScoreRing score={result.score} />
               
               <div className="space-y-2 relative">
                  <h3 className="text-[14px] font-black text-white uppercase tracking-widest font-serif italic italic font-medium italic italic">Optimization Dashboard</h3>
                  <p className="text-[10px] text-slate-500 leading-relaxed max-w-xs uppercase font-bold tracking-tighter">Overall recruiter confidence rating for your target industry.</p>
               </div>
            </div>

            {/* OVERALL FEEDBACK */}
            <section className="p-5 bg-violet-600/5 border border-violet-500/20 rounded-2xl flex gap-4 items-start animate-in zoom-in duration-500">
                <div className="p-2 bg-violet-600 rounded-lg shrink-0">
                   <Zap size={16} className="text-white" />
                </div>
                <div className="space-y-1">
                   <h4 className="text-[10px] font-black text-violet-300 uppercase tracking-widest">Recruiter Verdict</h4>
                   <p className="text-xs text-slate-400 italic leading-relaxed">"{result.overall_feedback}"</p>
                </div>
            </section>

            {/* SECTION BREAKDOWN */}
            <div className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 px-2">Section-Level Improvements</h3>
                <div className="grid gap-3">
                   {result.sections.map((sec, i) => (
                      <div key={i} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-4 group">
                          <div className="flex items-center justify-between">
                             <div className="flex items-center gap-3">
                                {sec.status === 'good' ? <CheckCircle2 size={16} className="text-emerald-500" /> : 
                                 sec.status === 'warning' ? <AlertTriangle size={16} className="text-amber-500" /> : 
                                 <XCircle size={16} className="text-rose-500" />}
                                <h4 className="text-[11px] font-black text-white uppercase tracking-widest">{sec.name}</h4>
                             </div>
                             <div className="text-[10px] font-black text-slate-500 italic uppercase italic font-medium italic">{sec.score}%</div>
                          </div>
                          <ul className="grid gap-2">
                             {sec.improvements.map((imp, j) => (
                                <li key={j} className="flex gap-3 text-[10px] text-slate-400 leading-relaxed font-medium bg-slate-950/50 p-2.5 rounded-xl border border-white/5 italic">
                                   <ChevronRight size={12} className="text-violet-500 mt-0.5 shrink-0" />
                                   {imp}
                                </li>
                             ))}
                          </ul>
                      </div>
                   ))}
                </div>
            </div>

            {/* KEYWORD MATCH GAIN */}
            <div className="p-6 bg-slate-950 border border-slate-800 rounded-3xl flex justify-between items-center group overflow-hidden relative">
                <div className="space-y-1 relative z-10">
                   <h4 className="text-[10px] font-black text-white uppercase tracking-widest opacity-80">Keyword Match</h4>
                   <p className="text-[8px] text-slate-500 uppercase font-bold italic font-medium">Industry Specific density</p>
                </div>
                <div className="flex items-center gap-3 relative z-10">
                    <span className="text-2xl font-black italic tracking-tighter text-violet-400">{result.keyword_match}%</span>
                    <BarChart size={18} className="text-violet-500/50" />
                </div>
                <div className="absolute inset-0 bg-violet-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            <button onClick={() => setResult(null)} className="w-full py-4 bg-slate-950 border border-slate-800 text-slate-500 hover:text-white rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all">Upload New Document</button>
        </div>
      )}
    </div>
  );
};

export default Analyzer;
