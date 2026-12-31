/**
 * Portfolio Type Definitions
 * 
 * These types match the Sanity CMS schema structure
 * and are used throughout the application for type safety.
 */

// Sanity reference types
export interface Slug {
  _type: 'slug';
  current: string;
}

export interface Image {
  _type: 'image';
  asset: {
    _type: 'reference';
    _ref: string;
    url?: string;
  };
  alt?: string;
  hotspot?: {
    x?: number;
    y?: number;
    height?: number;
    width?: number;
  };
  crop?: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  };
}

export interface PortableTextBlock {
  _type: 'block';
  _key: string;
  children: Array<{
    _type: 'span';
    _key: string;
    text: string;
    marks?: string[];
  }>;
  style?: 'normal' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'blockquote';
  list?: 'bullet' | 'number' | 'dash';
  markDefs?: Array<{
    _type: 'link';
    _key: string;
    href: string;
  }>;
}

// Core Portfolio Entities
export interface Project {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  title: string;
  slug: Slug;
  thumbnail: Image;
  shortDescription: string;
  caseStudy: CaseStudy;
  aiContext: AIContext;
  featured?: boolean;
  order?: number;
  tags?: string[];
}

export interface CaseStudy {
  _id: string;
  problem: PortableTextBlock[];
  architecture: PortableTextBlock[];
  architectureDiagram?: Image;
  techStack: TechStackItem[];
  impact: ImpactMetric[];
}

export interface TechStackItem {
  _type: 'techStackItem';
  technology: string;
  category: string;
  icon?: Image;
}

export interface ImpactMetric {
  _type: 'impactMetric';
  metric: string;
  value: string;
  icon?: string;
}

export interface AIContext {
  _id: string;
  businessSummary: string;
  technicalSummary: string;
  yearsExperience: number;
  specializations: Specialization[];
  notableProjects?: NotableProject[];
  industries?: string[];
  education?: PortableTextBlock[];
  certifications?: Certification[];
}

export interface Specialization {
  _type: 'specialization';
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate';
}

export interface NotableProject {
  _type: 'notableProject';
  title: string;
  description: string;
}

export interface Certification {
  _type: 'certification';
  name: string;
  issuer: string;
  year?: number;
}

export interface Skill {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  name: string;
  category: string;
  proficiencyLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  yearsUsed?: number;
  icon?: Image;
  order?: number;
}

export interface Testimonial {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  quote: string;
  authorName: string;
  authorRole: string;
  authorCompany?: string;
  authorAvatar?: Image;
  project?: Project;
  featured?: boolean;
  order?: number;
}

// Utility types for data fetching
export type ProjectWithSlug = Pick<Project, '_id' | 'title' | 'slug' | 'thumbnail' | 'shortDescription'>;

export type FeaturedProjectsQueryResult = Array<{
  _id: string;
  title: string;
  slug: Slug;
  thumbnail: Image;
  shortDescription: string;
  order?: number;
  tags?: string[];
}>;

// Carousel specific types
export interface CarouselCardProps {
  project: Project;
  isActive: boolean;
  position: 'left-2' | 'left-1' | 'center' | 'right-1' | 'right-2';
  onClick: (slug: string) => void;
}

export interface CarouselState {
  activeIndex: number;
  projects: Project[];
  isLoading: boolean;
  error: string | null;
}
