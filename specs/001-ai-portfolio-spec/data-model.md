# Data Model: AI-Powered Portfolio

**Feature**: 001-ai-portfolio-spec  
**Created**: 2026-02-23  
**Source**: Feature specification (spec.md) and Research (research.md)

---

## Entity Relationship Diagram

```
┌─────────────┐       ┌──────────────┐
│   Project   │──────▶│  CaseStudy   │
└─────────────┘       └──────────────┘
       │
       │ (references)
       ▼
┌─────────────┐       ┌──────────────┐
│  AIContext  │       │    Skill     │
└─────────────┘       └──────────────┘

┌─────────────┐
│ Testimonial │ (standalone)
└─────────────┘
```

---

## Entity: Project

**Purpose**: Represents a portfolio project with metadata and references to case study content

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | string | auto | Sanity document ID |
| `_createdAt` | datetime | auto | Creation timestamp |
| `_updatedAt` | datetime | auto | Last update timestamp |
| `title` | string | yes | Project title (max 100 chars) |
| `slug` | slug | yes | URL-friendly identifier (auto from title) |
| `thumbnail` | image | yes | Project thumbnail (1200x630 recommended) |
| `shortDescription` | text | yes | Brief description (max 200 chars) |
| `caseStudy` | reference | yes | Reference to CaseStudy document |
| `aiContext` | reference | yes | Reference to AIContext document |
| `featured` | boolean | no | Whether to show in carousel (default: true) |
| `order` | number | no | Display order in carousel (lower = first) |
| `tags` | array | no | Technology tags for filtering |

**Relationships**:
- `caseStudy` → CaseStudy (one-to-one)
- `aiContext` → AIContext (one-to-one)

**Validation Rules**:
- `title` must be unique
- `slug` must be unique
- `thumbnail` aspect ratio 1.91:1 (social media optimized)
- `order` must be positive integer

**State Transitions**:
- Draft → Published (via Sanity workflow)
- Published → Archived (soft delete, `featured: false`)

---

## Entity: CaseStudy

**Purpose**: Structured case study content following Problem → Architecture → Tech Stack → Impact format

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | string | auto | Sanity document ID |
| `problem` | portableText | yes | Problem statement with rich text |
| `architecture` | portableText | yes | Architecture description with diagrams |
| `architectureDiagram` | image | no | Architecture diagram image |
| `techStack` | array | yes | List of technologies used |
| `techStack[].technology` | string | yes | Technology name |
| `techStack[].category` | string | yes | Category (Frontend, Backend, etc.) |
| `techStack[].icon` | image | no | Technology icon |
| `impact` | array | yes | Measurable impact metrics |
| `impact[].metric` | string | yes | Metric name (e.g., "Performance improvement") |
| `impact[].value` | string | yes | Metric value (e.g., "40% faster") |
| `impact[].icon` | string | no | Icon identifier |

**Relationships**:
- Referenced by Project (one-to-one)

**Validation Rules**:
- `techStack` must have at least 3 items
- `impact` must have at least 2 metrics
- `architectureDiagram` recommended for visual clarity

**Example**:
```json
{
  "problem": [{ "children": [{ "text": "Client needed..." }] }],
  "architecture": [{ "children": [{ "text": "Built with..." }] }],
  "techStack": [
    { "technology": "Next.js", "category": "Frontend" },
    { "technology": "Node.js", "category": "Backend" }
  ],
  "impact": [
    { "metric": "Load time", "value": "60% reduction" },
    { "metric": "Conversion", "value": "25% increase" }
  ]
}
```

---

## Entity: AIContext

**Purpose**: Configurable background information used to ground AI responses in actual data

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | string | auto | Sanity document ID |
| `businessSummary` | text | yes | Client-focused overview (max 500 chars) |
| `technicalSummary` | text | yes | Engineering-focused details (max 500 chars) |
| `yearsExperience` | number | yes | Years of professional experience |
| `specializations` | array | yes | Areas of expertise |
| `specializations[].name` | string | yes | Specialization name |
| `specializations[].level` | string | yes | Expertise level (Expert, Advanced, Intermediate) |
| `notableProjects` | array | no | Highlights for AI to reference |
| `notableProjects[].title` | string | yes | Project title |
| `notableProjects[].description` | text | yes | Brief description |
| `industries` | array | no | Industries worked in |
| `education` | portableText | no | Educational background |
| `certifications` | array | no | Professional certifications |
| `certifications[].name` | string | yes | Certification name |
| `certifications[].issuer` | string | yes | Issuing organization |
| `certifications[].year` | number | no | Year obtained |

**Relationships**:
- Referenced by Project (one-to-one)
- Can have multiple AIContext documents (e.g., per project, global)

**Validation Rules**:
- `businessSummary` and `technicalSummary` must differ in tone
- `yearsExperience` must be positive
- At least 3 `specializations` required

**Usage**:
- Injected into Gemini system prompt
- Different summaries used based on mode (Business/Technical)
- Updated via Sanity Studio without code changes

---

## Entity: Skill

**Purpose**: Technical or professional skill with proficiency level and category

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | string | auto | Sanity document ID |
| `name` | string | yes | Skill name |
| `category` | string | yes | Category (Languages, Frameworks, Tools, etc.) |
| `proficiencyLevel` | string | yes | Proficiency (Beginner, Intermediate, Advanced, Expert) |
| `yearsUsed` | number | no | Years of experience with skill |
| `icon` | image | no | Skill icon/logo |
| `order` | number | no | Display order within category |

**Relationships**:
- Standalone entity (no direct relationships)
- Referenced by AIContext for skill listings

**Validation Rules**:
- `name` must be unique within category
- `proficiencyLevel` must be one of: Beginner, Intermediate, Advanced, Expert
- `yearsUsed` must be positive or null

**Categories** (suggested):
- Languages (TypeScript, Python, etc.)
- Frameworks (Next.js, React, etc.)
- Tools (Git, Docker, etc.)
- Platforms (Vercel, AWS, etc.)
- Databases (PostgreSQL, MongoDB, etc.)

---

## Entity: Testimonial

**Purpose**: Client or colleague endorsements with attribution

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | string | auto | Sanity document ID |
| `quote` | text | yes | Testimonial text (max 500 chars) |
| `authorName` | string | yes | Author full name |
| `authorRole` | string | yes | Author job title |
| `authorCompany` | string | no | Author company |
| `authorAvatar` | image | no | Author photo |
| `project` | reference | no | Related project (optional) |
| `featured` | boolean | no | Show on homepage (default: false) |
| `order` | number | no | Display order |

**Relationships**:
- `project` → Project (many-to-one, optional)

**Validation Rules**:
- `quote` must be unique (prevent duplicates)
- `authorName` required for attribution
- `featured` testimonials limited to 3-5

---

## Data Flow: AI Request Lifecycle

```
┌─────────────┐
│   User      │
│  sends      │
│  message    │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────┐
│  POST /api/ai/chat              │
│  - message                      │
│  - mode (Business/Technical)    │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────────────────────────┐
│  Fetch AI Context from Sanity   │
│  - businessSummary              │
│  - technicalSummary             │
│  - notableProjects              │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────────────────────────┐
│  Build System Prompt            │
│  - Inject context               │
│  - Set mode tone                │
│  - Add constraints              │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────────────────────────┐
│  Call Gemini API                │
│  - gemini-1.5-pro               │
│  - system instruction           │
│  - user message                 │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────────────────────────┐
│  Stream Response to Client      │
│  - Server-Sent Events           │
│  - Progressive rendering        │
└─────────────────────────────────┘
```

---

## TypeScript Type Definitions

**Output Location**: `src/types/`

```typescript
// src/types/portfolio.ts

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
  technology: string;
  category: string;
  icon?: Image;
}

export interface ImpactMetric {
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
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate';
}

export interface NotableProject {
  title: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year?: number;
}

export interface Skill {
  _id: string;
  name: string;
  category: string;
  proficiencyLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  yearsUsed?: number;
  icon?: Image;
  order?: number;
}

export interface Testimonial {
  _id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  authorCompany?: string;
  authorAvatar?: Image;
  project?: Project;
  featured?: boolean;
  order?: number;
}
```

---

## Sanity GROQ Queries

**Common Queries for Data Fetching**:

```groq
// Fetch all featured projects for carousel
*[_type == "project" && featured == true] | order(order asc) {
  _id,
  title,
  slug,
  thumbnail,
  shortDescription,
  "caseStudy": caseStudy->,
  "aiContext": aiContext->,
  tags
}

// Fetch single project by slug
*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  thumbnail,
  "caseStudy": caseStudy->,
  "aiContext": aiContext->
}

// Fetch AI context for a project
*[_type == "aiContext" && _id == $contextId][0] {
  businessSummary,
  technicalSummary,
  yearsExperience,
  specializations,
  notableProjects
}

// Fetch all skills grouped by category
*[_type == "skill"] | order(category, order asc) {
  name,
  category,
  proficiencyLevel,
  yearsUsed
}

// Fetch featured testimonials
*[_type == "testimonial" && featured == true] | order(order asc) {
  quote,
  authorName,
  authorRole,
  authorCompany,
  "project": project->
}
```

---

## Next Steps

1. ✅ Data model complete
2. Create Sanity schemas in `contracts/sanity-schemas/`
3. Define API route contracts in `contracts/api-routes.md`
4. Write quickstart.md for onboarding
