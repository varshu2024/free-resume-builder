import React, { useState, useEffect } from 'react';
import Editor from './components/Editor/Editor';
import { TemplateRenderer } from './components/Preview/TemplateRenderer';
import { useResumeStore } from './store/useResumeStore';
import GalleryModal from './components/Gallery/GalleryModal';
import AIPanel from './components/AI/AIPanel';
import { Sparkles, Layout, RotateCcw, CloudCheck, CloudUpload, ShieldCheck } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const App: React.FC = () => {
  const resumeState = useResumeStore();
  const { templateId, setAll, isDirty, markSaved } = resumeState;
  
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // 1. Initial Load from Backend
  useEffect(() => {
    const fetchResume = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/resumes/1`);
        if (response.data) {
           setAll(response.data);
        }
      } catch (err) {
        console.error("Initial fetch failed. Using local state.", err);
      }
    };
    fetchResume();
  }, [setAll]);

  // 2. Auto-save with Debounce
  useEffect(() => {
    if (!isDirty || isSaving) return;

    const timer = setTimeout(async () => {
      setIsSaving(true);
      try {
        await axios.put(`${API_BASE_URL}/resumes/1`, {
          title: "My Professional Resume",
          template_id: templateId || 'classic-indigo',
          content: resumeState
        });
        markSaved();
      } catch (err) {
        console.error("Auto-save failed:", err);
      } finally {
        setIsSaving(false);
      }
    }, 2000); // 2-second debounce

    return () => clearTimeout(timer);
  }, [isDirty, resumeState, templateId]);

  const handleDownload = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/resumes/1/pdf`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'resume.pdf');
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      console.error("PDF download failed:", err);
    }
  };

  const safeTemplateId = (templateId || 'classic-indigo').replace('-', ' ');

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden font-sans">
      {/* NAVBAR */}
      <nav className="h-20 flex items-center justify-between px-10 border-b border-slate-800 bg-slate-950 z-20 shadow-[0_2px_40px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-4 cursor-pointer group">
          <div className="bg-gradient-to-br from-violet-600 to-fuchsia-600 p-2.5 rounded-xl group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(139,92,246,0.3)]">
             <Sparkles className="text-white" size={24} />
          </div>
          <div className="flex flex-col gap-0.5">
             <h1 className="text-2xl font-black text-white tracking-tighter uppercase">AI RESUME BUILDER</h1>
             <p className="text-[9px] font-black tracking-[0.5em] text-slate-500 uppercase">100% Free · ATS Optimized</p>
          </div>
        </div>
        
        <div className="flex items-center gap-10">
           {/* SAVE STATUS */}
           <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-widest transition-opacity duration-300 px-4 py-1.5 bg-slate-900/50 rounded-full border border-slate-800">
               {isSaving ? (
                  <div className="flex items-center gap-2 text-violet-400">
                     <RotateCcw size={12} className="animate-spin" />
                     <span>Syncing...</span>
                  </div>
               ) : isDirty ? (
                  <div className="flex items-center gap-2 text-amber-500">
                     <CloudUpload size={14} />
                     <span>Unsaved Changes</span>
                  </div>
               ) : (
                  <div className="flex items-center gap-2 text-emerald-500">
                     <CloudCheck size={14} />
                     <span>Cloud Synced</span>
                  </div>
               )}
           </div>

           <div className="flex items-center gap-6">
              <button onClick={() => setIsGalleryOpen(true)} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition group">
                <Layout size={18} className="text-violet-400 group-hover:scale-110 transition" />
                <span>Layouts</span>
                <span className="bg-slate-800 text-[8px] px-1.5 py-0.5 rounded ml-1">112+</span>
              </button>
              <button 
                onClick={() => setIsAIPanelOpen(true)}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition group"
              >
                <ShieldCheck size={18} className="text-violet-400 group-hover:scale-110 transition" />
                <span>AI Analyzer</span>
              </button>
              <div className="w-[1px] h-8 bg-slate-800 mx-1"></div>
              <button onClick={handleDownload} className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] active:scale-95 transition-all">
                Download PDF
              </button>
           </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex flex-1 overflow-hidden relative">
        <div className="w-[450px] border-r border-slate-800 bg-slate-950/20 backdrop-blur-xl shrink-0">
          <Editor />
        </div>

        <div className="flex flex-1 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 to-black overflow-y-auto p-12 flex-col items-center scrollbar-hide">
             <div className="flex items-center gap-4 mb-10 bg-slate-900/80 backdrop-blur-2xl border border-slate-700/50 px-8 py-4 rounded-3xl shadow-2xl">
                 <div className="flex flex-col">
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-500">Active View</span>
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">{safeTemplateId}</span>
                 </div>
                 <div className="w-[1px] h-8 bg-slate-800"></div>
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow"></div>
                    <span className="text-[10px] font-black uppercase text-emerald-500 tracking-widest">Live Optimization Active</span>
                 </div>
             </div>

             <div className="scale-75 origin-top mb-12 shadow-[0_60px_150px_rgba(0,0,0,0.95)] border border-white/5 rounded-sm">
                 <TemplateRenderer templateId={templateId || 'classic-indigo'} data={resumeState} />
             </div>
        </div>
      </main>

      {isGalleryOpen && <GalleryModal isOpen={isGalleryOpen} onClose={() => setIsGalleryOpen(false)} />}
      {isAIPanelOpen && <AIPanel isOpen={isAIPanelOpen} onClose={() => setIsAIPanelOpen(false)} />}

      <style>{`
        .animate-pulse-slow { animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .7; transform: scale(0.9); } }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
