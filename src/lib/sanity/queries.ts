/**
 * GROQ Queries for fetching data from Sanity CMS
 */

// Fetch all featured projects for carousel
export const getFeaturedProjectsQuery = `
  *[_type == "project" && featured == true] 
  | order(order asc) 
  {
    _id,
    _createdAt,
    _updatedAt,
    title,
    slug,
    thumbnail {
      _type,
      asset->{
        _ref,
        url
      },
      alt,
      hotspot,
      crop
    },
    shortDescription,
    "caseStudy": caseStudy->{
      _id,
      problem,
      architecture,
      architectureDiagram,
      techStack[] {
        technology,
        category,
        icon
      },
      impact[] {
        metric,
        value,
        icon
      }
    },
    "aiContext": aiContext->{
      _id,
      businessSummary,
      technicalSummary,
      yearsExperience,
      specializations[] {
        name,
        level
      },
      notableProjects[] {
        title,
        description
      },
      industries,
      certifications[] {
        name,
        issuer,
        year
      }
    },
    featured,
    order,
    tags
  }
`;

// Fetch single project by slug
export const getProjectBySlugQuery = `
  *[_type == "project" && slug.current == $slug][0] 
  {
    _id,
    _createdAt,
    _updatedAt,
    title,
    slug,
    thumbnail {
      _type,
      asset->{
        _ref,
        url
      },
      alt
    },
    shortDescription,
    "caseStudy": caseStudy->{
      _id,
      problem,
      architecture,
      architectureDiagram,
      techStack[] {
        technology,
        category
      },
      impact[] {
        metric,
        value,
        icon
      }
    },
    "aiContext": aiContext->{
      _id,
      businessSummary,
      technicalSummary,
      yearsExperience,
      specializations[] {
        name,
        level
      },
      notableProjects[] {
        title,
        description
      }
    },
    featured,
    order,
    tags
  }
`;

// Fetch AI context for a project
export const getAIContextQuery = `
  *[_type == "aiContext" && _id == $contextId][0] 
  {
    _id,
    businessSummary,
    technicalSummary,
    yearsExperience,
    specializations[] {
      name,
      level
    },
    notableProjects[] {
      title,
      description
    },
    industries,
    education,
    certifications[] {
      name,
      issuer,
      year
    }
  }
`;

// Fetch all skills grouped by category
export const getSkillsQuery = `
  *[_type == "skill"] 
  | order(category, order asc) 
  {
    _id,
    name,
    category,
    proficiencyLevel,
    yearsUsed,
    order
  }
`;

// Fetch featured testimonials
export const getFeaturedTestimonialsQuery = `
  *[_type == "testimonial" && featured == true] 
  | order(order asc) 
  {
    _id,
    quote,
    authorName,
    authorRole,
    authorCompany,
    "authorAvatar": authorAvatar {
      _type,
      asset->{
        _ref,
        url
      }
    },
    "project": project->{
      _id,
      title,
      slug
    }
  }
`;

// Fetch all projects (for projects listing page)
export const getAllProjectsQuery = `
  *[_type == "project"] 
  | order(order asc) 
  {
    _id,
    title,
    slug,
    thumbnail {
      _type,
      asset->{
        _ref,
        url
      },
      alt
    },
    shortDescription,
    tags,
    featured
  }
`;

// Search projects by tag
export const getProjectsByTagQuery = `
  *[_type == "project" && $tag in tags] 
  | order(order asc) 
  {
    _id,
    title,
    slug,
    thumbnail,
    shortDescription,
    tags
  }
`;

// Get project count
export const getProjectCountQuery = `
  count(*[_type == "project"])
`;

// Export query functions
export const queries = {
  featuredProjects: getFeaturedProjectsQuery,
  projectBySlug: getProjectBySlugQuery,
  aiContext: getAIContextQuery,
  skills: getSkillsQuery,
  testimonials: getFeaturedTestimonialsQuery,
  allProjects: getAllProjectsQuery,
  projectsByTag: getProjectsByTagQuery,
  projectCount: getProjectCountQuery,
};

export default queries;
