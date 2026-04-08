import React from 'react';

// Color schemes shared across all templates
const SCHEMES: any = {
  indigo: { accent: '#4f46e5', bg: '#eef2ff' },
  ocean: { accent: '#0891b2', bg: '#ecfeff' },
  emerald: { accent: '#059669', bg: '#f0fdf4' },
  rose: { accent: '#e11d48', bg: '#fff1f2' },
  amber: { accent: '#d97706', bg: '#fffbeb' },
  navy: { accent: '#1e3a8a', bg: '#eff6ff' },
  teal: { accent: '#0d9488', bg: '#f0fdfa' },
  sunset: { accent: '#ea580c', bg: '#fff7ed' },
  crimson: { accent: '#dc2626', bg: '#fef2f2' },
  slate: { accent: '#475569', bg: '#f8fafc' },
  forest: { accent: '#15803d', bg: '#f0fdf4' },
  royal: { accent: '#4338ca', bg: '#eef2ff' },
  gold: { accent: '#854d0e', bg: '#fefce8' },
  violet: { accent: '#7c3aed', bg: '#f5f3ff' },
  magenta: { accent: '#c026d3', bg: '#fdf4ff' },
  mint: { accent: '#10b981', bg: '#f0fdfa' },
};

// UI Components for Template sections
const SectionTitle = ({ children, colors, border = true }: any) => (
  <h2 
    className={`text-sm font-black uppercase tracking-widest mb-3 ${border ? 'border-b-2 pb-1' : ''}`} 
    style={{ color: colors.accent, borderColor: `${colors.accent}20` }}
  >
    {children}
  </h2>
);

export const LAYOUTS: any = {
  classic: ({ data, colors }: any) => {
    const info = data?.personalInfo || {};
    return (
      <div className="p-12 font-serif" style={{ color: '#1a202c' }}>
        <header className="text-center mb-10">
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-2">
            {info.firstName || 'First'} <span style={{ color: colors.accent }}>{info.lastName || 'Last'}</span>
          </h1>
          <p className="text-sm font-bold text-slate-600 mb-4 uppercase tracking-[0.2em]">{info.title || 'Professional Title'}</p>
          <div className="flex justify-center gap-4 text-[10px] font-medium text-slate-500 uppercase tracking-widest border-t border-slate-100 pt-4">
            <span>{info.email || 'email@example.com'}</span>
            <span className="text-slate-300">|</span>
            <span>{info.phone || 'Phone'}</span>
            <span className="text-slate-300">|</span>
            <span>{info.location || 'Location'}</span>
          </div>
        </header>

        <section className="mb-8">
          <SectionTitle colors={colors}>Professional Profile</SectionTitle>
          <p className="text-xs leading-relaxed text-slate-700">{data.summary || 'Summary content goes here...'}</p>
        </section>

        <div className="grid grid-cols-12 gap-10">
           <div className="col-span-8 space-y-8">
              <section>
                <SectionTitle colors={colors}>Work Experience</SectionTitle>
                {(data.experience || []).map((exp: any, i: number) => (
                  <div key={i} className="mb-6 group">
                    <div className="flex justify-between items-baseline mb-1">
                       <h3 className="text-xs font-black text-slate-800 uppercase tracking-tight">{exp.role || 'Role'}</h3>
                       <span className="text-[9px] font-bold text-slate-400">{exp.start} — {exp.end}</span>
                    </div>
                    <div className="text-[10px] font-bold italic mb-2" style={{ color: colors.accent }}>{exp.company || 'Company'}</div>
                    <ul className="text-[10px] text-slate-600 space-y-1 ml-4 list-disc">
                       {exp.bullets?.map((b: string, j: number) => <li key={j}>{b}</li>)}
                    </ul>
                  </div>
                ))}
              </section>

              <section>
                <SectionTitle colors={colors}>Featured Projects</SectionTitle>
                {(data.projects || []).map((proj: any, i: number) => (
                  <div key={i} className="mb-4">
                    <div className="flex justify-between items-baseline">
                       <h3 className="text-xs font-black text-slate-800">{proj.title || 'Project'}</h3>
                    </div>
                    <p className="text-[10px] text-slate-600 mt-1 italic">{proj.description}</p>
                  </div>
                ))}
              </section>
           </div>

           <div className="col-span-4 space-y-8">
              <section>
                <SectionTitle colors={colors}>Technical Skills</SectionTitle>
                <div className="flex flex-wrap gap-1.5">
                  {data.skills?.tech?.map((s: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[9px] font-bold">{s}</span>
                  ))}
                </div>
              </section>

              <section>
                <SectionTitle colors={colors}>Education</SectionTitle>
                {(data.education || []).map((edu: any, i: number) => (
                  <div key={i} className="mb-4">
                    <h3 className="text-xs font-black text-slate-800 leading-tight">{edu.degree}</h3>
                    <div className="text-[10px] font-bold text-slate-500 mt-1">{edu.school}</div>
                  </div>
                ))}
              </section>
           </div>
        </div>
      </div>
    );
  },
  sidebar: ({ data, colors }: any) => {
    const info = data?.personalInfo || {};
    return (
      <div className="flex min-h-[297mm]">
        <aside className="w-[80mm] p-10 text-white flex flex-col" style={{ backgroundColor: colors.accent }}>
          <div className="mb-12">
             <h1 className="text-4xl font-black uppercase tracking-tighter leading-none mb-2">
               {info.firstName || 'First'}<br/>{info.lastName || 'Last'}
             </h1>
             <p className="text-[10px] font-black tracking-widest opacity-80 uppercase">{info.title || 'Title'}</p>
          </div>

          <div className="space-y-8 flex-1">
              <section>
                 <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 border-b border-white/20 pb-1">Contact</h3>
                 <div className="text-[10px] space-y-3 opacity-90 font-medium tracking-tight">
                    <p>{info.email}</p>
                    <p>{info.phone}</p>
                    <p>{info.location}</p>
                 </div>
              </section>

              <section>
                 <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 border-b border-white/20 pb-1">Skills</h3>
                 <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                       {data.skills?.tech?.map((s: string, i: number) => (
                         <span key={i} className="px-2 py-0.5 bg-white/10 rounded-sm text-[9px]">{s}</span>
                       ))}
                    </div>
                 </div>
              </section>
          </div>
        </aside>

        <main className="flex-1 p-12 bg-white text-slate-800 space-y-10">
            <section>
               <SectionTitle colors={colors} border={false}>Summary</SectionTitle>
               <p className="text-xs leading-relaxed text-slate-600">{data.summary}</p>
            </section>

            <section>
               <SectionTitle colors={colors} border={false}>Experience</SectionTitle>
               <div className="space-y-8">
                 {(data.experience || []).map((exp: any, i: number) => (
                   <div key={i}>
                      <div className="flex justify-between items-baseline mb-1">
                         <h3 className="text-xs font-black uppercase tracking-tight">{exp.role}</h3>
                         <span className="text-[9px] font-bold text-slate-400">{exp.start} — {exp.end}</span>
                      </div>
                      <div className="text-[10px] font-bold italic mb-2" style={{ color: colors.accent }}>{exp.company}</div>
                   </div>
                 ))}
               </div>
            </section>
        </main>
      </div>
    );
  }
};

export const TemplateRenderer: React.FC<{ templateId: string, data: any }> = ({ templateId, data }) => {
  const [layoutId, colorId] = (templateId || 'classic-indigo').split('-');
  const colors = SCHEMES[colorId] || SCHEMES.indigo;
  const Layout = LAYOUTS[layoutId] || LAYOUTS.classic;
  
  return (
    <div id="resume-container" className="bg-white shadow-2xl mx-auto w-[210mm] min-h-[297mm] overflow-hidden">
        <Layout data={data || {}} colors={colors} />
    </div>
  );
};
