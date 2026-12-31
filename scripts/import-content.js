/**
 * Sanity CMS Content Import Script
 * 
 * This script populates your Sanity CMS with generated portfolio content.
 * 
 * Usage:
 * 1. Make sure you have deployed schemas: npx sanity deploy
 * 2. Run: node scripts/import-content.js
 */

import { createClient } from '@sanity/client';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error('❌ Missing environment variables');
  console.error('Please set:');
  console.error('  NEXT_PUBLIC_SANITY_PROJECT_ID');
  console.error('  SANITY_API_TOKEN');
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

console.log('🚀 Starting content import...\n');

// AI Context Document
const aiContext = {
  _type: 'aiContext',
  businessSummary: "Full-stack developer specializing in AI-powered web applications that drive measurable business outcomes. I build performant, scalable solutions using modern technologies like Next.js, TypeScript, and Gemini AI. My work focuses on converting complex technical challenges into intuitive user experiences that increase engagement, reduce costs, and accelerate growth.",
  technicalSummary: "Expert in React ecosystem (Next.js 15, TypeScript, Tailwind CSS) with deep specialization in AI integration using Google's Gemini API. Architecture patterns include server-side rendering, incremental static regeneration, and real-time streaming responses. Performance-first approach with Core Web Vitals optimization, automated testing, and CI/CD pipelines.",
  yearsExperience: 5,
  specializations: [
    { _key: 'spec1', name: 'Frontend Architecture', level: 'Expert' },
    { _key: 'spec2', name: 'AI Integration', level: 'Expert' },
    { _key: 'spec3', name: 'TypeScript Development', level: 'Advanced' },
    { _key: 'spec4', name: 'Performance Optimization', level: 'Advanced' },
    { _key: 'spec5', name: 'Full-Stack Development', level: 'Advanced' },
  ],
  notableProjects: [
    {
      _key: 'proj1',
      title: 'AI-Powered Portfolio',
      description: 'Next.js 15 portfolio with integrated Gemini AI assistant featuring business/technical modes and real-time streaming responses',
    },
    {
      _key: 'proj2',
      title: 'E-commerce Instant Basket',
      description: 'High-performance shopping platform with real-time inventory, AI recommendations, and 60% faster checkout',
    },
    {
      _key: 'proj3',
      title: 'SaaS Analytics Dashboard',
      description: 'Real-time analytics platform with AI-powered insights, handling 100k+ daily events',
    },
  ],
  industries: ['SaaS', 'E-commerce', 'FinTech', 'AI/ML Startups'],
};

// Skills Data
const skillsData = [
  // Languages
  { name: 'TypeScript', category: 'Languages', proficiencyLevel: 'Expert', yearsUsed: 5 },
  { name: 'JavaScript', category: 'Languages', proficiencyLevel: 'Expert', yearsUsed: 6 },
  { name: 'Python', category: 'Languages', proficiencyLevel: 'Advanced', yearsUsed: 3 },
  { name: 'SQL', category: 'Languages', proficiencyLevel: 'Advanced', yearsUsed: 4 },
  { name: 'HTML/CSS', category: 'Languages', proficiencyLevel: 'Expert', yearsUsed: 6 },
  
  // Frontend
  { name: 'React', category: 'Frontend Frameworks', proficiencyLevel: 'Expert', yearsUsed: 5 },
  { name: 'Next.js', category: 'Frontend Frameworks', proficiencyLevel: 'Expert', yearsUsed: 4 },
  { name: 'Vue.js', category: 'Frontend Frameworks', proficiencyLevel: 'Advanced', yearsUsed: 2 },
  { name: 'Tailwind CSS', category: 'Frontend Frameworks', proficiencyLevel: 'Expert', yearsUsed: 3 },
  { name: 'Framer Motion', category: 'Frontend Frameworks', proficiencyLevel: 'Advanced', yearsUsed: 2 },
  
  // Backend
  { name: 'Node.js', category: 'Backend Technologies', proficiencyLevel: 'Expert', yearsUsed: 5 },
  { name: 'Express', category: 'Backend Technologies', proficiencyLevel: 'Advanced', yearsUsed: 4 },
  { name: 'FastAPI', category: 'Backend Technologies', proficiencyLevel: 'Advanced', yearsUsed: 2 },
  { name: 'tRPC', category: 'Backend Technologies', proficiencyLevel: 'Advanced', yearsUsed: 1 },
  { name: 'GraphQL', category: 'Backend Technologies', proficiencyLevel: 'Intermediate', yearsUsed: 2 },
  
  // Databases
  { name: 'PostgreSQL', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 4 },
  { name: 'MongoDB', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 3 },
  { name: 'Redis', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 2 },
  { name: 'ClickHouse', category: 'Databases', proficiencyLevel: 'Intermediate', yearsUsed: 1 },
  { name: 'Prisma', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 2 },
  
  // AI & ML
  { name: 'Gemini API', category: 'AI & ML', proficiencyLevel: 'Expert', yearsUsed: 2 },
  { name: 'OpenAI API', category: 'AI & ML', proficiencyLevel: 'Advanced', yearsUsed: 2 },
  { name: 'LangChain', category: 'AI & ML', proficiencyLevel: 'Advanced', yearsUsed: 1 },
  { name: 'Prompt Engineering', category: 'AI & ML', proficiencyLevel: 'Expert', yearsUsed: 2 },
  { name: 'RAG Systems', category: 'AI & ML', proficiencyLevel: 'Advanced', yearsUsed: 1 },
  
  // DevOps
  { name: 'Docker', category: 'DevOps & Cloud', proficiencyLevel: 'Advanced', yearsUsed: 3 },
  { name: 'AWS', category: 'DevOps & Cloud', proficiencyLevel: 'Advanced', yearsUsed: 3 },
  { name: 'Vercel', category: 'DevOps & Cloud', proficiencyLevel: 'Expert', yearsUsed: 3 },
  { name: 'GitHub Actions', category: 'DevOps & Cloud', proficiencyLevel: 'Advanced', yearsUsed: 3 },
  { name: 'CI/CD', category: 'DevOps & Cloud', proficiencyLevel: 'Advanced', yearsUsed: 3 },
  
  // Tools
  { name: 'Git', category: 'Tools & Workflow', proficiencyLevel: 'Expert', yearsUsed: 6 },
  { name: 'VS Code', category: 'Tools & Workflow', proficiencyLevel: 'Expert', yearsUsed: 6 },
  { name: 'Figma', category: 'Tools & Workflow', proficiencyLevel: 'Intermediate', yearsUsed: 2 },
  { name: 'Postman', category: 'Tools & Workflow', proficiencyLevel: 'Advanced', yearsUsed: 4 },
  { name: 'Linear', category: 'Tools & Workflow', proficiencyLevel: 'Advanced', yearsUsed: 2 },
];

// Case Studies Data
const caseStudiesData = [
  {
    title: 'AI-Powered Portfolio',
    slug: 'ai-powered-portfolio',
    problem: [
      {
        _type: 'block',
        _key: 'p1',
        children: [
          {
            _type: 'span',
            text: 'Traditional developer portfolios are static and don\'t effectively communicate technical depth or problem-solving approach. Recruiters and clients need quick access to relevant information based on their perspective - business stakeholders care about outcomes, while technical teams want architecture details.',
          },
        ],
      },
    ],
    architecture: [
      {
        _type: 'block',
        _key: 'p1',
        children: [
          {
            _type: 'span',
            text: 'Built with Next.js 15 App Router for optimal performance and SEO. Sanity CMS provides content management with ISR revalidation. Gemini AI integration uses server-side API routes with streaming responses via Server-Sent Events. 3D carousel implemented with Framer Motion for smooth 60fps animations. TypeScript ensures type safety across entire codebase.',
          },
        ],
      },
    ],
    techStack: [
      { technology: 'Next.js 15', category: 'Frontend' },
      { technology: 'TypeScript', category: 'Language' },
      { technology: 'Tailwind CSS', category: 'Framework' },
      { technology: 'Framer Motion', category: 'Tool' },
      { technology: 'Sanity CMS', category: 'CMS' },
      { technology: 'Gemini API', category: 'AI' },
    ],
    impact: [
      { metric: 'Time on Site', value: '3x increase' },
      { metric: 'Inquiry Rate', value: '40% higher' },
      { metric: 'Auto-responses', value: '60% of questions' },
      { metric: 'Bounce Rate', value: '35% reduction' },
    ],
  },
  {
    title: 'E-commerce Instant Basket',
    slug: 'ecommerce-instant-basket',
    problem: [
      {
        _type: 'block',
        _key: 'p1',
        children: [
          {
            _type: 'span',
            text: 'Traditional e-commerce checkouts have 70% cart abandonment rate. Users expect instant feedback, real-time stock updates, and personalized recommendations. Existing platforms were slow, had poor mobile experience, and lacked intelligent product suggestions.',
          },
        ],
      },
    ],
    architecture: [
      {
        _type: 'block',
        _key: 'p1',
        children: [
          {
            _type: 'span',
            text: 'Microservices architecture with Next.js frontend, Node.js API layer, PostgreSQL primary database, Redis for caching and sessions. AI recommendation engine runs as separate service using collaborative filtering. Stripe handles payments with webhook-based order processing. Real-time updates via WebSocket connections.',
          },
        ],
      },
    ],
    techStack: [
      { technology: 'Next.js', category: 'Frontend' },
      { technology: 'TypeScript', category: 'Language' },
      { technology: 'Node.js', category: 'Backend' },
      { technology: 'PostgreSQL', category: 'Database' },
      { technology: 'Redis', category: 'Cache' },
      { technology: 'Stripe', category: 'Payments' },
    ],
    impact: [
      { metric: 'Checkout Speed', value: '60% faster' },
      { metric: 'Cart Abandonment', value: '35% reduction' },
      { metric: 'Order Value', value: '25% increase' },
      { metric: 'Support Tickets', value: '50% decrease' },
    ],
  },
  {
    title: 'SaaS Analytics Dashboard',
    slug: 'saas-analytics-dashboard',
    problem: [
      {
        _type: 'block',
        _key: 'p1',
        children: [
          {
            _type: 'span',
            text: 'SaaS companies need real-time visibility into user behavior, but traditional analytics tools have 24-48 hour delays. Custom solutions were expensive to build and maintain. Needed sub-second queries on millions of events with actionable AI-generated insights.',
          },
        ],
      },
    ],
    architecture: [
      {
        _type: 'block',
        _key: 'p1',
        children: [
          {
            _type: 'span',
            text: 'Event ingestion via serverless functions, ClickHouse for time-series analytics, Next.js dashboard with incremental static regeneration. AI layer analyzes patterns and generates plain-English insights. WebSocket connections for real-time updates. Materialized views for common queries.',
          },
        ],
      },
    ],
    techStack: [
      { technology: 'Next.js', category: 'Frontend' },
      { technology: 'TypeScript', category: 'Language' },
      { technology: 'ClickHouse', category: 'Database' },
      { technology: 'D3.js', category: 'Visualization' },
      { technology: 'Socket.io', category: 'Real-time' },
      { technology: 'Gemini API', category: 'AI' },
    ],
    impact: [
      { metric: 'Daily Events', value: '100k+ processed' },
      { metric: 'Time-to-Insight', value: '80% reduction' },
      { metric: 'Feature Adoption', value: '40% increase' },
      { metric: 'Cost Savings', value: '$50k/year' },
    ],
  },
];

// Projects Data
const projectsData = [
  {
    title: 'AI-Powered Portfolio',
    slug: 'ai-powered-portfolio',
    shortDescription: 'Next.js 15 portfolio with integrated Gemini AI assistant featuring business/technical modes, 3D carousel, and real-time streaming responses.',
    featured: true,
    order: 0,
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Sanity CMS', 'Gemini API', 'AI Integration'],
  },
  {
    title: 'E-commerce Instant Basket',
    slug: 'ecommerce-instant-basket',
    shortDescription: 'High-performance e-commerce platform with real-time inventory, AI-powered product recommendations, and 60% faster checkout flow.',
    featured: true,
    order: 1,
    tags: ['Next.js', 'TypeScript', 'Stripe', 'Prisma', 'PostgreSQL', 'Redis', 'AI Recommendations'],
  },
  {
    title: 'SaaS Analytics Dashboard',
    slug: 'saas-analytics-dashboard',
    shortDescription: 'Real-time analytics dashboard with AI-powered insights, handling 100k+ daily events with sub-second query performance.',
    featured: true,
    order: 2,
    tags: ['Next.js', 'TypeScript', 'ClickHouse', 'D3.js', 'WebSockets', 'AI Insights'],
  },
  {
    title: 'AI Document Processor',
    slug: 'ai-document-processor',
    shortDescription: 'Automated document processing system using AI to extract, classify, and validate data from invoices, receipts, and contracts with 95% accuracy.',
    featured: false,
    order: 3,
    tags: ['Python', 'FastAPI', 'Gemini API', 'OCR', 'Document AI', 'Automation'],
  },
];

async function importContent() {
  try {
    console.log('📝 Creating AI Context...\n');
    const aiContextResult = await client.create(aiContext);
    console.log(`✅ AI Context created: ${aiContextResult._id}\n`);

    console.log('📚 Creating Skills...\n');
    const skillPromises = skillsData.map(async (skill, index) => {
      const skillDoc = {
        _type: 'skill',
        ...skill,
        order: index,
      };
      const result = await client.create(skillDoc);
      console.log(`  ✅ ${skill.name} (${skill.category})`);
      return result;
    });
    await Promise.all(skillPromises);
    console.log(`\n✅ Created ${skillsData.length} skills\n`);

    console.log('📖 Creating Case Studies...\n');
    const caseStudyIds = [];
    for (const cs of caseStudiesData) {
      const caseStudyDoc = {
        _type: 'caseStudy',
        problem: cs.problem,
        architecture: cs.architecture,
        techStack: cs.techStack,
        impact: cs.impact,
      };
      const result = await client.create(caseStudyDoc);
      console.log(`  ✅ ${cs.title}`);
      caseStudyIds.push({ slug: cs.slug, id: result._id });
    }
    console.log(`\n✅ Created ${caseStudiesData.length} case studies\n`);

    console.log('📁 Creating Projects...\n');
    for (const project of projectsData) {
      const caseStudyRef = caseStudyIds.find(cs => cs.slug === project.slug);
      
      const projectDoc = {
        _type: 'project',
        title: project.title,
        slug: {
          _type: 'slug',
          current: project.slug,
        },
        shortDescription: project.shortDescription,
        featured: project.featured,
        order: project.order,
        tags: project.tags,
        caseStudy: {
          _type: 'reference',
          _ref: caseStudyRef?.id,
        },
        aiContext: {
          _type: 'reference',
          _ref: aiContextResult._id,
        },
      };
      
      const result = await client.create(projectDoc);
      console.log(`  ✅ ${project.title}`);
    }
    console.log(`\n✅ Created ${projectsData.length} projects\n`);

    console.log('🎉 Content import completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`   - 1 AI Context`);
    console.log(`   - ${skillsData.length} Skills`);
    console.log(`   - ${caseStudiesData.length} Case Studies`);
    console.log(`   - ${projectsData.length} Projects`);
    console.log('\n✨ Visit your Sanity Studio to review:');
    console.log(`   https://${projectId}.sanity.studio\n`);

  } catch (error) {
    console.error('❌ Error importing content:', error.message);
    if (error.response) {
      console.error('Response:', error.response.body);
    }
    process.exit(1);
  }
}

// Run import
importContent();
