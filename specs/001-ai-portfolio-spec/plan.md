# Implementation Plan: AI-Powered Portfolio

**Branch**: `001-ai-portfolio-spec` | **Date**: 2026-02-23 | **Spec**: [specs/001-ai-portfolio-spec/spec.md](../spec.md)
**Input**: Feature specification from `/specs/001-ai-portfolio-spec/spec.md`

## Summary

Build an AI-powered developer portfolio featuring a 3D carousel homepage and an AI Personality assistant with Business/Technical modes. The system uses Next.js 15 App Router for the frontend, Sanity CMS for content management, and Gemini API for AI responses with contextual injection from CMS data.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)
**Primary Dependencies**: Next.js 15, React 19, Tailwind CSS, Framer Motion, @google/generative-ai, @sanity/client
**Storage**: Sanity CMS (hosted), Vercel Blob (optional for assets)
**Testing**: Jest, React Testing Library, Playwright (E2E)
**Target Platform**: Web (desktop, tablet, mobile)
**Project Type**: Single Next.js web application
**Performance Goals**: LCP <2.5s, FID <100ms, CLS <0.1, AI response streaming starts <500ms
**Constraints**: All API keys server-side only, mobile-first responsive design, streaming AI responses
**Scale/Scope**: Portfolio site (5-10 projects, 20-30 case studies, unlimited AI conversations)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Compliance | Notes |
|-----------|------------|-------|
| I. Design System | ✅ PASS | White base, neon pink/purple accents, centered layouts |
| II. Technical Stack | ✅ PASS | Next.js 15, TypeScript, Tailwind, Framer Motion, Sanity, Gemini API |
| III. Code Quality | ✅ PASS | Strict TypeScript, modular components, documented |
| IV. Security | ✅ PASS | Server-side API keys only, environment variables |
| V. Performance | ✅ PASS | Core Web Vitals targets, image optimization, code splitting |
| VI. CMS & AI | ✅ PASS | Sanity-driven content, Business/Technical modes, structured case studies |

**GATE STATUS**: ✅ ALL PASS - Proceed to Phase 0

## Project Structure

### Documentation (this feature)

```text
specs/001-ai-portfolio-spec/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   ├── api-routes.md    # API endpoint contracts
│   └── sanity-schemas/  # Sanity schema definitions
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
rafay-portfolio/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage (carousel)
│   │   ├── ai-personality/     # AI Personality page
│   │   ├── projects/           # Case study pages
│   │   └── api/                # API routes
│   │       └── ai/             # AI endpoints
│   ├── components/
│   │   ├── carousel/           # 3D carousel components
│   │   ├── ai-chat/            # AI chat UI components
│   │   ├── case-study/         # Case study components
│   │   └── ui/                 # Shared UI components
│   ├── lib/
│   │   ├── sanity/             # Sanity client utilities
│   │   ├── gemini/             # Gemini API utilities
│   │   └── utils.ts            # Helper functions
│   ├── hooks/                  # Custom React hooks
│   ├── types/                  # TypeScript type definitions
│   └── styles/                 # Global styles
├── sanity/
│   ├── schemas/                # Sanity schema definitions
│   ├── lib/                    # Sanity utilities
│   └── env.ts                  # Sanity environment config
├── public/                     # Static assets
├── tests/
│   ├── components/             # Component tests
│   ├── e2e/                    # Playwright E2E tests
│   └── api/                    # API route tests
├── .env.local.example          # Environment variable template
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration
└── package.json
```

**Structure Decision**: Single Next.js application with App Router. Sanity CMS runs as separate process during development, connects via API. Structure follows constitution-mandated folder organization.

## Complexity Tracking

All constitution principles pass without violations. No complexity justification needed.

---

## Phase 0: Research & Technology Decisions

### Research Tasks Completed

1. **Gemini API Best Practices**
   - Decision: Use `@google/generative-ai` SDK v0.21.0+
   - Rationale: Official Google SDK, streaming support, type-safe
   - Alternatives: Direct REST API (rejected: more boilerplate)

2. **3D Carousel Implementation Pattern**
   - Decision: CSS 3D transforms with Framer Motion
   - Rationale: Smooth 60fps animations, declarative API
   - Alternatives: Three.js (rejected: overkill for card carousel)

3. **Sanity CMS Schema Design**
   - Decision: Modular schemas (project, caseStudy, aiContext, skill, testimonial)
   - Rationale: Flexible content modeling, matches spec entities
   - Alternatives: Single monolithic schema (rejected: inflexible)

4. **AI Context Injection Strategy**
   - Decision: Fetch from Sanity → Build system prompt → Call Gemini
   - Rationale: Separation of concerns, CMS-driven context
   - Alternatives: Hardcoded prompts (rejected: not CMS-configurable)

5. **Streaming Response Pattern**
   - Decision: Server-Sent Events (SSE) via Next.js Route Handlers
   - Rationale: Native browser support, simple implementation
   - Alternatives: WebSocket (rejected: unnecessary complexity)

**Output**: See [research.md](./research.md) for detailed findings.

---

## Phase 1: Design & Contracts

### Data Model

**Output**: [data-model.md](./data-model.md)

Key entities from spec with fields and relationships:
- Project (title, slug, thumbnail, caseStudy, aiContext)
- Case Study (problem, architecture, techStack, impact)
- AI Context (businessSummary, technicalSummary, skills, experience)
- Skill (name, level, category)
- Testimonial (author, role, company, quote)

### API Contracts

**Output**: [contracts/](./contracts/)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/ai/chat` | POST | Send message to AI, receive streamed response |
| `/api/ai/context` | GET | Fetch AI context from Sanity (internal) |
| `/api/projects` | GET | List all projects (optional caching layer) |
| `/api/revalidate` | POST | Trigger ISR revalidation (webhook) |

### Sanity Schemas

**Output**: [contracts/sanity-schemas/](./contracts/sanity-schemas/)

Schemas to implement:
- `project.ts` - Project with case study reference
- `caseStudy.ts` - Structured case study content
- `aiContext.ts` - AI personality context data
- `skill.ts` - Skills with categories
- `testimonial.ts` - Client testimonials

### Quick Start Guide

**Output**: [quickstart.md](./quickstart.md)

Steps include:
1. Clone repository
2. Install dependencies
3. Set up Sanity project
4. Deploy schemas
5. Configure environment variables
6. Run development server

---

## Phased Implementation Plan

### Phase 1 – Project Initialization

**Objectives**:
- Initialize Next.js 15 project with TypeScript
- Configure Tailwind CSS with custom theme
- Set up ESLint, Prettier, and Git hooks
- Create base folder structure per constitution

**Key Steps**:
1. `npx create-next-app@latest` with TypeScript, App Router
2. Configure Tailwind with neon pink/purple colors
3. Set up absolute imports (`@/` alias)
4. Create folder structure (src/app, src/components, etc.)
5. Add ESLint config with strict TypeScript rules

**Risks**:
- Next.js 15 breaking changes from v14 → Check migration guide
- Tailwind config conflicts → Use default config as base

**Validation Checklist**:
- [ ] `npm run dev` starts without errors
- [ ] TypeScript compiles with zero errors
- [ ] Tailwind colors available in components
- [ ] Folder structure matches plan

**Credentials Required**: None

---

### Phase 2 – Sanity CMS Setup

**Objectives**:
- Create Sanity project and configure dataset
- Define and deploy schemas
- Seed initial content structure
- Set up local Sanity Studio for development

**Key Steps**:
1. `npm create sanity@latest` or use existing project
2. Define schemas (project, caseStudy, aiContext, skill, testimonial)
3. Deploy schemas to Sanity
4. Configure `@sanity/client` in `src/lib/sanity/`
5. Create content fetching utilities
6. Seed sample project data

**Risks**:
- Schema changes require migration → Version schemas carefully
- CORS issues in development → Configure allowed origins

**Validation Checklist**:
- [ ] Sanity Studio loads locally
- [ ] Can create/edit projects in Studio
- [ ] Fetch data from Sanity in Next.js app
- [ ] All schemas deployed successfully

**Credentials Required**:
- **Sanity Project ID** (Phase 2)
- **Sanity Dataset Name** (Phase 2)
- **Sanity API Token** (Phase 2, for writes)

---

### Phase 3 – Global Design System

**Objectives**:
- Implement white base theme with neon accents
- Create reusable UI components (Button, Card, Typography)
- Set up global styles and CSS variables
- Implement subtle glow effects

**Key Steps**:
1. Define CSS variables for colors in `:root`
2. Create `Button` component with variants
3. Create `Card` component with glow effect
4. Set up typography scale (h1-h6, body)
5. Implement centered container component
6. Add subtle glow utilities to Tailwind config

**Risks**:
- Overdesign with glow effects → Use sparingly, test with users
- Color contrast issues → Verify WCAG AA compliance

**Validation Checklist**:
- [ ] All components use design tokens
- [ ] Neon colors match spec (#FF00FF, #BF00FF)
- [ ] Glow effects subtle, not overwhelming
- [ ] Typography hierarchy clear

**Credentials Required**: None

---

### Phase 4 – 3D Carousel

**Objectives**:
- Build 5-card carousel (2 left, 1 center large, 2 right)
- Implement smooth navigation with Framer Motion
- Add click/swipe interactions
- Ensure mobile responsiveness

**Key Steps**:
1. Create `Carousel` component with state management
2. Implement 3D transform styles for card positioning
3. Add Framer Motion animations for transitions
4. Create navigation arrows with click handlers
5. Add swipe gesture support (touch devices)
6. Implement responsive breakpoints (mobile: single card)
7. Connect carousel cards to project data from Sanity

**Risks**:
- Performance issues on low-end devices → Use `will-change` sparingly
- Complex state management → Keep carousel state simple

**Validation Checklist**:
- [ ] 5 cards visible on desktop (2L, 1C, 2R)
- [ ] Center card enlarged
- [ ] Smooth transitions on navigation
- [ ] Mobile collapses to single-card swipe
- [ ] Click on center card navigates to case study

**Credentials Required**: None

---

### Phase 5 – AI Personality Backend

**Objectives**:
- Set up Gemini API integration
- Create server-side API route for AI chat
- Implement streaming response handling
- Add error handling and fallbacks

**Key Steps**:
1. Install `@google/generative-ai`
2. Create `src/lib/gemini/client.ts` with initialization
3. Create `/api/ai/chat` POST route handler
4. Implement streaming with `ReadableStream`
5. Add system prompt structure (Business/Technical modes)
6. Implement error handling with graceful fallbacks
7. Add rate limiting (optional, via Vercel or custom)

**Risks**:
- API key exposure → Double-check server-side only
- Streaming complexity → Test thoroughly with Playwright

**Validation Checklist**:
- [ ] API route accepts POST with message
- [ ] Gemini API called server-side only
- [ -] Responses stream progressively
- [ ] Errors return user-friendly messages
- [ ] Mode parameter switches system prompt

**Credentials Required**:
- **Gemini API Key** (Phase 5)

---

### Phase 6 – AI Personality Frontend

**Objectives**:
- Build chat UI with message history
- Implement Business/Technical mode toggle
- Add streaming response display
- Handle loading states and errors

**Key Steps**:
1. Create `ChatInterface` component
2. Add mode toggle (Business/Technical)
3. Implement message input with submit handler
4. Display message history (user + AI)
5. Handle streaming response rendering
6. Add loading indicators
7. Implement error state display

**Risks**:
- Complex state management → Use React hooks carefully
- Streaming UI jank → Buffer chunks for smooth display

**Validation Checklist**:
- [ ] Mode toggle switches between Business/Technical
- [ ] Messages display in chat bubble format
- [ ] AI responses stream word-by-word
- [ ] Loading state visible during generation
- [ ] Errors displayed with retry option

**Credentials Required**: None (uses backend from Phase 5)

---

### Phase 7 – Context Injection from Sanity

**Objectives**:
- Fetch AI context from Sanity before API calls
- Build dynamic system prompts from CMS data
- Inject context into Gemini requests
- Make context CMS-configurable

**Key Steps**:
1. Create `getAIContext()` utility in `src/lib/sanity/`
2. Define context structure in Sanity schema
3. Fetch context in `/api/ai/chat` before Gemini call
4. Build system prompt with injected context
5. Pass context to Gemini as system instruction
6. Test context changes reflect in AI responses

**Risks**:
- Slow context fetching → Cache context, use ISR
- Context size limits → Summarize if needed

**Validation Checklist**:
- [ ] Context fetched from Sanity on each request
- [ ] Context injected into system prompt
- [ ] AI responses reference actual project data
- [ ] Context changes in CMS reflect immediately

**Credentials Required**: Already configured (Phase 2)

---

### Phase 8 – Performance Optimization & Security

**Objectives**:
- Optimize Core Web Vitals
- Implement image optimization
- Add security headers
- Configure CORS policies

**Key Steps**:
1. Run Lighthouse audit, identify bottlenecks
2. Implement `next/image` for all images
3. Add code splitting for large components
4. Configure security headers in `next.config.ts`
5. Set up CORS for API routes
6. Add Content Security Policy (CSP)
7. Test with security scanners

**Risks**:
- Over-optimization → Measure before/after
- CSP breaking functionality → Test thoroughly

**Validation Checklist**:
- [ ] LCP <2.5s
- [ ] FID <100ms
- [ ] CLS <0.1
- [ ] All images optimized
- [ ] Security headers present
- [ ] CORS configured correctly

**Credentials Required**: None

---

### Phase 9 – Deployment (Vercel)

**Objectives**:
- Deploy to Vercel
- Configure environment variables
- Set up preview deployments
- Configure production domain

**Key Steps**:
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Configure production domain (DNS)
5. Test preview deployments for PRs
6. Deploy to production
7. Set up monitoring (Vercel Analytics)

**Risks**:
- Environment variable misconfiguration → Test in preview first
- DNS propagation delays → Plan ahead

**Validation Checklist**:
- [ ] Preview deployments work for PRs
- [ ] Production deployment successful
- [ ] All environment variables configured
- [ ] Site accessible at production domain
- [ ] Analytics tracking enabled

**Credentials Required**:
- **Vercel Token** (optional, for CLI deployments)

---

## Credentials Summary by Phase

| Phase | Credential | Purpose |
|-------|------------|---------|
| Phase 2 | Sanity Project ID | CMS backend connection |
| Phase 2 | Sanity Dataset Name | Content storage |
| Phase 2 | Sanity API Token | CMS write access (schema deployment) |
| Phase 5 | Gemini API Key | AI Personality responses |
| Phase 9 | Vercel Token (optional) | Automated deployments |

**⚠️ MISSING CREDENTIALS**: None - All credentials documented with acquisition steps in spec.md

---

## Environment Variables

Create `.env.local` file:

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token

# Gemini API
GEMINI_API_KEY=your_api_key

# Optional: Vercel
VERCEL_TOKEN=your_vercel_token
```

**Security Notes**:
- `NEXT_PUBLIC_` prefixed variables are exposed to client (Sanity project ID is safe)
- `GEMINI_API_KEY` and `SANITY_API_TOKEN` must NEVER be prefixed with `NEXT_PUBLIC_`
- Add `.env.local` to `.gitignore`
- Commit `.env.local.example` with placeholder values

---

## Next Steps

1. **Review this plan** - Confirm all phases align with requirements
2. **Run `/sp.tasks`** - Generate detailed implementation tasks
3. **Begin Phase 1** - Project initialization

**Plan Status**: ✅ Ready for task breakdown
