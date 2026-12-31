# Tasks: AI-Powered Portfolio

**Input**: Design documents from `/specs/001-ai-portfolio-spec/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL - not explicitly requested in feature specification. Focus on implementation tasks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/`, `sanity/` at repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize Next.js 15 project with TypeScript and App Router: `npx create-next-app@latest . --typescript --app --eslint`
- [x] T002 [P] Install core dependencies: `npm install framer-motion @google/generative-ai @sanity/client @sanity/image-url`
- [x] T003 [P] Install dev dependencies: `npm install -D @types/node @types/react @types/react-dom typescript eslint prettier`
- [x] T004 [P] Configure absolute imports in `tsconfig.json`: set `@/*` to `./src/*`
- [x] T005 Create base folder structure: `src/app/`, `src/components/`, `src/lib/`, `src/hooks/`, `src/types/`, `src/styles/`, `sanity/schemas/`, `public/`, `tests/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 [P] Configure Tailwind CSS in `tailwind.config.ts`: add neon pink (#FF00FF) and neon purple (#BF00FF) colors to theme
- [ ] T007 [P] Create global styles in `src/styles/globals.css`: define CSS variables for colors, base typography
- [ ] T008 [P] Set up environment variables: create `.env.local` with Sanity and Gemini credentials, add `.env.local.example`
- [ ] T009 [P] Create Sanity configuration in `sanity/sanity.config.ts`: configure projectId, dataset, schema types
- [ ] T010 [P] Create Sanity schemas index in `sanity/schemas/index.ts`: export all schema types
- [ ] T011 [P] Create Sanity client utility in `src/lib/sanity/client.ts`: initialize `@sanity/client` with config
- [ ] T012 [P] Create Gemini client utility in `src/lib/gemini/client.ts`: initialize `GoogleGenerativeAI` with API key
- [ ] T013 [P] Create TypeScript types in `src/types/portfolio.ts`: define Project, CaseStudy, AIContext, Skill, Testimonial interfaces
- [ ] T014 Configure ESLint with strict TypeScript rules in `.eslintrc.json`: enable `noImplicitAny`, `strictNullChecks`
- [ ] T015 [P] Create root layout in `src/app/layout.tsx`: set up metadata, fonts, global styles
- [ ] T016 [P] Create utility functions in `src/lib/utils.ts`: helper functions for classNames, formatting

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Portfolio Homepage with 3D Carousel (Priority: P1) 🎯 MVP

**Goal**: Build impressive homepage with 5-card 3D carousel showcasing projects

**Independent Test**: Can be fully tested by navigating to homepage and verifying carousel displays 5 cards (2 left, 1 center large, 2 right) with smooth transitions

### Implementation for User Story 1

- [ ] T017 [P] [US1] Create Card component in `src/components/carousel/Card.tsx`: display project thumbnail, title, short description
- [ ] T018 [P] [US1] Create carousel utilities in `src/components/carousel/utils.ts`: calculate card positions, transforms for 5-card layout
- [ ] T019 [US1] Create Carousel component in `src/components/carousel/Carousel.tsx`: manage active index, handle navigation, apply 3D transforms
- [ ] T020 [P] [US1] Add Framer Motion animations in `src/components/carousel/Carousel.tsx`: animate card transitions, center card emphasis
- [ ] T021 [US1] Create navigation arrows in `src/components/carousel/NavigationArrows.tsx`: left/right buttons with click handlers
- [ ] T022 [US1] Add swipe gesture support in `src/components/carousel/Carousel.tsx`: touch events for mobile navigation
- [ ] T023 [US1] Implement responsive breakpoints in `src/components/carousel/Carousel.tsx`: mobile (1 card), tablet (3 cards), desktop (5 cards)
- [ ] T024 [P] [US1] Create GROQ queries in `src/lib/sanity/queries.ts`: `getFeaturedProjects()`, `getProjectBySlug()`
- [ ] T025 [US1] Connect carousel to Sanity data in `src/app/page.tsx`: fetch featured projects, pass to Carousel component
- [ ] T026 [US1] Add card click navigation in `src/components/carousel/Card.tsx`: navigate to `/projects/[slug]` on center card click
- [ ] T027 [US1] Implement loading state in `src/app/page.tsx`: skeleton loader while projects fetch
- [ ] T028 [US1] Add error handling in `src/app/page.tsx`: display fallback message if Sanity unavailable

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Interact with AI Personality Assistant (Priority: P2)

**Goal**: Build AI chat interface with Business/Technical mode toggle and streaming responses

**Independent Test**: Can be fully tested by opening AI Personality page, selecting a mode, asking a question, and receiving contextual response

### Implementation for User Story 2

- [ ] T029 [P] [US2] Create Gemini API types in `src/types/gemini.ts`: define request/response interfaces, mode types
- [ ] T030 [P] [US2] Create system prompt builder in `src/lib/gemini/prompts.ts`: build prompts with business/technical context
- [ ] T031 [US2] Create AI context fetcher in `src/lib/sanity/aiContext.ts`: `getAIContext()` function to fetch from Sanity
- [ ] T032 [US2] Create streaming handler in `src/lib/gemini/stream.ts`: handle `generateContentStream`, yield chunks
- [ ] T033 [US2] Create API route handler in `src/app/api/ai/chat/route.ts`: POST endpoint, validate request, call Gemini
- [ ] T034 [US2] Implement streaming response in `src/app/api/ai/chat/route.ts`: use `ReadableStream` for SSE
- [ ] T035 [US2] Add error handling in `src/app/api/ai/chat/route.ts`: handle API errors, rate limits, fallback messages
- [ ] T036 [P] [US2] Create chat message types in `src/types/chat.ts`: define Message, ChatState interfaces
- [ ] T037 [P] [US2] create ChatContext in `src/hooks/useChat.tsx`: manage message history, streaming state, mode
- [ ] T038 [US2] Create mode toggle component in `src/components/ai-chat/ModeToggle.tsx`: switch between Business/Technical
- [ ] T039 [US2] Create message input in `src/components/ai-chat/MessageInput.tsx`: text input with submit button
- [ ] T040 [US2] Create message list in `src/components/ai-chat/MessageList.tsx`: display user/AI messages with styling
- [ ] T041 [US2] Create ChatInterface component in `src/components/ai-chat/ChatInterface.tsx`: compose all chat components
- [ ] T042 [US2] Implement streaming display in `src/components/ai-chat/MessageList.tsx`: render AI response word-by-word
- [ ] T043 [US2] Add loading indicators in `src/components/ai-chat/ChatInterface.tsx`: show typing animation during generation
- [ ] T044 [US2] Create AI Personality page in `src/app/ai-personality/page.tsx`: compose ChatInterface with header
- [ ] T045 [US2] Add error state display in `src/components/ai-chat/ChatInterface.tsx`: show retry option on failures

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Explore Case Studies with Structured Format (Priority: P3)

**Goal**: Build case study pages with Problem → Architecture → Tech Stack → Impact structure

**Independent Test**: Can be fully tested by navigating to any case study and verifying all four sections are present

### Implementation for User Story 3

- [ ] T046 [P] [US3] Create case study types in `src/types/caseStudy.ts`: extend Portfolio types with section-specific fields
- [ ] T047 [P] [US3] Create Portable Text serializer in `src/lib/sanity/portableText.tsx`: render Sanity rich text
- [ ] T048 [US3] Create CaseStudy component in `src/components/case-study/CaseStudy.tsx`: render all four sections
- [ ] T049 [US3] Create Problem section in `src/components/case-study/ProblemSection.tsx`: render problem statement
- [ ] T050 [US3] Create Architecture section in `src/components/case-study/ArchitectureSection.tsx`: render description + diagram
- [ ] T051 [US3] Create TechStack section in `src/components/case-study/TechStackSection.tsx`: display technology cards by category
- [ ] T052 [US3] Create Impact section in `src/components/case-study/ImpactSection.tsx`: display metrics with icons
- [ ] T053 [US3] Create dynamic route in `src/app/projects/[slug]/page.tsx`: fetch project by slug, render CaseStudy
- [ ] T054 [US3] Add loading state in `src/app/projects/[slug]/page.tsx`: skeleton while case study fetches
- [ ] T055 [US3] Add error handling in `src/app/projects/[slug]/page.tsx`: 404 for missing projects, fallback message
- [ ] T056 [US3] Implement navigation in `src/components/case-study/CaseStudy.tsx`: previous/next project links
- [ ] T057 [US3] Add responsive layout in `src/components/case-study/CaseStudy.tsx`: mobile-friendly sections
- [ ] T058 [P] [US3] Create projects listing page in `src/app/projects/page.tsx`: optional grid of all projects

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T059 [P] Add image optimization: convert all images to use `next/image` with proper sizing
- [ ] T060 [P] Add SEO metadata in `src/app/layout.tsx` and page files: title, description, Open Graph tags
- [ ] T061 [P] Implement ISR revalidation in `src/lib/sanity/client.ts`: add `next: { revalidate: 3600 }` to queries
- [ ] T062 Create revalidation webhook in `src/app/api/revalidate/route.ts`: handle Sanity webhook, purge cache
- [ ] T063 [P] Add security headers in `next.config.ts`: CSP, X-Frame-Options, HSTS
- [ ] T064 [P] Configure CORS in `next.config.ts`: set allowed origins for API routes
- [ ] T065 Run Lighthouse audit: identify performance bottlenecks, fix issues
- [ ] T066 [P] Add Vercel Analytics: wrap layout with analytics component
- [ ] T067 Create robots.txt in `public/robots.txt`: configure crawl rules
- [ ] T068 Create sitemap in `src/app/sitemap.ts`: generate dynamic sitemap from Sanity projects
- [ ] T069 [P] Add 404 page in `src/app/not-found.tsx`: custom error page with navigation
- [ ] T070 [P] Add 500 page in `src/app/error.tsx`: custom error boundary
- [ ] T071 Update documentation: README.md with setup instructions, features list
- [ ] T072 Code cleanup: remove unused imports, fix ESLint warnings, format with Prettier

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational - implements homepage carousel
- **User Story 2 (Phase 4)**: Depends on Foundational - implements AI chat (can run parallel to US1)
- **User Story 3 (Phase 5)**: Depends on Foundational - implements case studies (can run parallel to US1, US2)
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Phase 2 - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Phase 2 - Independent of carousel and case studies
- **User Story 3 (P3)**: Can start after Phase 2 - Independent of carousel and AI chat

### Within Each User Story

- Models/types before services
- Services before components
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- **Phase 1**: All tasks T002-T005 marked [P] can run in parallel
- **Phase 2**: All tasks T006-T013, T015-T016 marked [P] can run in parallel
- **After Phase 2**: All three user stories can proceed in parallel with separate developers
- **Within US1**: T017, T018, T024 can run in parallel (different files)
- **Within US2**: T029, T030, T036, T037 can run in parallel (different files)
- **Within US3**: T046, T047, T058 can run in parallel (different files)
- **Phase 6**: All tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch carousel component creation in parallel:
Task: "T017 [P] [US1] Create Card component in src/components/carousel/Card.tsx"
Task: "T018 [P] [US1] Create carousel utilities in src/components/carousel/utils.ts"
Task: "T024 [P] [US1] Create GROQ queries in src/lib/sanity/queries.ts"
```

---

## Parallel Example: User Story 2

```bash
# Launch AI chat foundation in parallel:
Task: "T029 [P] [US2] Create Gemini API types in src/types/gemini.ts"
Task: "T030 [P] [US2] Create system prompt builder in src/lib/gemini/prompts.ts"
Task: "T036 [P] [US2] Create chat message types in src/types/chat.ts"
Task: "T037 [P] [US2] Create ChatContext in src/hooks/useChat.tsx"
```

---

## Parallel Example: User Story 3

```bash
# Launch case study foundation in parallel:
Task: "T046 [P] [US3] Create case study types in src/types/caseStudy.ts"
Task: "T047 [P] [US3] Create Portable Text serializer in src/lib/sanity/portableText.tsx"
Task: "T058 [P] [US3] Create projects listing page in src/app/projects/page.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T005)
2. Complete Phase 2: Foundational (T006-T016)
3. Complete Phase 3: User Story 1 (T017-T028)
4. **STOP and VALIDATE**: Test homepage carousel independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Homepage carousel works → Deploy/Demo (MVP!)
3. Add User Story 2 → AI chat works → Deploy/Demo
4. Add User Story 3 → Case studies work → Deploy/Demo
5. Complete Phase 6: Polish → Production-ready

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Phase 2 is done:
   - Developer A: User Story 1 (carousel)
   - Developer B: User Story 2 (AI chat)
   - Developer C: User Story 3 (case studies)
3. Stories complete and integrate independently
4. Team reconvenes for Phase 6: Polish

---

## Task Summary

| Phase | Description | Task Count |
|-------|-------------|------------|
| Phase 1 | Setup | 5 tasks |
| Phase 2 | Foundational | 11 tasks |
| Phase 3 | User Story 1 (Carousel) | 12 tasks |
| Phase 4 | User Story 2 (AI Chat) | 17 tasks |
| Phase 5 | User Story 3 (Case Studies) | 13 tasks |
| Phase 6 | Polish | 14 tasks |
| **Total** | **All phases** | **72 tasks** |

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Credentials already configured in `.env.local`

---

## Credentials Status

✅ **All credentials configured**:
- `GEMINI_API_KEY` - Configured in `.env.local`
- `NEXT_PUBLIC_SANITY_PROJECT_ID` - Configured in `.env.local`
- `NEXT_PUBLIC_SANITY_DATASET` - Configured in `.env.local`
- `SANITY_API_TOKEN` - Configured in `.env.local`

**Ready to begin implementation.**
