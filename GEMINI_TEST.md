# 🧪 Gemini API Test

Quick test to verify your Gemini API credentials work before full implementation.

---

## What Was Created

**File**: `src/app/api/gemini-test/route.ts`

This is a Next.js API route that:
- Validates your `GEMINI_API_KEY` is configured
- Sends a test prompt to Gemini: "Hello Gemini! Introduce yourself in one short sentence."
- Returns the response as JSON
- Handles errors gracefully (invalid key, quota exceeded, etc.)

---

## How to Run Locally

### 1. Start Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`

### 2. Test the API

**Option A: Using curl (terminal)**
```bash
curl -X POST http://localhost:3000/api/gemini-test
```

**Option B: Using browser**
Visit: http://localhost:3000/api/gemini-test

**Option C: Using the homepage**
Visit: http://localhost:3000 and click the test link

---

## Expected Response

### Success (200 OK)

```json
{
  "success": true,
  "message": "Gemini API connection successful!",
  "testPrompt": "Hello Gemini! Introduce yourself in one short sentence.",
  "response": "Hello! I'm Gemini, an AI assistant developed by Google.",
  "model": "gemini-1.5-pro",
  "timestamp": "2026-02-23T12:00:00.000Z"
}
```

### Error: Missing API Key (500)

```json
{
  "success": false,
  "error": "GEMINI_API_KEY is not configured",
  "hint": "Check your .env.local file"
}
```

### Error: Invalid API Key (401)

```json
{
  "success": false,
  "error": "Invalid API key",
  "hint": "Check your GEMINI_API_KEY in .env.local"
}
```

---

## Troubleshooting

### "GEMINI_API_KEY is not configured"

**Solution**: Check `.env.local` file exists and contains:
```env
GEMINI_API_KEY=AIzaSyB-oPrsj59sO_zuNTFbMMeq7YUGtMEiOoc
```

### "Invalid API key"

**Solution**:
1. Verify the API key in `.env.local` is correct (no extra spaces)
2. Check API key starts with `AIza...`
3. Visit https://aistudio.google.com and verify your API key is active

### "API quota exceeded"

**Solution**:
1. Check your Gemini API quota at https://aistudio.google.com
2. Wait for quota to reset (typically per minute or per day)
3. Consider upgrading your API plan

### Server won't start

**Solution**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Next Steps

### ✅ If Test PASSES

Your Gemini API credentials are working! You can now:
1. Proceed with full implementation
2. Run `/sp.implement` to continue with Phase 1
3. Start building the AI Personality feature

### ❌ If Test FAILS

Fix the credential issue first:
1. Check error message for specific issue
2. Verify `.env.local` contains correct credentials
3. Test again until you get a success response

---

## Security Notes

- ✅ API key is server-side only (never exposed to client)
- ✅ `.env.local` is gitignored (never committed)
- ✅ Test endpoint is for development only (remove in production)

---

**Test created successfully!** 🎉

Run `npm run dev` and visit http://localhost:3000 to test.
