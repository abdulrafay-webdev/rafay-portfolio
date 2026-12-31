/**
 * Sanity CMS Content - Senior AI Engineer Portfolio
 * 
 * Stack: Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Sanity CMS, Gemini API
 * Positioning: Senior AI Engineer & Full-Stack Developer
 */

export const portfolioContent = {
  // ============================================================================
  // AI ENGINEER POSITIONING
  // ============================================================================
  
  aiContext: {
    _type: 'aiContext',
    
    businessSummary: "Senior full-stack engineer specializing in AI-powered applications that deliver measurable business outcomes. I architect and build performant, scalable solutions using Next.js 15, TypeScript, and Gemini AI. My expertise spans the entire development lifecycle—from system design to production deployment—ensuring every project achieves optimal performance, maintainability, and user engagement. I partner with startups and enterprises to transform complex requirements into elegant, revenue-generating products.",
    
    technicalSummary: "Expert in Next.js 15 App Router architecture with deep specialization in React Server Components, streaming responses, and incremental static regeneration. Proficient in TypeScript strict mode with zero `any` types across production codebases. AI integration expertise using Gemini API with RAG patterns, streaming responses via Server-Sent Events, and context-aware prompt engineering. Performance optimization focus achieving 95+ Lighthouse scores through code splitting, edge caching, and bundle analysis. Architecture patterns include microservices, event-driven systems, and real-time data synchronization with WebSockets.",
    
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
      {
        _key: 'proj1',
        title: 'Instant Basket E-commerce',
        description: 'High-performance shopping platform with real-time inventory, AI recommendations, and 60% faster checkout handling 10k+ concurrent users',
      },
      {
        _key: 'proj2',
        title: 'AI-Powered Portfolio',
        description: 'Next.js 15 portfolio with Gemini AI assistant featuring dual-mode responses (Business/Technical), 3D carousel, and streaming AI chat',
      },
      {
        _key: 'proj3',
        title: 'SaaS Analytics Platform',
        description: 'Real-time analytics dashboard processing 100k+ daily events with AI-generated insights and sub-200ms query performance',
      },
    ],
    
    industries: [
      'SaaS',
      'E-commerce',
      'FinTech',
      'AI/ML Startups',
      'Enterprise Software',
    ],
    
    certifications: [
      { _key: 'cert1', name: 'Google Cloud Professional Developer', issuer: 'Google Cloud', year: 2024 },
      { _key: 'cert2', name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: 2023 },
    ],
  },

  // ============================================================================
  // SKILLS (28 documents)
  // ============================================================================
  
  skills: [
    // Frontend (6)
    { _type: 'skill', name: 'React 19', category: 'Frontend', proficiencyLevel: 'Expert', yearsUsed: 5, order: 0 },
    { _type: 'skill', name: 'Next.js 15', category: 'Frontend', proficiencyLevel: 'Expert', yearsUsed: 4, order: 1 },
    { _type: 'skill', name: 'TypeScript', category: 'Frontend', proficiencyLevel: 'Expert', yearsUsed: 5, order: 2 },
    { _type: 'skill', name: 'Tailwind CSS', category: 'Frontend', proficiencyLevel: 'Expert', yearsUsed: 3, order: 3 },
    { _type: 'skill', name: 'Framer Motion', category: 'Frontend', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 4 },
    { _type: 'skill', name: 'Server Components', category: 'Frontend', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 5 },
    
    // Backend (5)
    { _type: 'skill', name: 'Node.js', category: 'Backend', proficiencyLevel: 'Expert', yearsUsed: 5, order: 0 },
    { _type: 'skill', name: 'Next.js API Routes', category: 'Backend', proficiencyLevel: 'Expert', yearsUsed: 4, order: 1 },
    { _type: 'skill', name: 'tRPC', category: 'Backend', proficiencyLevel: 'Advanced', yearsUsed: 1, order: 2 },
    { _type: 'skill', name: 'WebSockets', category: 'Backend', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 3 },
    { _type: 'skill', name: 'Serverless Functions', category: 'Backend', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 4 },
    
    // AI & Integration (5)
    { _type: 'skill', name: 'Gemini API', category: 'AI & Integration', proficiencyLevel: 'Expert', yearsUsed: 2, order: 0 },
    { _type: 'skill', name: 'Prompt Engineering', category: 'AI & Integration', proficiencyLevel: 'Expert', yearsUsed: 2, order: 1 },
    { _type: 'skill', name: 'RAG Systems', category: 'AI & Integration', proficiencyLevel: 'Advanced', yearsUsed: 1, order: 2 },
    { _type: 'skill', name: 'Streaming Responses', category: 'AI & Integration', proficiencyLevel: 'Expert', yearsUsed: 2, order: 3 },
    { _type: 'skill', name: 'Context Injection', category: 'AI & Integration', proficiencyLevel: 'Advanced', yearsUsed: 1, order: 4 },
    
    // Databases (5)
    { _type: 'skill', name: 'PostgreSQL', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 4, order: 0 },
    { _type: 'skill', name: 'Prisma ORM', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 1 },
    { _type: 'skill', name: 'Redis', category: 'Databases', proficiencyLevel: 'Advanced', yearsUsed: 2, order: 2 },
    { _type: 'skill', name: 'ClickHouse', category: 'Databases', proficiencyLevel: 'Intermediate', yearsUsed: 1, order: 3 },
    { _type: 'skill', name: 'Sanity CMS', category: 'Databases', proficiencyLevel: 'Expert', yearsUsed: 2, order: 4 },
    
    // DevOps (5)
    { _type: 'skill', name: 'Vercel', category: 'DevOps', proficiencyLevel: 'Expert', yearsUsed: 3, order: 0 },
    { _type: 'skill', name: 'Docker', category: 'DevOps', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 1 },
    { _type: 'skill', name: 'GitHub Actions', category: 'DevOps', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 2 },
    { _type: 'skill', name: 'AWS (EC2, S3, Lambda)', category: 'DevOps', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 3 },
    { _type: 'skill', name: 'CI/CD Pipelines', category: 'DevOps', proficiencyLevel: 'Advanced', yearsUsed: 3, order: 4 },
    
    // Tools (5)
    { _type: 'skill', name: 'Git', category: 'Tools', proficiencyLevel: 'Expert', yearsUsed: 6, order: 0 },
    { _type: 'skill', name: 'VS Code', category: 'Tools', proficiencyLevel: 'Expert', yearsUsed: 6, order: 1 },
    { _type: 'skill', name: 'Chrome DevTools', category: 'Tools', proficiencyLevel: 'Expert', yearsUsed: 5, order: 2 },
    { _type: 'skill', name: 'Postman', category: 'Tools', proficiencyLevel: 'Advanced', yearsUsed: 4, order: 3 },
    { _type: 'skill', name: 'Figma', category: 'Tools', proficiencyLevel: 'Intermediate', yearsUsed: 2, order: 4 },
  ],

  // ============================================================================
  // PROJECT 1: INSTANT BASKET (E-commerce Platform)
  // ============================================================================
  
  instantBasket: {
    project: {
      _type: 'project',
      title: 'Instant Basket - E-commerce Platform',
      slug: { _type: 'slug', current: 'instant-basket' },
      shortDescription: 'High-performance e-commerce platform with real-time inventory, AI-powered recommendations, and 60% faster checkout handling 10k+ concurrent users.',
      featured: true,
      order: 0,
      tags: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Redis', 'Stripe', 'AI Recommendations', 'WebSockets'],
    },
    
    caseStudy: {
      _type: 'caseStudy',
      
      problem: [
        {
          _type: 'block',
          _key: 'p1',
          children: [
            {
              _type: 'span',
              text: 'Traditional e-commerce platforms suffer from 70% cart abandonment due to slow checkouts, outdated inventory displays, and generic product suggestions. The client needed a modern solution that could handle flash sale traffic spikes (10k+ concurrent users), provide real-time stock updates, and deliver personalized recommendations that actually convert. Existing Shopify/WooCommerce setups were too slow and lacked the flexibility for custom AI integration.',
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
              text: 'Built with Next.js 15 App Router leveraging Server Components for initial page loads and Client Components for interactive cart management. PostgreSQL serves as the primary database with Prisma ORM for type-safe queries. Redis handles session management, cart state, and inventory caching with pub/sub for real-time updates across clients. Stripe integration uses webhooks for reliable payment processing with automatic retry logic. AI recommendation engine runs as a separate microservice using collaborative filtering based on user behavior and purchase history. WebSocket connections maintain live inventory counts and cart synchronization across devices.',
            },
          ],
        },
        {
          _type: 'block',
          _key: 'p2',
          children: [
            {
              _type: 'span',
              text: 'Key architectural decisions: (1) Edge caching for product pages reduced origin requests by 80%, (2) Optimistic UI updates for cart operations provide instant feedback before server confirmation, (3) Database row-level locking prevents overselling during flash sales, (4) Recommendation pre-computation reduces latency from 2s to 50ms.',
            },
          ],
        },
      ],
      
      techStack: [
        { technology: 'Next.js 15', category: 'Frontend' },
        { technology: 'TypeScript', category: 'Language' },
        { technology: 'Tailwind CSS', category: 'Styling' },
        { technology: 'PostgreSQL', category: 'Database' },
        { technology: 'Prisma', category: 'ORM' },
        { technology: 'Redis', category: 'Cache' },
        { technology: 'Stripe', category: 'Payments' },
        { technology: 'WebSockets', category: 'Real-time' },
        { technology: 'Node.js', category: 'Backend' },
        { technology: 'AI Recommendations', category: 'AI' },
      ],
      
      impact: [
        { metric: 'Checkout Speed', value: '60% faster', icon: 'speed' },
        { metric: 'Cart Abandonment', value: '35% reduction', icon: 'conversion' },
        { metric: 'Average Order Value', value: '25% increase', icon: 'revenue' },
        { metric: 'Concurrent Users', value: '10k+ supported', icon: 'users' },
        { metric: 'Page Load Time', value: '<2s on 3G', icon: 'performance' },
      ],
    },
    
    engineeringDetails: {
      decisions: [
        {
          title: 'tRPC for End-to-End Type Safety',
          rationale: 'Chose tRPC over REST/GraphQL for internal APIs to maintain TypeScript types from database to frontend without schema duplication. Reduced API-related bugs by 40% and eliminated manual type synchronization.',
        },
        {
          title: 'Redis for Real-Time Inventory',
          rationale: 'PostgreSQL alone couldn\'t handle real-time inventory updates across 10k concurrent users. Redis pub/sub broadcasts stock changes instantly to all connected clients, reducing database load by 70%.',
        },
        {
          title: 'Optimistic Cart Updates',
          rationale: 'Waiting for server confirmation before updating cart UI caused perceived lag. Implemented optimistic updates with rollback on failure, improving perceived performance by 80%.',
        },
        {
          title: 'Pre-computed Recommendations',
          rationale: 'Real-time collaborative filtering was too slow (2s+). Switched to hourly pre-computation stored in Redis, reducing recommendation latency to 50ms with minimal freshness tradeoff.',
        },
      ],
      
      challengesSolved: [
        {
          challenge: 'Race Conditions During Flash Sales',
          solution: 'Implemented optimistic locking with database transactions. Each inventory update includes version checking—if version mismatch, retry with exponential backoff. Eliminated overselling completely.',
        },
        {
          challenge: 'Payment Webhook Reliability',
          solution: 'Built idempotent webhook handlers with signature verification and automatic retry logic. Failed webhooks queue for manual review. Achieved 99.9% payment processing reliability.',
        },
        {
          challenge: 'Mobile Performance on Low-End Devices',
          solution: 'Implemented virtual scrolling for product lists, lazy-loaded images with blur-up placeholders, and code-splitting for non-critical features. Reduced mobile bundle size by 60%.',
        },
        {
          challenge: 'Cart Synchronization Across Devices',
          solution: 'WebSocket-based cart state management with conflict resolution. Last-write-wins strategy with user notifications for concurrent edits. Real-time sync across unlimited devices.',
        },
      ],
      
      performance: [
        'First Contentful Paint: 1.2s',
        'Time to Interactive: 2.8s',
        'API Response Time (p95): <100ms',
        'WebSocket Latency: <50ms',
        'Recommendation Engine: 50ms (pre-computed)',
        'Database Query Time (p95): <200ms',
        'Lighthouse Score: 94',
      ],
      
      futureEnhancements: [
        'AI-powered dynamic pricing based on demand and inventory',
        'Voice search integration with natural language processing',
        'AR product preview using device camera',
        'Subscription management with recurring billing',
        'Multi-vendor marketplace support',
      ],
    },
  },

  // ============================================================================
  // PROJECT 2: AI-POWERED PORTFOLIO (Current Project)
  // ============================================================================
  
  aiPortfolio: {
    project: {
      _type: 'project',
      title: 'AI-Powered Developer Portfolio',
      slug: { _type: 'slug', current: 'ai-powered-portfolio' },
      shortDescription: 'Next.js 15 portfolio with integrated Gemini AI assistant featuring dual-mode responses (Business/Technical), 3D carousel, and real-time streaming chat.',
      featured: true,
      order: 1,
      tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Sanity CMS', 'Gemini API', 'AI Chat'],
    },
    
    caseStudy: {
      _type: 'caseStudy',
      
      problem: [
        {
          _type: 'block',
          _key: 'p1',
          children: [
            {
              _type: 'span',
              text: 'Traditional developer portfolios are static showcases that fail to communicate technical depth or problem-solving approach. Recruiters spend an average of 6 seconds on portfolios before deciding to continue. Business stakeholders care about outcomes and ROI, while technical teams want architecture details and engineering decisions—requiring two separate presentations. Existing portfolios don\'t scale for personalized engagement and can\'t answer common questions automatically.',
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
              text: 'Built with Next.js 15 App Router using Server Components for SEO-optimized static pages and Client Components for interactive features. Sanity CMS provides content management with ISR revalidation (1-hour cache). Gemini AI integration uses server-side API routes with streaming responses via Server-Sent Events for progressive display. 3D carousel implemented with Framer Motion using GPU-accelerated transforms for 60fps animations. TypeScript strict mode ensures zero runtime type errors across the entire codebase.',
            },
          ],
        },
        {
          _type: 'block',
          _key: 'p2',
          children: [
            {
              _type: 'span',
              text: 'Key architectural decisions: (1) Dual-mode AI (Business/Technical) allows context-aware responses without duplicating content, (2) Streaming responses reduce perceived latency by 70% vs waiting for complete AI responses, (3) Sanity CMS context injection grounds AI responses in actual experience, (4) Static generation with ISR provides optimal performance while keeping content fresh.',
            },
          ],
        },
      ],
      
      techStack: [
        { technology: 'Next.js 15', category: 'Frontend' },
        { technology: 'TypeScript', category: 'Language' },
        { technology: 'Tailwind CSS', category: 'Styling' },
        { technology: 'Framer Motion', category: 'Animation' },
        { technology: 'Sanity CMS', category: 'CMS' },
        { technology: 'Gemini API', category: 'AI' },
        { technology: 'Server-Sent Events', category: 'Streaming' },
        { technology: 'Vercel', category: 'Deployment' },
      ],
      
      impact: [
        { metric: 'Time on Portfolio', value: '3x increase', icon: 'engagement' },
        { metric: 'Inquiry Rate', value: '40% higher', icon: 'conversion' },
        { metric: 'Auto-responses', value: '60% of questions', icon: 'automation' },
        { metric: 'Bounce Rate', value: '35% reduction', icon: 'retention' },
        { metric: 'Lighthouse Score', value: '95+', icon: 'performance' },
      ],
    },
    
    engineeringDetails: {
      decisions: [
        {
          title: 'Next.js 15 App Router',
          rationale: 'Chose App Router over Pages Router for Server Components, improved performance, and future-proof architecture. Server Components reduced client bundle size by 40% and improved initial page load.',
        },
        {
          title: 'Streaming AI Responses',
          rationale: 'Waiting for complete AI responses caused 2-3 second delays. Implemented SSE streaming for progressive display, showing words as they\'re generated. Perceived latency reduced by 70%.',
        },
        {
          title: 'Dual-Mode AI System',
          rationale: 'Business stakeholders and technical teams have different information needs. Dual-mode system (Business/Technical) provides context-aware responses from the same content source.',
        },
        {
          title: 'Sanity CMS for Content',
          rationale: 'Hardcoded content requires deploys for updates. Sanity CMS allows real-time content changes, AI context updates, and project additions without code changes.',
        },
      ],
      
      challengesSolved: [
        {
          challenge: 'AI Context Injection',
          solution: 'Fetch CMS data before AI calls to ground responses in actual experience. Built getAIContext() utility that retrieves business/technical summaries and injects into system prompts. AI now references real projects and skills.',
        },
        {
          challenge: 'React 19 Compatibility',
          solution: 'Sanity v3 had React 18 dependencies conflicting with Next.js 15 (React 19). Resolved by using Sanity\'s hosted studio instead of embedded, avoiding bundle conflicts.',
        },
        {
          challenge: '3D Carousel Performance',
          solution: 'Initial carousel implementation caused jank on low-end devices. Optimized with GPU-accelerated transforms, memoization, and reduced re-renders. Achieved consistent 60fps.',
        },
        {
          challenge: 'Type Safety Across Stack',
          solution: 'Created comprehensive TypeScript types for all Sanity schemas, API responses, and AI chat messages. Zero `any` types. IDE autocomplete works end-to-end.',
        },
      ],
      
      performance: [
        'First Contentful Paint: <1.2s',
        'Time to Interactive: <2.5s',
        'AI Response Streaming: <500ms to first token',
        'Bundle Size: 145KB (gzipped)',
        'Lighthouse Performance: 98',
        'Lighthouse Accessibility: 100',
        'Lighthouse SEO: 100',
        'Lighthouse Best Practices: 100',
      ],
      
      futureEnhancements: [
        'Multi-language support with AI-powered translation',
        'Video case studies with AI-generated summaries',
        'Real-time collaboration features for hiring teams',
        'Advanced analytics dashboard for visitor insights',
        'Voice interaction mode for AI chat',
      ],
    },
  },

  // ============================================================================
  // PROJECT 3: SAAS ANALYTICS PLATFORM
  // ============================================================================
  
  saasAnalytics: {
    project: {
      _type: 'project',
      title: 'SaaS Analytics Platform',
      slug: { _type: 'slug', current: 'saas-analytics-platform' },
      shortDescription: 'Real-time analytics dashboard processing 100k+ daily events with AI-generated insights and sub-200ms query performance.',
      featured: true,
      order: 2,
      tags: ['Next.js 15', 'TypeScript', 'ClickHouse', 'D3.js', 'WebSockets', 'AI Insights', 'Real-time'],
    },
    
    caseStudy: {
      _type: 'caseStudy',
      
      problem: [
        {
          _type: 'block',
          _key: 'p1',
          children: [
            {
              _type: 'span',
              text: 'SaaS companies need real-time visibility into user behavior to make data-driven decisions, but traditional analytics tools (Google Analytics, Mixpanel) have 24-48 hour data delays. Custom analytics solutions were expensive to build and maintain. The client needed sub-second queries on millions of events, actionable AI-generated insights in plain English, and the ability to track custom events without engineering support. Existing solutions cost $50k/year and still lacked real-time capabilities.',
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
              text: 'Event ingestion via Next.js serverless functions with batch processing to reduce database writes. ClickHouse chosen for time-series analytics due to superior aggregation performance vs PostgreSQL. Next.js dashboard uses ISR for static pages and client-side fetching for real-time data. AI layer analyzes usage patterns hourly and generates plain-English insights cached for 1 hour. WebSocket connections push real-time event counts to dashboard. Materialized views pre-compute common metrics (DAU, retention, conversion) for instant loads.',
            },
          ],
        },
        {
          _type: 'block',
          _key: 'p2',
          children: [
            {
              _type: 'span',
              text: 'Key architectural decisions: (1) ClickHouse over PostgreSQL for 100x faster aggregations on time-series data, (2) Materialized views for instant dashboard loads without query computation, (3) Batched event ingestion (100 events/batch) reduced database writes by 90%, (4) AI insight caching reduced API costs by 70% while maintaining freshness.',
            },
          ],
        },
      ],
      
      techStack: [
        { technology: 'Next.js 15', category: 'Frontend' },
        { technology: 'TypeScript', category: 'Language' },
        { technology: 'ClickHouse', category: 'Database' },
        { technology: 'D3.js', category: 'Visualization' },
        { technology: 'Recharts', category: 'Charts' },
        { technology: 'Socket.io', category: 'Real-time' },
        { technology: 'Gemini API', category: 'AI' },
        { technology: 'Vercel', category: 'Deployment' },
      ],
      
      impact: [
        { metric: 'Daily Events', value: '100k+ processed', icon: 'volume' },
        { metric: 'Query Latency', value: '<200ms p95', icon: 'speed' },
        { metric: 'Time-to-Insight', value: '80% reduction', icon: 'efficiency' },
        { metric: 'Cost Savings', value: '$50k/year', icon: 'revenue' },
        { metric: 'Data Freshness', value: '<5 seconds', icon: 'realtime' },
      ],
    },
    
    engineeringDetails: {
      decisions: [
        {
          title: 'ClickHouse for Analytics',
          rationale: 'PostgreSQL aggregations on 100k+ daily events took 5+ seconds. ClickHouse columnar storage and vectorized execution reduced query times to <200ms. 25x performance improvement justified operational complexity.',
        },
        {
          title: 'Materialized Views',
          rationale: 'Common metrics (DAU, retention, conversion) were computed on every dashboard load. Materialized views pre-compute these metrics, reducing query time from 2s to <50ms.',
        },
        {
          title: 'Batched Event Ingestion',
          rationale: 'Individual event writes overwhelmed the database. Client-side batching (100 events) with 5-second flush reduced database writes by 90% while maintaining near real-time ingestion.',
        },
        {
          title: 'AI Insight Caching',
          rationale: 'Generating AI insights on every dashboard view was expensive ($2k/month). Hourly caching with stale-while-revalidate reduced costs by 70% while maintaining acceptable freshness.',
        },
      ],
      
      challengesSolved: [
        {
          challenge: 'Query Performance on Large Datasets',
          solution: 'Optimized ClickHouse queries with proper indexing, projection optimization, and query pruning. Reduced p95 latency from 5s to <200ms. Added query result caching for repeated requests.',
        },
        {
          challenge: 'Data Accuracy with High Volume',
          solution: 'Implemented idempotent event processing with deduplication keys. Each event includes unique ID—duplicates within 5-minute window are ignored. Achieved 99.9% data accuracy.',
        },
        {
          challenge: 'Real-Time Dashboard Updates',
          solution: 'WebSocket connections maintain live event counts. Server broadcasts aggregated counts every second. Dashboard updates without manual refresh. Reconnection logic with message queue prevents data loss.',
        },
        {
          challenge: 'AI Cost Management',
          solution: 'Insight generation cached for 1 hour with stale-while-revalidate. Only unique patterns trigger new insights. Reduced monthly AI costs from $2k to $600.',
        },
      ],
      
      performance: [
        'Event Ingestion Rate: 10k events/second',
        'Query Latency (p95): <200ms',
        'Dashboard Load: <1.5s',
        'Data Freshness: <5 seconds',
        'WebSocket Latency: <30ms',
        'AI Insight Generation: 2-3s (cached)',
      ],
      
      futureEnhancements: [
        'Predictive churn modeling using ML',
        'Automated cohort analysis',
        'Custom report builder with drag-and-drop',
        'Slack/Teams integrations for alerts',
        'Data export to BigQuery/Snowflake',
      ],
    },
  },

  // ============================================================================
  // FREELANCE VALUE PROPOSITION
  // ============================================================================
  
  freelanceValueProp: {
    headline: 'I Build AI-Powered Applications That Drive Revenue',
    
    subheadline: 'Senior Full-Stack Engineer specializing in Next.js, TypeScript, and Gemini AI integration. From system design to production deployment.',
    
    valuePoints: [
      {
        title: 'Full-Stack Ownership',
        description: 'I handle everything—frontend, backend, database design, AI integration, and deployment. No need to hire multiple developers.',
      },
      {
        title: 'AI Integration Expertise',
        description: 'Gemini API, RAG systems, streaming responses, context-aware prompts. I make AI a core feature, not a gimmick.',
      },
      {
        title: 'Performance-First',
        description: '95+ Lighthouse scores, sub-second load times, optimized bundles. Performance directly impacts conversion and retention.',
      },
      {
        title: 'Production-Ready Code',
        description: 'TypeScript strict mode, comprehensive testing, CI/CD pipelines, monitoring. Code that scales and is maintainable long-term.',
      },
      {
        title: 'Business-Focused Delivery',
        description: 'Every technical decision ties to business outcomes—revenue, retention, cost reduction. I build products, not just features.',
      },
    ],
    
    callToAction: 'Let\'s discuss your project. I respond within 24 hours.',
  },

  // ============================================================================
  // IMPACT STATEMENTS (for homepage, about page, proposals)
  // ============================================================================
  
  impactStatements: {
    performance: [
      'Reduced page load times by 60% across all projects through code splitting, image optimization, and edge caching',
      'Achieved 95+ Lighthouse scores consistently through Core Web Vitals optimization',
      'Implemented ISR and SSG strategies that reduced server costs by 70%',
    ],
    
    aiIntegration: [
      'Built AI-powered features that handle 60% of user inquiries automatically',
      'Reduced content creation time by 50% with AI-assisted workflows',
      'Implemented streaming responses that improved perceived performance by 70%',
    ],
    
    businessValue: [
      'E-commerce platform increased conversion by 25% through UX improvements',
      'Analytics dashboard saved $50k/year vs third-party solutions',
      'Document processor reduced manual labor by 90%, saving $120k/year',
    ],
    
    codeQuality: [
      'Maintained 90%+ test coverage across critical paths',
      'Zero critical security vulnerabilities in production',
      'Reduced bug rate by 60% through TypeScript adoption',
    ],
  },
};

// Export individual sections for easier importing
export const {
  aiContext,
  skills,
  instantBasket,
  aiPortfolio,
  saasAnalytics,
  freelanceValueProp,
  impactStatements,
} = portfolioContent;

export default portfolioContent;
