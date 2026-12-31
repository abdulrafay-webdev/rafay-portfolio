# Research: AI-Powered Portfolio Technology Decisions

**Feature**: 001-ai-portfolio-spec  
**Created**: 2026-02-23  
**Purpose**: Resolve all NEEDS CLARIFICATION items from Technical Context and establish technology decisions

---

## Decision 1: Gemini API SDK and Integration Pattern

**Decision**: Use `@google/generative-ai` SDK (v0.21.0+) with server-side Route Handlers

**Rationale**:
- Official Google SDK with full TypeScript support
- Built-in streaming support via async iterators
- Type-safe API with minimal boilerplate
- Active maintenance and documentation

**Alternatives Considered**:
- Direct REST API calls: Rejected due to manual streaming complexity
- Third-party wrappers (e.g., Vercel AI SDK): Considered but official SDK preferred for control

**Implementation Pattern**:
```typescript
// src/lib/gemini/client.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

// src/app/api/ai/chat/route.ts
export async function POST(req: Request) {
  const { message, mode, context } = await req.json();
  
  const systemPrompt = buildSystemPrompt(mode, context);
  const result = await model.generateContentStream([systemPrompt, message]);
  
  // Stream response via ReadableStream
}
```

**Best Practices**:
- Always use environment variables for API key
- Implement retry logic with exponential backoff
- Cache context fetching to reduce latency
- Log errors but never expose API keys

---

## Decision 2: 3D Carousel Implementation

**Decision**: CSS 3D transforms with Framer Motion for animations

**Rationale**:
- 60fps GPU-accelerated animations
- Declarative animation API with Framer Motion
- No heavy 3D library overhead (Three.js = 600KB+)
- Sufficient for card-based carousel use case

**Alternatives Considered**:
- Three.js: Rejected (overkill, large bundle size)
- Swiper.js: Rejected (limited 3D transform options)
- Pure CSS: Rejected (insufficient for complex state management)

**Implementation Pattern**:
```typescript
// src/components/carousel/Carousel.tsx
import { motion } from 'framer-motion';

// Card positions: [-2, -1, 0, 1, 2] with center at 0
// Transform: translateX + scale + rotateY
// Framer Motion handles smooth transitions between positions
```

**Best Practices**:
- Use `will-change: transform` sparingly
- Implement touch gestures for mobile
- Ensure keyboard navigation (a11y)
- Test on low-end devices for performance

---

## Decision 3: Sanity CMS Schema Design

**Decision**: Modular schemas with references and portable text

**Rationale**:
- Flexible content modeling
- Reusable content blocks
- Sanity Studio auto-generates UI
- Supports portable text for rich content

**Schema Structure**:
- `project.ts` - Main project with slug, title, thumbnail, caseStudy reference
- `caseStudy.ts` - Structured content (problem, architecture, techStack, impact)
- `aiContext.ts` - AI personality context (businessSummary, technicalSummary)
- `skill.ts` - Skills with categories and proficiency levels
- `testimonial.ts` - Client endorsements

**Alternatives Considered**:
- Single monolithic schema: Rejected (inflexible, hard to maintain)
- Multiple datasets: Rejected (unnecessary complexity for single portfolio)

**Best Practices**:
- Use slugs for all content (SEO-friendly URLs)
- Implement preview URLs for draft mode
- Version schemas before deployment
- Use Sanity GROQ for efficient queries

---

## Decision 4: AI Context Injection Strategy

**Decision**: Fetch from Sanity → Build system prompt → Call Gemini

**Rationale**:
- Separation of concerns (content vs. logic)
- CMS-driven context (non-developer editable)
- Context can be updated without code changes
- Supports multiple context types (projects, skills, experience)

**Context Structure**:
```typescript
interface AIContext {
  businessSummary: string;    // Client-focused overview
  technicalSummary: string;   // Engineering-focused details
  projects: ProjectSummary[]; // Key project highlights
  skills: string[];           // Core competencies
  experience: string;         // Years, domains, industries
}
```

**Alternatives Considered**:
- Hardcoded prompts: Rejected (not editable, requires deploys)
- Client-side context injection: Rejected (security risk, exposes data)

**Best Practices**:
- Cache context with ISR (revalidate per hour)
- Validate context structure before use
- Implement fallback context if CMS unavailable
- Keep context under token limits (summarize if needed)

---

## Decision 5: Streaming Response Pattern

**Decision**: Server-Sent Events (SSE) via Next.js Route Handlers

**Rationale**:
- Native browser support (no polyfill needed)
- Simple implementation with `ReadableStream`
- Unidirectional (server → client) fits AI streaming use case
- Works with Vercel deployment

**Implementation Pattern**:
```typescript
// src/app/api/ai/chat/route.ts
export async function POST(req: Request) {
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    async start(controller) {
      const result = await model.generateContentStream(prompt);
      
      for await (const chunk of result.stream) {
        controller.enqueue(encoder.encode(chunk.text()));
      }
      
      controller.close();
    }
  });
  
  return new Response(stream, {
    headers: { 'Content-Type': 'text/event-stream' }
  });
}
```

**Alternatives Considered**:
- WebSocket: Rejected (bidirectional, unnecessary complexity)
- Polling: Rejected (high latency, inefficient)
- Vercel AI SDK `streamText()`: Considered but native approach preferred

**Best Practices**:
- Handle connection errors gracefully
- Implement client-side reconnection logic
- Buffer chunks for smooth UI rendering
- Show loading state during generation

---

## Decision 6: Next.js 15 App Router Structure

**Decision**: App Router with Route Handlers and Server Components

**Rationale**:
- Latest Next.js paradigm (future-proof)
- Server Components by default (performance)
- Built-in API routes (Route Handlers)
- Simplified data fetching

**Route Structure**:
```
src/app/
├── layout.tsx          # Root layout with metadata
├── page.tsx            # Homepage (carousel)
├── ai-personality/
│   └── page.tsx        # AI Personality page
├── projects/
│   ├── [slug]/
│   │   └── page.tsx    # Dynamic case study pages
│   └── page.tsx        # Projects listing (optional)
└── api/
    └── ai/
        └── chat/
            └── route.ts # AI chat endpoint
```

**Best Practices**:
- Use Server Components by default
- Client Components only for interactivity (`'use client'`)
- Colocate API routes with feature pages
- Use loading.tsx and error.tsx for UX

---

## Decision 7: TypeScript Strict Mode Configuration

**Decision**: Strict TypeScript with no `any` types allowed

**Rationale**:
- Catches errors at compile time
- Better IDE autocomplete
- Self-documenting code
- Constitution requirement

**tsconfig.json**:
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**Best Practices**:
- Define explicit types for all functions
- Use TypeScript interfaces for data models
- Avoid type assertions unless necessary
- Run `tsc --noEmit` in CI/CD

---

## Decision 8: Testing Strategy

**Decision**: Jest + React Testing Library for unit/integration, Playwright for E2E

**Rationale**:
- Jest: Industry standard for React testing
- React Testing Library: Encourages user-centric tests
- Playwright: Cross-browser E2E testing
- Vercel supports all tools natively

**Test Structure**:
```
tests/
├── components/
│   ├── carousel.test.tsx
│   └── ai-chat.test.tsx
├── api/
│   └── ai-chat.test.ts
└── e2e/
    ├── homepage.spec.ts
    └── ai-personality.spec.ts
```

**Best Practices**:
- Test user scenarios, not implementation
- Mock external APIs (Gemini, Sanity)
- Run tests in CI before deployment
- Aim for 80%+ coverage on critical paths

---

## Summary of Technology Choices

| Domain | Decision | Rationale |
|--------|----------|-----------|
| AI SDK | `@google/generative-ai` | Official, type-safe, streaming |
| Carousel | CSS 3D + Framer Motion | Lightweight, 60fps, declarative |
| CMS | Sanity CMS | Flexible, developer-friendly, hosted |
| Streaming | SSE + ReadableStream | Native, simple, Vercel-compatible |
| Routing | Next.js 15 App Router | Latest, Server Components, future-proof |
| TypeScript | Strict mode | Error prevention, self-documenting |
| Testing | Jest + Playwright | Industry standard, comprehensive |

---

## Next Steps

1. ✅ Research complete - all decisions documented
2. Proceed to Phase 1: Design & Contracts
3. Create data-model.md with entity definitions
4. Generate API contracts in /contracts/
5. Write quickstart.md for onboarding
