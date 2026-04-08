import React, { useState } from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Sparkles, X, Wand2, MessageSquare, Check, Loader2, ShieldCheck, Microscope } from 'lucide-react';
import ATSGuide from './ATSGuide';
import Analyzer from './Analyzer';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const AIPanel: React.FC<{ isOpen: boolean, onClose: () => void }> = ({ isOpen, onClose }) => {
  const { setSummary, personalInfo } = useResumeStore();
  const [activeTab, setActiveTab] = useState('summary');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [improveText, setImproveText] = useState('');

  if (!isOpen) return null;

  const handleGenerateSummary = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/ai/summary`, {
        role: personalInfo.title || "Software Professional",
        years: 5,
        industry: 'Technology',
        skills: 'React, Node.js, TypeScript',
        tone: 'professional'
      });
      setResult(response.data.summary);
    } catch (err) {
      console.error("AI Generation failed", err);
    } finally {
      setLoading(false);
    }
  };

  const handleImproveText = async () => {
    if (!improveText) return;
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/ai/improve`, {
        text: improveText,
        target_role: personalInfo.title || "target role"
      });
      setResult(response.data.improved_text);
    } catch (err) {
      console.error("AI Improvement failed", err);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (activeTab === 'summary') setSummary(result);
    // For other tabs, the user can copy-paste or we can add specific handling
    setResult('');
    setImproveText('');
  };

  return (
    <div className={`fixed top-0 right-0 h-screen w-[440px] bg-slate-900 border-l border-slate-800 z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      
      {/* HEADER */}
      <div className="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-950/80 backdrop-blur-xl">
        <div className="flex items-center gap-4 text-white">
          <div className="bg-gradient-to-br from-violet-600 to-fuchsia-600 p-2 rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.3)]">
             <Sparkles className="text-white" size={20} />
          </div>
          <h2 className="text-lg font-black tracking-tight uppercase tracking-widest italic">AI OPTIMIZER</h2>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-all hover:rotate-90">
          <X size={20} />
        </button>
      </div>

      {/* TABS */}
      <div className="flex border-b border-slate-800 bg-slate-950/40">
        {[
          { id: 'summary', icon: Wand2, label: 'Generator' },
          { id: 'improve', icon: MessageSquare, label: 'Improve' },
          { id: 'analyze', icon: Microscope, label: 'Analyzer' },
          { id: 'guide', icon: ShieldCheck, label: 'Guide' }
        ].map(tab => (
           <button 
             key={tab.id}
             onClick={() => { setActiveTab(tab.id); setResult(''); }}
             className={`flex-1 flex flex-col items-center justify-center gap-2 py-5 text-[9px] font-black uppercase tracking-[0.2em] transition-all border-b-2 ${activeTab === tab.id ? 'border-violet-500 text-violet-400 bg-violet-500/5' : 'border-transparent text-slate-500 hover:text-slate-200'}`}
           >
             <tab.icon size={16} />
             {tab.label}
           </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide bg-[linear-gradient(to_bottom,_var(--tw-gradient-stops))] from-slate-900/50 via-slate-900 to-slate-950">
          {activeTab === 'summary' && (
             <div className="space-y-6">
                 <div className="p-5 bg-violet-600/5 border border-violet-500/20 rounded-2xl">
                    <p className="text-xs text-violet-200/70 leading-relaxed font-medium italic">"Tell me your role and I'll draft a high-impact, ATS-vetted summary tailored to your experience."</p>
                 </div>
                 
                 <button 
                   onClick={handleGenerateSummary}
                   disabled={loading}
                   className="w-full py-5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                 >
                   {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                   {loading ? 'Synthesizing...' : 'Generate Profile Summary'}
                 </button>
             </div>
          )}

          {activeTab === 'improve' && (
             <div className="space-y-6">
                 <div className="p-5 bg-violet-600/5 border border-violet-500/20 rounded-2xl mb-6">
                    <p className="text-xs text-violet-200/70 leading-relaxed font-medium italic">"Paste a work experience bullet or achievement below to professionally optimize it."</p>
                 </div>

                 <textarea 
                    value={improveText}
                    onChange={(e) => setImproveText(e.target.value)}
                    placeholder="e.g., Managed a team of 5 and increased sales..."
                    className="w-full h-32 bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs text-white outline-none focus:border-violet-500/50 transition-all resize-none"
                 />
                 
                 <button 
                   onClick={handleImproveText}
                   disabled={loading || !improveText}
                   className="w-full py-5 bg-slate-800 border border-slate-700 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-slate-700 hover:border-violet-500/50 transition-all flex items-center justify-center gap-3 disabled:opacity-30"
                 >
                   {loading ? <Loader2 size={18} className="animate-spin" /> : <Wand2 size={18} className="text-violet-400" />}
                   {loading ? 'Refining...' : 'Optimize Content'}
                 </button>
             </div>
          )}

          {/* SHARED RESULT BOX */}
          {result && (activeTab === 'summary' || activeTab === 'improve') && (
             <div className="mt-8 p-6 bg-slate-950 border border-slate-800 rounded-3xl space-y-5 animate-in zoom-in duration-300 group">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse"></span>
                       <span className="text-[10px] font-black text-violet-400 uppercase tracking-widest">AI Result</span>
                    </div>
                    {activeTab === 'summary' && (
                       <button onClick={handleApply} className="text-[9px] font-black text-white bg-violet-600 px-4 py-1.5 rounded-full flex items-center gap-2 hover:bg-violet-500 transition-all shadow-lg hover:shadow-violet-600/20 active:scale-95">
                          <Check size={14} />
                          APPLY TO RESUME
                       </button>
                    )}
                 </div>
                 <div className="relative">
                    <p className="text-xs text-slate-300 leading-relaxed italic font-medium">"{result}"</p>
                 </div>
                 {activeTab === 'improve' && (
                    <p className="text-[8px] text-slate-500 uppercase font-black tracking-widest text-center mt-2">Copy result above to use in your experience section</p>
                 )}
             </div>
          )}

          {activeTab === 'analyze' && <Analyzer />}
          {activeTab === 'guide' && <ATSGuide />}
      </div>

      {/* FOOTER */}
      <div className="p-8 border-t border-slate-800 bg-slate-950/80 backdrop-blur-xl flex justify-between items-center">
          <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Model: Gemini 1.5 Flash</p>
          <div className="flex items-center gap-2 text-[9px] text-emerald-500 font-black uppercase tracking-widest">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
             <span>System Ready</span>
          </div>
      </div>
    </div>
  );
};

export default AIPanel;
