<!--
SYNC IMPACT REPORT
==================
Version change: 0.0.0 → 1.0.0 (Initial)
Modified principles: None (initial creation)
Added sections:
  - I. Design System
  - II. Technical Stack
  - III. Code Quality & Testing
  - IV. Security & Secrets Management
  - V. Performance & Scalability
  - VI. CMS & AI Integration
  - Additional Constraints
  - Development Workflow
  - Governance
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ (no changes needed - generic)
  - .specify/templates/spec-template.md ✅ (no changes needed - generic)
  - .specify/templates/tasks-template.md ✅ (no changes needed - generic)
Follow-up TODOs: None
-->

# Abdul Rafay AI Portfolio Constitution

## Core Principles

### I. Design System
White base theme with neon pink (#FF00FF) and neon purple (#BF00FF) accents. Minimalistic but futuristic aesthetic with clean typography. All layouts must use centered containers with max-width constraints. Subtle glow effects are permitted but overdesign is prohibited. Every visual element must reinforce the AI-focused, forward-thinking brand identity.

**Rationale:** Consistent visual language positions the portfolio as premium and tech-forward, attracting high-quality freelance clients and AI engineering opportunities.

### II. Technical Stack
Next.js 15 with App Router is mandatory. TypeScript required for all code. Tailwind CSS for styling. Framer Motion for animations. Sanity CMS for dynamic content management. Gemini API (Google AI Studio) for AI Personality features. All dependencies must be production-ready with active maintenance.

**Rationale:** Modern, type-safe stack ensures scalability, maintainability, and demonstrates cutting-edge development practices expected of AI engineers.

### III. Code Quality & Testing
Production-level code quality is non-negotiable. All components must be modular, reusable, and documented. Scalable folder structure following Next.js best practices. Code must pass strict TypeScript linting. No `any` types without explicit justification. Functions must be pure where possible.

**Rationale:** Clean, maintainable code demonstrates professional engineering discipline and enables rapid iteration on portfolio features.

### IV. Security & Secrets Management
API keys (Gemini, Sanity, Vercel) must NEVER be exposed client-side. All secrets must be handled server-side only. Environment variables required for all configuration. No hardcoded credentials. Secure API routes for all sensitive operations. CORS policies must be explicitly configured.

**Rationale:** Security breaches destroy trust. Proper secrets management demonstrates enterprise-level security awareness critical for AI engineering roles.

### V. Performance & Scalability
Core Web Vitals must meet Google's "good" thresholds (LCP <2.5s, FID <100ms, CLS <0.1). Images must be optimized with next/image. Code splitting required for large components. Server components preferred over client components. API responses must be cached where appropriate.

**Rationale:** Fast, responsive portfolios convert visitors into opportunities. Performance optimization demonstrates systems thinking and user-centric engineering.

### VI. CMS & AI Integration
Sanity CMS drives all dynamic content (case studies, testimonials, projects). AI Personality feature must support Business Mode and Technical Mode toggles. Contextual AI responses must be CMS-configurable. Case studies must follow Problem → Architecture → Tech Stack → Impact structure.

**Rationale:** CMS-driven content enables rapid updates without code changes. AI integration showcases practical AI engineering skills and creates memorable user experiences.

## Additional Constraints

**3D Carousel Requirement:** Homepage must feature 5-card carousel (2 left, 1 center large, 2 right). Center card must be visually prominent. Smooth transitions mandatory.

**Folder Structure:** Scalable organization required:
- `src/app/` - Next.js App Router pages
- `src/components/` - Reusable UI components
- `src/lib/` - Utilities and helpers
- `src/hooks/` - Custom React hooks
- `src/types/` - TypeScript type definitions
- `sanity/` - Sanity CMS schemas and configuration

**Typography:** Clean, readable fonts only. Maximum 2 font families. Hierarchy must be clear and consistent.

## Development Workflow

**Branch Naming:** `[###-feature-name]` format (e.g., `001-homepage-carousel`).

**Commit Messages:** Conventional Commits format (feat:, fix:, docs:, chore:, refactor:).

**Code Review:** All PRs require constitution compliance check. Reviewers must verify:
- No hardcoded secrets
- TypeScript strict mode compliance
- Responsive design tested
- Performance budgets met

**Deployment:** Vercel for hosting. Preview deployments for all PRs. Production deployments require manual approval.

## Governance

This constitution supersedes all other development practices. Amendments require:
1. Documented rationale for the change
2. Impact analysis on existing features
3. Migration plan if breaking changes
4. Version bump following semantic versioning

**Versioning Policy:**
- MAJOR: Backward-incompatible principle removals or redefinitions
- MINOR: New principles added or existing principles expanded
- PATCH: Clarifications, wording improvements, typo fixes

**Compliance Review:** All PRs must be verified against constitution principles. Non-compliance requires explicit justification in PR description.

**Version**: 1.0.0 | **Ratified**: 2026-02-23 | **Last Amended**: 2026-02-23
