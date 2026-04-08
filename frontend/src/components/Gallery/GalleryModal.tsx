import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { X, Search } from 'lucide-react';

const TemplateThumbnail: React.FC<{ layout: string; color: string }> = ({ layout, color }) => {
  const getThemeColor = (c: string) => {
    const colors: Record<string, string> = {
      indigo: 'bg-indigo-600', ocean: 'bg-blue-500', emerald: 'bg-emerald-500',
      rose: 'bg-rose-500', amber: 'bg-amber-500', navy: 'bg-slate-800',
      teal: 'bg-teal-500', sunset: 'bg-orange-500', crimson: 'bg-red-600',
      slate: 'bg-slate-500', forest: 'bg-green-700', royal: 'bg-indigo-800',
      gold: 'bg-yellow-500', violet: 'bg-violet-600', magenta: 'bg-pink-600', mint: 'bg-emerald-400'
    };
    return colors[c] || 'bg-slate-400';
  };

  const themeClass = getThemeColor(color);

  return (
    <div className="w-full h-full bg-white relative p-1 shadow-sm overflow-hidden flex flex-col pointer-events-none">
      {/* MOCK LAYOUT RENDERER */}
      {layout === 'classic' && (
        <div className="space-y-1">
          <div className={`h-2 w-1/2 mx-auto rounded-full ${themeClass} opacity-80`} />
          <div className="h-0.5 w-1/3 mx-auto bg-slate-200" />
          <div className="flex gap-1 justify-center mt-1">
            {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-0.5 bg-slate-200" />)}
          </div>
          <div className="mt-2 space-y-0.5">
            <div className="h-0.5 w-full bg-slate-100" />
            <div className="h-0.5 w-5/6 bg-slate-100" />
          </div>
          <div className="mt-3 space-y-1">
            <div className={`h-1 w-1/4 ${themeClass} opacity-40`} />
            <div className="h-1 w-full bg-slate-50" />
          </div>
        </div>
      )}

      {layout === 'sidebar' && (
        <div className="flex h-full gap-1">
          <div className={`w-1/3 h-full ${themeClass} opacity-10 p-1 space-y-1`}>
             <div className={`h-2 w-2 rounded-full ${themeClass} mx-auto`} />
             <div className="h-0.5 w-full bg-slate-200" />
             <div className="h-0.5 w-2/3 bg-slate-200" />
          </div>
          <div className="flex-1 space-y-1 pt-2">
             <div className={`h-1.5 w-1/3 ${themeClass} opacity-50`} />
             <div className="h-0.5 w-full bg-slate-100" />
             <div className="h-0.5 w-full bg-slate-100" />
          </div>
        </div>
      )}

      {layout === 'executive' && (
        <div className="space-y-1">
           <div className={`h-3 w-full ${themeClass} opacity-80 flex items-center px-1`}>
              <div className="h-1 w-1/3 bg-white/50" />
           </div>
           <div className="pt-1 flex gap-2">
              <div className="flex-1 space-y-0.5">
                 <div className="h-0.5 w-full bg-slate-100" />
                 <div className="h-0.5 w-full bg-slate-100" />
              </div>
              <div className="w-1/4 h-8 bg-slate-50 rounded-sm" />
           </div>
        </div>
      )}

      {(layout === 'minimal' || layout === 'compact') && (
        <div className="space-y-1 px-1">
           <div className="h-1.5 w-1/4 bg-slate-600 mb-1" />
           <div className="h-0.5 w-full bg-slate-100" />
           <div className="h-0.5 w-full bg-slate-100" />
           <div className="h-0.5 w-2/3 bg-slate-100" />
           <div className="mt-3 flex gap-1">
              <div className={`h-0.5 w-2 ${themeClass}`} />
              <div className="h-0.5 flex-1 bg-slate-50" />
           </div>
        </div>
      )}

      {(layout === 'creative' || layout === 'split') && (
        <div className="flex flex-col h-full">
           <div className={`h-1.5 w-full ${themeClass} opacity-90`} />
           <div className="flex flex-1 gap-1 p-1">
              <div className="flex-1 space-y-1">
                 <div className="h-1 w-1/3 bg-slate-400" />
                 <div className="h-0.5 w-full bg-slate-100" />
                 <div className="h-0.5 w-full bg-slate-100" />
              </div>
              <div className={`w-[2px] h-full ${themeClass} opacity-20`} />
              <div className="flex-1 space-y-1">
                 <div className="h-1 w-1/3 bg-slate-300" />
                 <div className="h-0.5 w-full bg-slate-50" />
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

const GalleryModal: React.FC<{ isOpen: boolean, onClose: () => void }> = ({ isOpen, onClose }) => {
  const { templateId, setTemplate } = useResumeStore();
  
  if (!isOpen) return null;

  const layouts = ['classic', 'sidebar', 'executive', 'minimal', 'creative', 'split', 'compact'];
  const colors = ['indigo', 'ocean', 'emerald', 'rose', 'amber', 'navy', 'teal', 'sunset', 'crimson', 'slate', 'forest', 'royal', 'gold', 'violet', 'magenta', 'mint'];
  
  const allTemplates = layouts.flatMap(l => colors.map(c => ({ id: `${l}-${c}`, layout: l, color: c })));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-6xl max-h-[90vh] flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden scale-in-center">
        
        {/* HEADER */}
        <div className="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
           <div>
              <h2 className="text-3xl font-black bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent italic tracking-tighter">PREMIUM TEMPLATES</h2>
              <p className="text-[10px] text-slate-500 mt-2 uppercase tracking-[0.3em] font-black underline decoration-violet-500/50 underline-offset-4">112+ Designs · Fully Free Forever</p>
           </div>
           <button onClick={onClose} className="p-3 hover:bg-slate-800 rounded-xl text-slate-400 transition-all hover:rotate-90">
              <X size={28} />
           </button>
        </div>

        {/* FILTERS */}
        <div className="px-8 py-4 bg-slate-950 border-b border-slate-800 flex items-center gap-6 overflow-x-auto scrollbar-hide">
             <div className="flex items-center gap-3 pr-6 border-r border-slate-800">
                <Search size={18} className="text-slate-500" />
                <input className="bg-transparent text-xs font-bold text-white outline-none w-48 uppercase tracking-widest" placeholder="Filter Designs..." />
             </div>
             <div className="flex items-center gap-3">
                {['All', 'Professional', 'Modern', 'Creative', 'Academic'].map(cat => (
                   <button key={cat} className="px-5 py-2 rounded-full border border-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white hover:border-violet-500/50 transition-all whitespace-nowrap">
                      {cat}
                   </button>
                ))}
             </div>
        </div>

        {/* GRID */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
                {allTemplates.slice(0, 112).map((tpl) => (
                   <div 
                     key={tpl.id}
                     onClick={() => { setTemplate(tpl.id); onClose(); }}
                     className={`group relative flex flex-col cursor-pointer transition-all duration-500 ${templateId === tpl.id ? 'scale-105' : 'hover:scale-105'}`}
                   >
                       {/* THUMBNAIL BOX */}
                       <div className={`aspect-[1/1.41] rounded-2xl border-2 overflow-hidden transition-all duration-300 relative ${templateId === tpl.id ? 'border-violet-500 shadow-[0_0_30px_rgba(139,92,246,0.3)]' : 'border-slate-800 group-hover:border-slate-700'}`}>
                            <TemplateThumbnail layout={tpl.layout} color={tpl.color} />
                            
                            {/* Selection Overlay */}
                            {templateId === tpl.id && (
                               <div className="absolute inset-0 bg-violet-600/10 flex items-center justify-center backdrop-blur-[1px]">
                                  <div className="bg-violet-600 p-2 rounded-full shadow-lg">
                                     <Check size={16} className="text-white" />
                                  </div>
                               </div>
                            )}

                            {/* Hover Status */}
                            <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
                               <span className="text-[8px] font-black text-white uppercase tracking-widest">Select {tpl.layout}</span>
                            </div>
                       </div>

                       {/* INFO */}
                       <div className="mt-4 text-center">
                           <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em] group-hover:text-violet-400 transition-colors">{tpl.id.replace('-', ' ')}</h4>
                           <div className="flex items-center justify-center gap-1.5 mt-1">
                               <div className={`w-1.5 h-1.5 rounded-full ${tpl.color === 'indigo' ? 'bg-indigo-500' : 
                                 tpl.color === 'ocean' ? 'bg-blue-500' : 
                                 tpl.color === 'emerald' ? 'bg-emerald-500' : 'bg-slate-500'}`} />
                               <span className="text-[8px] text-slate-500 font-bold uppercase tracking-tighter">{tpl.layout} style</span>
                           </div>
                       </div>
                   </div>
                ))}
            </div>
        </div>

        {/* FOOTER */}
        <div className="p-6 bg-slate-950 border-t border-slate-800 flex items-center justify-center">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.5em]">Unlimited Downloads · No Pro Pricing · Free for all</p>
        </div>
      </div>

       <style>{`
        .scale-in-center { animation: scale-in-center 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) both; }
        @keyframes scale-in-center { 0% { transform: scale(0.9); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

const Check = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default GalleryModal;
