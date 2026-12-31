# Quick Start: AI-Powered Portfolio

**Feature**: 001-ai-portfolio-spec  
**Created**: 2026-02-23  
**Time to Complete**: 30-45 minutes

---

## Prerequisites

- Node.js 20.x or later
- npm 10.x or later
- Git
- Google account (for Gemini API)
- Email address (for Sanity CMS)

---

## Step 1: Clone Repository

```bash
git clone <repository-url> rafay-portfolio
cd rafay-portfolio
```

---

## Step 2: Install Dependencies

```bash
npm install
```

**Dependencies installed**:
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- `@google/generative-ai`
- `@sanity/client`
- And all dev dependencies

---

## Step 3: Set Up Sanity CMS

### 3.1 Create Sanity Account

1. Visit https://sanity.io
2. Click **Sign Up**
3. Sign up with email or Google account
4. Verify email address

### 3.2 Create Sanity Project

1. Log in to Sanity dashboard
2. Click **+ New Project**
3. Enter project name: `Abdul Rafay Portfolio`
4. Select dataset: `production`
5. Choose region: closest to your location
6. Click **Create project**

### 3.3 Get Sanity Credentials

1. In Sanity dashboard, go to **Settings** → **API**
2. Copy **Project ID** (save for later)
3. Note **Dataset** name (default: `production`)
4. Click **+ Add API token**
   - Name: `Portfolio CMS`
   - Permissions: **Editor**
   - Copy token (save securely)

### 3.4 Deploy Sanity Schemas

```bash
# Navigate to sanity folder
cd sanity

# Install Sanity dependencies
npm install

# Deploy schemas to Sanity
sanity deploy
```

If you don't have Sanity CLI installed:
```bash
npm install -g @sanity/cli
```

---

## Step 4: Set Up Gemini API

### 4.1 Create Google AI Studio Account

1. Visit https://aistudio.google.com
2. Sign in with Google account
3. Accept terms of service

### 4.2 Get Gemini API Key

1. Click **Get API Key** (or navigate to API Keys section)
2. Click **Create API Key**
3. Select existing Google Cloud project or create new one
4. Copy API key (starts with `AIza...`)
5. Store securely (never commit to Git)

### 4.3 Verify API Access

Test your API key:
```bash
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=YOUR_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"contents":[{"parts":[{"text":"Hello"}]}]}'
```

---

## Step 5: Configure Environment Variables

### 5.1 Create .env.local File

```bash
# Copy example file
cp .env.local.example .env.local
```

### 5.2 Fill in Environment Variables

Open `.env.local` and add your credentials:

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token_here

# Gemini API
GEMINI_API_KEY=your_api_key_here

# Optional: Vercel deployment
VERCEL_TOKEN=your_vercel_token_here

# Optional: Revalidation secret (generate with: openssl rand -hex 32)
REVALIDATION_SECRET=your_secret_here
```

**⚠️ Security Notes**:
- `.env.local` is gitignored (never commit)
- `NEXT_PUBLIC_` variables are exposed to client (safe for Sanity project ID)
- `GEMINI_API_KEY` and `SANITY_API_TOKEN` must NEVER be prefixed with `NEXT_PUBLIC_`

---

## Step 6: Seed Sanity CMS (Optional)

Create sample content for testing:

### 6.1 Start Sanity Studio

```bash
cd sanity
npm run dev
# or
sanity dev
```

### 6.2 Access Sanity Studio

Visit http://localhost:3333

### 6.3 Create Sample Content

1. **Create AI Context**:
   - Click **AI Context** → **Create new**
   - Fill in business and technical summaries
   - Add specializations
   - Publish

2. **Create Case Study**:
   - Click **Case Studies** → **Create new**
   - Fill in Problem, Architecture, Tech Stack, Impact
   - Publish

3. **Create Project**:
   - Click **Projects** → **Create new**
   - Add title, slug, thumbnail
   - Reference case study and AI context
   - Set `featured: true`
   - Publish

4. **Add Skills** (optional):
   - Click **Skills** → **Create new**
   - Add 5-10 skills with categories
   - Publish

---

## Step 7: Run Development Server

```bash
# From repository root
npm run dev
```

Visit http://localhost:3000

**Expected results**:
- Homepage loads with carousel (or placeholder if no projects)
- AI Personality page accessible at /ai-personality
- Case studies accessible at /projects/[slug]

---

## Step 8: Verify Setup

### Checklist

- [ ] Development server starts without errors
- [ ] Homepage loads (http://localhost:3000)
- [ ] Sanity Studio accessible (http://localhost:3333)
- [ ] Can create/edit content in Sanity
- [ ] Content appears in Next.js app (may need to refresh)
- [ ] AI chat endpoint responds (test with curl or Postman)

### Test AI Chat Endpoint

```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello","mode":"business"}'
```

Expected: Streaming response with AI greeting

---

## Troubleshooting

### Error: "Missing Sanity credentials"

**Solution**: Verify `.env.local` contains:
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_TOKEN`

### Error: "Gemini API key invalid"

**Solution**:
1. Check API key is correct (no extra spaces)
2. Verify API key starts with `AIza...`
3. Test API key with curl command (Step 4.3)
4. Ensure API key has no restrictions

### Error: "Module not found"

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "CORS issue with Sanity"

**Solution**:
1. Go to Sanity dashboard → Settings → CORS
2. Add `http://localhost:3000` to allowed origins
3. Save changes

### AI responses slow or timing out

**Solution**:
- Check internet connection
- Verify Gemini API quota not exceeded
- Check Sanity query performance (add indexes if needed)

---

## Next Steps

### Development Workflow

1. **Make changes** to code
2. **Hot reload** happens automatically
3. **Test** in browser at localhost:3000
4. **Commit** changes with conventional commits

### Content Management Workflow

1. **Open Sanity Studio** at localhost:3333
2. **Create/edit content** (projects, case studies)
3. **Publish** changes
4. **Verify** in Next.js app (refresh if needed)

### Deployment Preparation

1. **Push to GitHub**
2. **Connect to Vercel**
3. **Add environment variables** in Vercel dashboard
4. **Deploy to production**

---

## Project Structure Reference

```
rafay-portfolio/
├── src/
│   ├── app/              # Next.js pages and API routes
│   ├── components/       # React components
│   ├── lib/              # Utilities (Sanity, Gemini)
│   ├── hooks/            # Custom hooks
│   ├── types/            # TypeScript types
│   └── styles/           # Global styles
├── sanity/               # Sanity CMS schemas
├── public/               # Static assets
├── tests/                # Test files
├── .env.local            # Environment variables (gitignored)
├── .env.local.example    # Example environment file
├── package.json          # Dependencies
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
```

---

## Useful Commands

```bash
# Development
npm run dev              # Start dev server (Next.js + Sanity)
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Testing
npm test                 # Run Jest tests
npm run test:e2e         # Run Playwright E2E tests

# Sanity
cd sanity && npm run dev # Start Sanity Studio
sanity deploy            # Deploy schemas

# Git
git status               # Check git status
git commit -m "feat: ..." # Commit changes
```

---

## Getting Help

- **Documentation**: See `specs/001-ai-portfolio-spec/` for detailed specs
- **API Contracts**: See `contracts/api-routes.md`
- **Data Model**: See `data-model.md`
- **Sanity Schemas**: See `contracts/sanity-schemas.md`

---

**Setup Complete!** 🎉

You're ready to start developing the AI-powered portfolio.
