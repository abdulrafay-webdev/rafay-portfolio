/**
 * Case Study Type Definitions
 * 
 * Extended types for case study pages and components
 */

import { PortableTextBlock, Image } from './portfolio';

export interface CaseStudySection {
  title: string;
  icon: string;
  content: PortableTextBlock[];
}

export interface TechStackCategory {
  category: string;
  items: TechStackItem[];
}

export interface TechStackItem {
  technology: string;
  category: string;
  icon?: Image;
}

export interface ImpactMetric {
  metric: string;
  value: string;
  icon?: string;
}

export interface CaseStudyProps {
  project: {
    title: string;
    shortDescription?: string;
    thumbnail?: Image;
    tags?: string[];
    caseStudy: {
      problem: PortableTextBlock[];
      architecture: PortableTextBlock[];
      architectureDiagram?: Image;
      techStack: TechStackItem[];
      impact: ImpactMetric[];
    };
  };
}

export interface ProblemSectionProps {
  problem: PortableTextBlock[];
}

export interface ArchitectureSectionProps {
  architecture: PortableTextBlock[];
  diagram?: Image;
}

export interface TechStackSectionProps {
  techStack: TechStackItem[];
}

export interface ImpactSectionProps {
  impact: ImpactMetric[];
}

export interface ProjectNavigationProps {
  currentSlug: string;
  allProjects: Array<{
    _id: string;
    title: string;
    slug: { current: string };
  }>;
}
