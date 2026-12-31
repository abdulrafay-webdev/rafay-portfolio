# Sanity CMS Quick Setup Guide

**Time**: 10 minutes

---

## Step 1: Create Sanity Account (3 min)

1. Visit **https://sanity.io**
2. Click **"Sign Up"** → Use Google (fastest)
3. Verify email

---

## Step 2: Create Project (2 min)

1. Click **"+ New Project"**
2. Fill in:
   - **Project name**: `Abdul Rafay Portfolio`
   - **Dataset name**: `production`
   - **Data region**: Choose closest to you
3. Click **"Create project"**

---

## Step 3: Get Credentials (2 min)

1. Go to **Settings** → **API**
2. Copy **Project ID** (e.g., `abc12345`)
3. Click **"+ Add API token"**:
   - Name: `Portfolio CMS`
   - Permissions: **Editor**
4. **Copy the token** (save it!)

---

## Step 4: Configure Project (3 min)

### Update main `.env.local`:

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=abc12345
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=sk...your_token_here

# Gemini API (already configured)
GEMINI_API_KEY=AIzaSyBeRZjafQY3YtIbuZfziS1ohy7UxeiaJes
```

### Update `sanity/.env`:

```env
SANITY_STUDIO_PROJECT_ID=abc12345
SANITY_STUDIO_DATASET=production
```

---

## Step 5: Deploy Schemas (2 min)

```bash
cd sanity
npx sanity deploy
```

When prompted:
- Select project: `Abdul Rafay Portfolio`
- Deploy path: Press Enter (default: `rafay-portfolio`)
- Dataset: Press Enter (default: `production`)

Wait for: ✅ **Deployed!**

---

## Step 6: Access Studio

Open in browser:
**https://abc12345.sanity.studio** (replace with your project ID)

---

## Step 7: Add Content

### First: AI Context (Required for AI Chat)

1. Click **"AI Context"** → **"Create new"**
2. Fill in:
   - Business Summary: "Full-stack developer..."
   - Technical Summary: "Expert in React, Next.js..."
   - Years Experience: `5`
   - Specializations: Add 3+ items
3. Click **"Publish"**

### Second: Add a Skill

1. Click **"Skills"** → **"Create new"**
2. Name: "React", Category: "Frameworks", Level: "Expert"
3. Click **"Publish"**

### Third: Add Case Study

1. Click **"Case Studies"** → **"Create new"**
2. Fill in all 4 sections
3. Click **"Publish"**

### Fourth: Add Project

1. Click **"Projects"** → **"Create new"**
2. Fill in details
3. ✅ Check **"Featured"** (for carousel)
4. Click **"Publish"**

---

## Step 8: View in Portfolio

```bash
npm run dev
```

Visit:
- **Homepage**: http://localhost:3000 → See carousel
- **Projects**: http://localhost:3000/projects
- **AI Chat**: http://localhost:3000/ai-personality
- **Studio**: https://YOUR_PROJECT_ID.sanity.studio

---

## Troubleshooting

### "Project ID not found"
- Check `sanity/.env` has correct `SANITY_STUDIO_PROJECT_ID`
- Restart terminal after updating .env

### "Dataset not found"
- Dataset must be `production` (case-sensitive)

### "API token invalid"
- Token must have **Editor** permissions
- No extra spaces in `.env.local`

---

## Commands Reference

```bash
# Deploy schemas (first time)
cd sanity
npx sanity deploy

# Start dev server
npm run dev

# Build production
npm run build
```

---

**Done!** 🎉 Your CMS is ready!
