
export type LanguageItem = {
  name: string;
  level: string;
};

export type TranslatedEducation = {
  title: string;
  school: string;
  degree: string;
  dates: string;
};


export type ProjectType = "product" | "personal" | "private";

export type ExperienceProject = {
  name: string;
  description: string;
  url: string | null;
  type: ProjectType;
};

export type TranslatedJob = {
  role: string;
  company: string;
  location: string;
  dates: string;
  points: string[];
  projects?: ExperienceProject[];
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  website: string | null;
  location: string;
  dates: string;
  projects: ExperienceProject[];
  points: string[];
};


export type TranslatedProject = {
  name: string;
  description: string;
  href?: string;
  tags: string[];
  status: string;
};