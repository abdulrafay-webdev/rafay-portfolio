# Sanity CMS Setup Guide

**Status**: ✅ schemas configured, ready to connect

---

## Quick Setup (10 minutes)

### 1. Create Sanity Account

1. Visit **https://sanity.io**
2. Click **"Sign Up"** → Use Google for fastest signup
3. Verify email

### 2. Create Project

1. Click **"+ New Project"**
2. Fill in:
   - **Project name**: `Abdul Rafay Portfolio`
   - **Dataset name**: `production`
   - **Data region**: Choose closest to you
3. Click **"Create project"**

### 3. Get Credentials

1. Go to **Settings** → **API**
2. Copy **Project ID** (looks like: `abc12345`)
3. Click **"+ Add API token"**:
   - Name: `Portfolio CMS`
   - Permissions: **Editor**
4. **Copy the token** (save it!)

### 4. Update Environment Variables

Edit `.env.local`:

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=abc12345
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=sk...your_token_here

# Gemini API
GEMINI_API_KEY=AIzaSyBeRZjafQY3YtIbuZfziS1ohy7UxeiaJes
```

### 5. Deploy Schemas to Sanity

```bash
cd sanity
npx sanity deploy
```

When prompted:
- Select your project: `Abdul Rafay Portfolio`
- Deploy path: Press Enter for default
- Dataset: Press Enter for default

### 6. Access Sanity Studio

After deployment, access your studio at:
**https://abc12345.sanity.studio** (replace with your project ID)

---

## Add Your First Content

### 1. AI Context (Required for AI Chat)

1. Click **"AI Context"** → **"Create new"**
2. Fill in:
   - **Business Summary**: "Full-stack developer specializing in modern web applications..."
   - **Technical Summary**: "Expert in React, Next.js, TypeScript, Node.js..."
   - **Years Experience**: `5`
   - **Specializations**: Add 3+ items (e.g., "Frontend Development" - Expert)
3. Click **"Publish"**

### 2. Add Skills

1. Click **"Skills"** → **"Create new"**
2. Add 5-10 skills:
   - Name: "React"
   - Category: "Frameworks"
   - Proficiency: "Expert"
3. Click **"Publish"**

### 3. Add Case Study

1. Click **"Case Studies"** → **"Create new"**
2. Fill in:
   - **Problem**: Describe the challenge
   - **Architecture**: System design
   - **Tech Stack**: Add 3-5 technologies
   - **Impact**: Add 2-4 metrics (e.g., "60% faster")
3. Click **"Publish"**

### 4. Add Project

1. Click **"Projects"** → **"Create new"**
2. Fill in:
   - **Title**: "E-commerce Platform"
   - **Slug**: Auto-generated
   - **Thumbnail**: Upload image (1200x630)
   - **Short Description**: Brief summary
   - **Case Study**: Select the case study you created
   - **AI Context**: Select AI context
   - **✅ Featured**: Check this (shows in carousel)
   - **Order**: `0` (lower = first)
   - **Tags**: Add technologies
3. Click **"Publish"**

---

## View in Portfolio

1. **Homepage**: http://localhost:3000 → See carousel
2. **Projects**: http://localhost:3000/projects → All projects
3. **Project Detail**: http://localhost:3000/projects/[slug] → Case study
4. **AI Chat**: http://localhost:3000/ai-personality → AI assistant
5. **CMS Studio**: https://YOUR_PROJECT_ID.sanity.studio → Manage content

---

## Troubleshooting

### "Dataset not found"
- Check `.env.local` has correct `NEXT_PUBLIC_SANITY_DATASET`

### "Project ID invalid"
- Project ID should be lowercase letters/numbers only
- No spaces or special characters

### Studio shows "Loading..."
- Check `.env.local` has correct credentials
- Restart dev server: `Ctrl+C` → `npm run dev`

---

## Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Deploy schemas (first time only)
cd sanity
npx sanity deploy

# Access studio (hosted)
https://YOUR_PROJECT_ID.sanity.studio
```

---

## What's Configured

✅ **Schema Types**:
- Projects (with featured flag for carousel)
- Case Studies (Problem → Architecture → Tech Stack → Impact)
- AI Context (Business & Technical summaries)
- Skills (categorized with proficiency levels)
- Testimonials (client endorsements)

✅ **Features**:
- Custom desk structure (featured projects first)
- Preview configuration
- Validation rules
- Default orderings

---

**Setup Complete!** 🎉

Start adding content at your Sanity Studio URL!
