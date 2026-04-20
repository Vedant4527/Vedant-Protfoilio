declare module "../data/personalInfo" {
  export interface PersonalInfo {
    name: string;
    title: string;
    tagline: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    portfolio: string;
    github: string;
    resumeUrl: string;
    heroDescription: string;
  }

  export const personalInfo: PersonalInfo;
  export default personalInfo;
}

declare module "../data/experience" {
  export interface TimelineItem {
    id: number;
    type: string;
    title: string;
    organization: string;
    location: string;
    duration: string;
    status: string;
    date: string;
    description: string;
  }

  export const timeline: TimelineItem[];
  export default timeline;
}

declare module "../data/capabilities" {
  export interface Capability {
    id: number;
    icon: string;
    emoji: string;
    title: string;
    tagline: string;
    description: string;
    keyPoints: string[];
  }

  export const capabilities: Capability[];
  export default capabilities;
}

declare module "../data/projects" {
  export interface Project {
    id: number;
    title: string;
    subtitle: string;
    role: string;
    duration: string;
    status: string;
    category: string;
    featured: boolean;
    tags: string[];
    thumbnail: string;
    shortDescription: string;
    fullDescription: string;
    tools: string[];
    skills: string[];
    links: Record<string, string | null>;
  }

  export const projects: Project[];
  export default projects;
}
