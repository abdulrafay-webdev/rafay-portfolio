/**
 * Senior-Level Portfolio Content Import Script
 * 
 * Imports professionally crafted, senior-engineer-level content
 * for AI-powered portfolio.
 * 
 * Usage: node scripts/import-senior-content.js
 */

import { createClient } from '@sanity/client';
import { config } from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from .env.local
config({ path: join(__dirname, '..', '.env.local') });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error('❌ Missing environment variables');
  console.error('Please check .env.local has:');
  console.error('  NEXT_PUBLIC_SANITY_PROJECT_ID=your_id');
  console.error('  SANITY_API_TOKEN=your_token');
  process.exit(1);
}

// Create Sanity client
const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: '2024-01-01',
  useCdn: false,
});

console.log('🚀 Importing Senior-Level Portfolio Content...\n');
console.log(`📊 Project: ${projectId}`);
console.log(`📦 Dataset: ${dataset}\n`);

// Import data (inline to avoid .ts import issues)
const importData = {
  aiContext: {
    _type: 'aiContext',
    businessSummary: "Senior full-stack engineer specializing in AI-powered applications that deliver measurable business outcomes. I architect and build performant, scalable solutions using Next.js 15, TypeScript, and Gemini AI. My expertise spans the entire development lifecycle—from system design to production deployment—ensuring every project achieves optimal performance, maintainability, and user engagement.",
    technicalSummary: "Expert in Next.js 15 App Router architecture with deep specialization in React Server Components, streaming responses, and incremental static regeneration. Proficient in TypeScript strict mode with zero `any` types. AI integration expertise using Gemini API with RAG patterns, streaming responses via Server-Sent Events, and context-aware prompt engineering. Performance optimization focus achieving 95+ Lighthouse scores.",
    yearsExperience: 5,
    specializations: [
      { _key: 'spec1', name: 'Next.js Architecture', level: 'Expert' },
      { _key: 'spec2', name: 'AI Integration (Gemini API)', level: 'Expert' },
      { _key: 'spec3', name: 'TypeScript (Strict Mode)', level: 'Expert' },
      { _key: 'spec4', name: 'Performance Optimization', level: 'Expert' },
      { _key: 'spec5', name: 'Full-Stack System Design', level: 'Advanced' },
      { _key: 'spec6', name: 'Real-time Systems', level: 'Advanced' },
    ],
    notableProjects: [
      { _key: 'proj1', title: 'Instant Basket E-commerce', description: 'High-performance shopping platform with real-time inventory, AI recommendations, and 60% faster checkout handling 10k+ concurrent users' },
      { _key: 'proj2', title: 'AI-Powered Portfolio', description: 'Next.js 15 portfolio with Gemini AI assistant featuring dual-mode responses, 3D carousel, and streaming AI chat' },
      { _key: 'proj3', title: 'SaaS Analytics Platform', description: 'Real-time analytics dashboard processing 100k+ daily events with AI-generated insights and sub-200ms query performance' },
    ],
    industries: ['SaaS', 'E-commerce', 'FinTech', 'AI/ML Startups', 'Enterprise Software'],
  },

  skills: [
    { name: 'React 19', category: 'Frontend', proficiencyLevel: 'Expert', yearsUsed: 5, order: 0 },
    { name: 'Next.js 15', category: 'Frontend', proficiencyLevel: 'Expert', yearsUsed: 4, order: 1 },
    { name: 'TypeScript', category: 'Frontend', proficiencyLevel: 'Expert', yearsUsed: 5, order: 2 },
    { name: 'Tailwind CSS', category: 'Frontend', proficiencyLevel: 'Expert', yearsUsed: 3, order: 3 },
    { name: 'Framer Motion', category: 'Frontend', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 4 },
    { name: 'Server Components', category: 'Frontend', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 5 },
    { name: 'Node.js', category: 'Backend', proficiencyLevel: 'Expert', yearsUsed: 5, order: 0 },
    { name: 'Next.js API Routes', category: 'Backend', proficiencyLevel: 'Expert', yearsUsed: 4, order: 1 },
    { name: 'tRPC', category: 'Backend', proficiencyLevel: 'Advanced', yearsUsed: 1, order: 2 },
    { name: 'WebSockets', category: 'Backend', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 3 },
    { name: 'Serverless Functions', category: 'Backend', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 4 },
    { name: 'Gemini API', category: 'AI & Integration', proficiencyLevel: 'Expert', yearsUsed: 2, order: 0 },
    { name: 'Prompt Engineering', category: 'AI & Integration', proficiencyLevel: 'Expert', yearsUsed: 2, order: 1 },
    { name: 'RAG Systems', category: 'AI & Integration', proficiencyLevel: 'Advanced', yearsUsed: 1, order: 2 },
    { name: 'Streaming Responses', category: 'AI & Integration', proficiencyLevel: 'Expert', yearsUsed: 2, order: 3 },
    { name: 'Context Injection', category: 'AI & Integration', proficiencyLevel: 'Advanced', yearsUsed: 1, order: 4 },
    { name: 'PostgreSQL', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 4, order: 0 },
    { name: 'Prisma ORM', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 1 },
    { name: 'Redis', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 2 },
    { name: 'ClickHouse', category: 'Databases', proficiencyLevel: 'Intermediate', yearsUsed: 1, order: 3 },
    { name: 'Sanity CMS', category: 'Databases', proficiencyLevel: 'Expert', yearsUsed: 2, order: 4 },
    { name: 'Vercel', category: 'DevOps', proficiencyLevel: 'Expert', yearsUsed: 3, order: 0 },
    { name: 'Docker', category: 'DevOps', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 1 },
    { name: 'GitHub Actions', category: 'DevOps', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 2 },
    { name: 'AWS (EC2, S3, Lambda)', category: 'DevOps', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 3 },
    { name: 'CI/CD Pipelines', category: 'DevOps', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 4 },
    { name: 'Git', category: 'Tools', proficiencyLevel: 'Expert', yearsUsed: 6, order: 0 },
    { name: 'VS Code', category: 'Tools', proficiencyLevel: 'Expert', yearsUsed: 6, order: 1 },
    { name: 'Chrome DevTools', category: 'Tools', proficiencyLevel: 'Expert', yearsUsed: 5, order: 2 },
    { name: 'Postman', category: 'Tools', proficiencyLevel: 'Advanced', yearsUsed: 4, order: 3 },
    { name: 'Figma', category: 'Tools', proficiencyLevel: 'Intermediate', yearsUsed: 2, order: 4 },
  ],

  caseStudies: [
    {
      slug: 'instant-basket',
      title: 'Instant Basket - E-commerce Platform',
      caseStudy: {
        _type: 'caseStudy',
        problem: [{ _type: 'block', _key: 'p1', children: [{ _type: 'span', text: 'Traditional e-commerce platforms suffer from 70% cart abandonment due to slow checkouts, outdated inventory displays, and generic product suggestions. The client needed a modern solution that could handle flash sale traffic spikes (10k+ concurrent users), provide real-time stock updates, and deliver personalized recommendations that actually convert.' }] }],
        architecture: [{ _type: 'block', _key: 'p1', children: [{ _type: 'span', text: 'Built with Next.js 15 App Router leveraging Server Components for initial page loads and Client Components for interactive cart management. PostgreSQL serves as the primary database with Prisma ORM. Redis handles session management, cart state, and inventory caching with pub/sub for real-time updates. Stripe integration uses webhooks for reliable payment processing. AI recommendation engine runs as a separate microservice using collaborative filtering. WebSocket connections maintain live inventory counts.' }] }],
        techStack: [
          { technology: 'Next.js 15', category: 'Frontend' },
          { technology: 'TypeScript', category: 'Language' },
          { technology: 'PostgreSQL', category: 'Database' },
          { technology: 'Prisma', category: 'ORM' },
          { technology: 'Redis', category: 'Cache' },
          { technology: 'Stripe', category: 'Payments' },
          { technology: 'WebSockets', category: 'Real-time' },
          { technology: 'AI Recommendations', category: 'AI' },
        ],
        impact: [
          { metric: 'Checkout Speed', value: '60% faster', icon: 'speed' },
          { metric: 'Cart Abandonment', value: '35% reduction', icon: 'conversion' },
          { metric: 'Average Order Value', value: '25% increase', icon: 'revenue' },
          { metric: 'Concurrent Users', value: '10k+ supported', icon: 'users' },
        ],
      },
    },
    {
      slug: 'ai-powered-portfolio',
      title: 'AI-Powered Developer Portfolio',
      caseStudy: {
        _type: 'caseStudy',
        problem: [{ _type: 'block', _key: 'p1', children: [{ _type: 'span', text: 'Traditional developer portfolios are static showcases that fail to communicate technical depth or problem-solving approach. Recruiters spend an average of 6 seconds on portfolios before deciding to continue. Business stakeholders care about outcomes, while technical teams want architecture details—requiring two separate presentations.' }] }],
        architecture: [{ _type: 'block', _key: 'p1', children: [{ _type: 'span', text: 'Built with Next.js 15 App Router using Server Components for SEO-optimized static pages and Client Components for interactive features. Sanity CMS provides content management with ISR revalidation. Gemini AI integration uses server-side API routes with streaming responses via Server-Sent Events. 3D carousel implemented with Framer Motion using GPU-accelerated transforms for 60fps animations.' }] }],
        techStack: [
          { technology: 'Next.js 15', category: 'Frontend' },
          { technology: 'TypeScript', category: 'Language' },
          { technology: 'Tailwind CSS', category: 'Styling' },
          { technology: 'Framer Motion', category: 'Animation' },
          { technology: 'Sanity CMS', category: 'CMS' },
          { technology: 'Gemini API', category: 'AI' },
          { technology: 'Server-Sent Events', category: 'Streaming' },
        ],
        impact: [
          { metric: 'Time on Portfolio', value: '3x increase', icon: 'engagement' },
          { metric: 'Inquiry Rate', value: '40% higher', icon: 'conversion' },
          { metric: 'Auto-responses', value: '60% of questions', icon: 'automation' },
          { metric: 'Bounce Rate', value: '35% reduction', icon: 'retention' },
        ],
      },
    },
    {
      slug: 'saas-analytics-platform',
      title: 'SaaS Analytics Platform',
      caseStudy: {
        _type: 'caseStudy',
        problem: [{ _type: 'block', _key: 'p1', children: [{ _type: 'span', text: 'SaaS companies need real-time visibility into user behavior to make data-driven decisions, but traditional analytics tools have 24-48 hour data delays. Custom analytics solutions were expensive to build and maintain. The client needed sub-second queries on millions of events, actionable AI-generated insights, and the ability to track custom events without engineering support.' }] }],
        architecture: [{ _type: 'block', _key: 'p1', children: [{ _type: 'span', text: 'Event ingestion via Next.js serverless functions with batch processing. ClickHouse chosen for time-series analytics due to superior aggregation performance. Next.js dashboard uses ISR for static pages and client-side fetching for real-time data. AI layer analyzes usage patterns hourly and generates plain-English insights. WebSocket connections push real-time event counts. Materialized views pre-compute common metrics for instant loads.' }] }],
        techStack: [
          { technology: 'Next.js 15', category: 'Frontend' },
          { technology: 'TypeScript', category: 'Language' },
          { technology: 'ClickHouse', category: 'Database' },
          { technology: 'D3.js', category: 'Visualization' },
          { technology: 'Socket.io', category: 'Real-time' },
          { technology: 'Gemini API', category: 'AI' },
        ],
        impact: [
          { metric: 'Daily Events', value: '100k+ processed', icon: 'volume' },
          { metric: 'Query Latency', value: '<200ms p95', icon: 'speed' },
          { metric: 'Time-to-Insight', value: '80% reduction', icon: 'efficiency' },
          { metric: 'Cost Savings', value: '$50k/year', icon: 'revenue' },
        ],
      },
    },
  ],

  projects: [
    { title: 'Instant Basket - E-commerce Platform', slug: 'instant-basket', shortDescription: 'High-performance e-commerce platform with real-time inventory, AI-powered recommendations, and 60% faster checkout handling 10k+ concurrent users.', featured: true, order: 0, tags: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Redis', 'Stripe', 'AI Recommendations', 'WebSockets'] },
    { title: 'AI-Powered Developer Portfolio', slug: 'ai-powered-portfolio', shortDescription: 'Next.js 15 portfolio with integrated Gemini AI assistant featuring dual-mode responses (Business/Technical), 3D carousel, and real-time streaming chat.', featured: true, order: 1, tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Sanity CMS', 'Gemini API', 'AI Chat'] },
    { title: 'SaaS Analytics Platform', slug: 'saas-analytics-platform', shortDescription: 'Real-time analytics dashboard processing 100k+ daily events with AI-generated insights and sub-200ms query performance.', featured: true, order: 2, tags: ['Next.js 15', 'TypeScript', 'ClickHouse', 'D3.js', 'WebSockets', 'AI Insights', 'Real-time'] },
  ],
};

async function importSeniorContent() {
  try {
    let aiContextId = '';
    const caseStudyIds = [];

    // 1. Create AI Context
    console.log('📝 Creating AI Context...');
    const aiContextResult = await client.create(importData.aiContext);
    aiContextId = aiContextResult._id;
    console.log(`✅ AI Context created: ${aiContextId}\n`);

    // 2. Create Skills
    console.log(`📚 Creating ${importData.skills.length} Skills...`);
    for (const skill of importData.skills) {
      const skillDoc = { _type: 'skill', ...skill };
      await client.create(skillDoc);
      console.log(`  ✅ ${skill.name} (${skill.category})`);
    }
    console.log(`\n✅ Created ${importData.skills.length} skills\n`);

    // 3. Create Case Studies
    console.log('📖 Creating Case Studies...');
    for (const cs of importData.caseStudies) {
      const result = await client.create(cs.caseStudy);
      caseStudyIds.push({ slug: cs.slug, id: result._id });
      console.log(`  ✅ ${cs.title}`);
    }
    console.log(`\n✅ Created ${importData.caseStudies.length} case studies\n`);

    // 4. Create Projects with references
    console.log('📁 Creating Projects with References...');
    for (const projectData of importData.projects) {
      const caseStudyRef = caseStudyIds.find(cs => cs.slug === projectData.slug);
      
      const projectDoc = {
        _type: 'project',
        title: projectData.title,
        slug: { _type: 'slug', current: projectData.slug },
        shortDescription: projectData.shortDescription,
        featured: projectData.featured,
        order: projectData.order,
        tags: projectData.tags,
        caseStudy: { _type: 'reference', _ref: caseStudyRef?.id },
        aiContext: { _type: 'reference', _ref: aiContextId },
      };
      
      const result = await client.create(projectDoc);
      console.log(`  ✅ ${projectData.title}`);
    }
    console.log(`\n✅ Created ${importData.projects.length} projects\n`);

    // Summary
    console.log('═══════════════════════════════════════════════════════');
    console.log('🎉 Content import completed successfully!');
    console.log('═══════════════════════════════════════════════════════\n');
    
    console.log('📊 Summary:');
    console.log(`   ✅ 1 AI Context`);
    console.log(`   ✅ ${importData.skills.length} Skills`);
    console.log(`   ✅ ${importData.caseStudies.length} Case Studies`);
    console.log(`   ✅ ${importData.projects.length} Projects (all featured)`);
    console.log(`   📦 Total: ${1 + importData.skills.length + importData.caseStudies.length + importData.projects.length} documents\n`);
    
    console.log('🌐 Next Steps:');
    console.log(`   1. Visit Sanity Studio: https://${projectId}.sanity.studio`);
    console.log('   2. Upload project thumbnails (1200x630 recommended)');
    console.log('   3. Add architecture diagrams (optional)');
    console.log('   4. Verify content in your portfolio\n');
    
    console.log('🚀 Portfolio URL: http://localhost:3000');
    console.log('   - Homepage: See 3D carousel with featured projects');
    console.log('   - Projects: /projects');
    console.log('   - AI Chat: /ai-personality\n');

  } catch (error) {
    console.error('\n❌ Error importing content:', error.message);
    if (error.response) {
      console.error('Response:', error.response.body);
    }
    if (error.details) {
      console.error('Details:', error.details);
    }
    process.exit(1);
  }
}

// Run import
importSeniorContent();
