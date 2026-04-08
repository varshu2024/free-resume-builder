import { create } from 'zustand';

interface ResumeState {
  resumeId: number | null;
  templateId: string;
  personalInfo: {
    firstName: string;
    lastName: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    website: string;
  };
  summary: string;
  experience: any[];
  education: any[];
  skills: {
    tech: string[];
    soft: string[];
  };
  certs: any[];
  projects: any[];
  isDirty: boolean;
  
  // Actions
  setPersonalInfo: (info: any) => void;
  setSummary: (summary: string) => void;
  setExperience: (exp: any[]) => void;
  setEducation: (edu: any[]) => void;
  setSkills: (skills: any) => void;
  setProjects: (projects: any[]) => void;
  setTemplate: (id: string) => void;
  setResumeId: (id: number) => void;
  setAll: (data: any) => void;
  markSaved: () => void;
}

export const useResumeStore = create<ResumeState>((set) => ({
  resumeId: 1,
  templateId: 'classic-indigo',
  personalInfo: {
    firstName: 'Alex',
    lastName: 'Johnson',
    title: 'Senior Software Engineer',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexjohnson',
    website: 'alexjohnson.dev',
  },
  summary: 'Results-driven Senior Software Engineer with 6+ years of experience...',
  experience: [],
  education: [],
  skills: { tech: [], soft: [] },
  certs: [],
  projects: [],
  isDirty: false,

  setPersonalInfo: (info) => set((state) => ({ personalInfo: { ...state.personalInfo, ...info }, isDirty: true })),
  setSummary: (summary) => set({ summary, isDirty: true }),
  setExperience: (experience) => set({ experience, isDirty: true }),
  setEducation: (education) => set({ education, isDirty: true }),
  setSkills: (skills) => set({ skills, isDirty: true }),
  setProjects: (projects) => set({ projects, isDirty: true }),
  setTemplate: (templateId) => set({ templateId, isDirty: true }),
  setResumeId: (resumeId) => set({ resumeId }),
  
  setAll: (data) => set((state) => ({
    ...state,
    ...(data?.content || {}),
    resumeId: data?.id || state.resumeId,
    templateId: data?.template_id || state.templateId,
    isDirty: false
  })),
  
  markSaved: () => set({ isDirty: false }),
}));
