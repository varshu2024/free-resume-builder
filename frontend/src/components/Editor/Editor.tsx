import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { User, Briefcase, GraduationCap, Award, Wrench, FolderOpen, Plus, Trash2, Globe } from 'lucide-react';

const Editor: React.FC = () => {
  const { 
    personalInfo, setPersonalInfo, 
    summary, setSummary, 
    experience, setExperience,
    education, setEducation,
    skills, setSkills,
    projects, setProjects
  } = useResumeStore();

  const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPersonalInfo({ [e.target.name]: e.target.value });
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-300 p-8 space-y-12 overflow-y-auto scrollbar-hide">
      
      {/* PERSONAL INFO */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="bg-violet-600/20 p-2 rounded-lg">
            <User className="text-violet-400" size={20} />
          </div>
          <h2 className="text-lg font-black text-white uppercase tracking-widest">Personal Info</h2>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {[
            { label: 'First Name', name: 'firstName' },
            { label: 'Last Name', name: 'lastName' },
            { label: 'Professional Title', name: 'title' },
            { label: 'Email Address', name: 'email' },
            { label: 'Phone Number', name: 'phone' },
            { label: 'Location', name: 'location' },
            { label: 'LinkedIn URL', name: 'linkedin' },
            { label: 'Portfolio Website', name: 'website' }
          ].map((field) => (
            <div key={field.name} className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{field.label}</label>
              <input
                name={field.name}
                value={(personalInfo as any)[field.name]}
                onChange={handlePersonalChange}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white outline-none focus:border-violet-500 transition-all"
                placeholder={field.label}
              />
            </div>
          ))}
        </div>
      </section>

      {/* SUMMARY */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="bg-violet-600/20 p-2 rounded-lg">
            <Award className="text-violet-400" size={20} />
          </div>
          <h2 className="text-lg font-black text-white uppercase tracking-widest">Professional Summary</h2>
        </div>
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={5}
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-sm text-white outline-none focus:border-violet-500 leading-relaxed scrollbar-hide"
          placeholder="Craft your high-impact professional narrative..."
        />
      </section>

      {/* SKILLS */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="bg-violet-600/20 p-2 rounded-lg">
            <Wrench className="text-violet-400" size={20} />
          </div>
          <h2 className="text-lg font-black text-white uppercase tracking-widest">Skills & Expertise</h2>
        </div>
        <div className="grid grid-cols-1 gap-6">
           <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Technical Skills (Comma separated)</label>
              <input
                value={skills.tech.join(', ')}
                onChange={(e) => setSkills({ ...skills, tech: e.target.value.split(',').map(s => s.trim()) })}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white outline-none focus:border-violet-500"
                placeholder="React, TypeScript, Node.js, AWS..."
              />
           </div>
           <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Soft Skills (Comma separated)</label>
              <input
                value={skills.soft.join(', ')}
                onChange={(e) => setSkills({ ...skills, soft: e.target.value.split(',').map(s => s.trim()) })}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white outline-none focus:border-violet-500"
                placeholder="Team Leadership, Communication, Problem Solving..."
              />
           </div>
        </div>
      </section>
      
      {/* PROJECTS */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-violet-600/20 p-2 rounded-lg">
              <FolderOpen className="text-violet-400" size={20} />
            </div>
            <h2 className="text-lg font-black text-white uppercase tracking-widest">Key Projects</h2>
          </div>
          <button 
            onClick={() => setProjects([{ title: '', description: '', link: '', github: '' }, ...projects])}
            className="flex items-center gap-2 text-[10px] font-black bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-full transition-all"
          >
            <Plus size={14} /> ADD PROJECT
          </button>
        </div>
        
        <div className="space-y-6">
           {projects.length === 0 && <p className="text-xs italic text-slate-500">No projects added yet.</p>}
           {projects.map((proj, idx) => (
              <div key={idx} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4 group relative">
                  <button 
                    onClick={() => setProjects(projects.filter((_, i) => i !== idx))}
                    className="absolute top-4 right-4 p-2 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-500 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                  <div className="grid grid-cols-2 gap-4">
                      <input 
                        value={proj.title}
                        onChange={(e) => {
                          const newProjs = [...projects];
                          newProjs[idx].title = e.target.value;
                          setProjects(newProjs);
                        }}
                        placeholder="Project Name"
                        className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white outline-none focus:border-violet-500 font-bold"
                      />
                      <div className="flex gap-2">
                        <div className="flex-1 flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-lg px-2.5">
                           <Globe size={12} className="text-slate-500" />
                           <input 
                             value={proj.link}
                             onChange={(e) => {
                               const newProjs = [...projects];
                               newProjs[idx].link = e.target.value;
                               setProjects(newProjs);
                             }}
                             placeholder="Live URL"
                             className="bg-transparent text-[10px] text-white outline-none w-full"
                           />
                        </div>
                        <div className="flex-1 flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-lg px-2.5">
                           <span className="text-slate-500 text-xs px-2 font-black italic">GIT</span>
                           <input 
                             value={proj.github}
                             onChange={(e) => {
                               const newProjs = [...projects];
                               newProjs[idx].github = e.target.value;
                               setProjects(newProjs);
                             }}
                             placeholder="Repo URL"
                             className="bg-transparent text-[10px] text-white outline-none w-full"
                           />
                        </div>
                      </div>
                  </div>
                  <textarea 
                    value={proj.description}
                    onChange={(e) => {
                      const newProjs = [...projects];
                      newProjs[idx].description = e.target.value;
                      setProjects(newProjs);
                    }}
                    placeholder="Project details, impact, and tech stack..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-[11px] text-slate-400 outline-none focus:border-violet-500 h-20 resize-none"
                  />
              </div>
           ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-violet-600/20 p-2 rounded-lg">
              <Briefcase className="text-violet-400" size={20} />
            </div>
            <h2 className="text-lg font-black text-white uppercase tracking-widest">Work Experience</h2>
          </div>
          <button 
            onClick={() => setExperience([{ role: '', company: '', start: '', end: '', bullets: [] }, ...experience])}
            className="flex items-center gap-2 text-[10px] font-black bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-full transition-all"
          >
            <Plus size={14} /> ADD ROLE
          </button>
        </div>
        
        <div className="space-y-6">
           {experience.length === 0 && <p className="text-xs italic text-slate-500">No experience records yet.</p>}
           {experience.map((exp, idx) => (
              <div key={idx} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4 group relative">
                  <button 
                    onClick={() => setExperience(experience.filter((_, i) => i !== idx))}
                    className="absolute top-4 right-4 p-2 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-500 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                  <div className="grid grid-cols-2 gap-4">
                      <input 
                        value={exp.role} 
                        onChange={(e) => {
                           const newExp = [...experience];
                           newExp[idx].role = e.target.value;
                           setExperience(newExp);
                        }} 
                        placeholder="Job Title" 
                        className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white" 
                      />
                      <input 
                        value={exp.company} 
                        onChange={(e) => {
                           const newExp = [...experience];
                           newExp[idx].company = e.target.value;
                           setExperience(newExp);
                        }} 
                        placeholder="Company Name" 
                        className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white" 
                      />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                      <input 
                        value={exp.start} 
                        onChange={(e) => {
                           const newExp = [...experience];
                           newExp[idx].start = e.target.value;
                           setExperience(newExp);
                        }} 
                        placeholder="Start Date" 
                        className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white" 
                      />
                      <input 
                        value={exp.end} 
                        onChange={(e) => {
                           const newExp = [...experience];
                           newExp[idx].end = e.target.value;
                           setExperience(newExp);
                        }} 
                        placeholder="End Date or 'Present'" 
                        className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white" 
                      />
                  </div>
              </div>
           ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-violet-600/20 p-2 rounded-lg">
              <GraduationCap className="text-violet-400" size={20} />
            </div>
            <h2 className="text-lg font-black text-white uppercase tracking-widest">Education</h2>
          </div>
          <button 
            onClick={() => setEducation([{ degree: '', school: '', year: '' }, ...education])}
            className="flex items-center gap-2 text-[10px] font-black bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-full transition-all"
          >
            <Plus size={14} /> ADD EDUCATION
          </button>
        </div>
        
        <div className="space-y-6">
           {education.length === 0 && <p className="text-xs italic text-slate-500">No education records yet.</p>}
           {education.map((edu, idx) => (
               <div key={idx} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4 group relative">
                   <button 
                     onClick={() => setEducation(education.filter((_, i) => i !== idx))}
                     className="absolute top-4 right-4 p-2 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-500 transition-all"
                   >
                     <Trash2 size={16} />
                   </button>
                   <div className="grid grid-cols-2 gap-4">
                       <input value={edu.degree} onChange={(e) => { const n = [...education]; n[idx].degree = e.target.value; setEducation(n); }} placeholder="Degree / Certification" className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white" />
                       <input value={edu.school} onChange={(e) => { const n = [...education]; n[idx].school = e.target.value; setEducation(n); }} placeholder="Instution Name" className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white" />
                   </div>
                   <input value={edu.year} onChange={(e) => { const n = [...education]; n[idx].year = e.target.value; setEducation(n); }} placeholder="Graduation Year" className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white" />
               </div>
           ))}
        </div>
      </section>

      {/* SPACE AT BOTTOM */}
      <div className="h-20"></div>
    </div>
  );
};

export default Editor;
