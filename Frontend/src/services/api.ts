import { portfolioData } from "../data/portfolioData";

export interface ExperienceData {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  techStack: string[];
}

export interface SkillData {
  id: number;
  name: string;
  category: string;
  iconName: string;
  tier?: string;
  usageContext?: string;
}

export interface EducationData {
  id: number;
  degree: string;
  institution: string;
  period: string;
  location: string;
  description?: string;
  focus?: string;
  relevantModules?: string[];
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ProjectData {
  id: number;
  title: string;
  organization: string;
  description: string;
  features: string[];
  techStack: string[];
  imageUrl?: string;
  projectUrl?: string;
  isInternalProject: boolean;
  architectureDescription?: string;
  architectureImpact?: string;
}

const getLocalizedData = (lang: string = "en") => {
  return portfolioData[lang as "en" | "de"] || portfolioData.en;
};

export const getExperience = async (
  lang?: string,
): Promise<ExperienceData[]> => {
  return getLocalizedData(lang).experience;
};

export const getProjects = async (lang?: string): Promise<ProjectData[]> => {
  return getLocalizedData(lang).projects;
};

export const getSkills = async (lang?: string): Promise<SkillData[]> => {
  return getLocalizedData(lang).skills;
};

export const getEducation = async (lang?: string): Promise<EducationData[]> => {
  return getLocalizedData(lang).education;
};

export const sendMessage = async (data: ContactMessage): Promise<void> => {
  // Mock successful submission for static frontend
  console.log("Contact form submitted (Mock):", data);
  return new Promise((resolve) => setTimeout(resolve, 1000));
};

export type ResumeVariant = "fullStack" | "frontend";

const resumeFiles: Record<ResumeVariant, { href: string; filename: string }> = {
  fullStack: {
    href: "/cv/Jamil_Ur_Rehman_CV.pdf",
    filename: "Jamil_Ur_Rehman_Ahmadzai_Full_Stack_CV.pdf",
  },
  frontend: {
    href: "/cv/Jamil_Ur_Rehman_Frontend_CV.pdf",
    filename: "Jamil_Ur_Rehman_Ahmadzai_Frontend_CV.pdf",
  },
};

export const downloadResume = async (
  variant: ResumeVariant = "fullStack",
): Promise<void> => {
  const resume = resumeFiles[variant];
  const link = document.createElement("a");
  link.href = resume.href;
  link.download = resume.filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
