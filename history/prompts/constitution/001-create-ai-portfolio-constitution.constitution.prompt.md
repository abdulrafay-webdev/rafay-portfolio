---
id: 001
title: Create AI Portfolio Constitution
stage: constitution
date: 2026-02-23
surface: agent
model: qwen-code
feature: none
branch: main
user: unknown
command: /sp.constitution
labels: ["constitution", "portfolio", "nextjs", "ai-engineering"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

/sp.constitution

You are acting as a senior AI systems architect.

We are building a futuristic AI-powered developer portfolio for Abdul Rafay.

Core Objectives:
- Position Abdul Rafay as an AI-focused Full Stack Engineer.
- Attract freelance clients (all types).
- Target AI Engineer roles as main career goal.
- Showcase real system architecture thinking.

Design Principles:
- White base theme with neon pink and neon purple accents.
- Minimalistic but futuristic.
- Clean typography.
- Centered layout with max-width container.
- Subtle glow effects (no overdesign).

Technical Principles:
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Sanity CMS for dynamic content
- OpenAI API for AI Personality section
- Secure API key handling (server-side only)
- Scalable folder structure
- Production-level code quality

Feature Requirements:
- 3D carousel (5 visible cards: 2 left, 1 center large, 2 right)
- AI Personality page with Business Mode & Technical Mode
- CMS-driven contextual AI responses
- Case study structure (Problem, Architecture, Tech Stack, Impact)

Before proceeding:
If any credentials are required (Sanity project ID, dataset, OpenAI API key, Vercel token, etc.), explicitly ask for them and explain where to obtain them.

## Response snapshot

Created initial constitution (v1.0.0) with 6 core principles: Design System, Technical Stack, Code Quality & Testing, Security & Secrets Management, Performance & Scalability, and CMS & AI Integration. Added sections for Additional Constraints, Development Workflow, and Governance. All templates validated as compatible.

## Outcome

- ✅ Impact: Established project constitution with 6 principles covering design, technical stack, code quality, security, performance, and CMS integration. Version 1.0.0 ratified.
- 🧪 Tests: none
- 📁 Files: .specify/memory/constitution.md created
- 🔁 Next prompts: Build feature specification with /sp.specify, Create implementation plan with /sp.plan
- 🧠 Reflection: Constitution provides clear guardrails for AI portfolio development. Security principle critical for API key handling.

## Evaluation notes (flywheel)

- Failure modes observed: Bash script unavailable for PHR creation; used agent-native fallback successfully.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): /sp.constitution
- Next experiment (smallest change to try): Test /sp.specify command to generate feature specification based on constitution.
