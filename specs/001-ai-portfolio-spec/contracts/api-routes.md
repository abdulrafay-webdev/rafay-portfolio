# API Contracts: AI-Powered Portfolio

**Feature**: 001-ai-portfolio-spec  
**Created**: 2026-02-23  
**Base URL**: `/api` (Next.js Route Handlers)

---

## Endpoint: POST /api/ai/chat

**Purpose**: Send a message to the AI Personality assistant and receive a streamed response

**Request**:
```typescript
{
  message: string;      // User's message (max 1000 chars)
  mode: 'business' | 'technical';  // AI response mode
  projectId?: string;   // Optional: context for specific project
}
```

**Response**: `200 OK` - Streaming (Server-Sent Events)
```
Content-Type: text/event-stream

data: Hello! How can I help you learn about Abdul's experience?

data: With AI projects...
data:  he has delivered...
data:  multiple solutions...
```

**Error Responses**:

| Status | Body | Description |
|--------|------|-------------|
| 400 | `{ error: "Invalid request", details: string[] }` | Missing/invalid fields |
| 429 | `{ error: "Rate limit exceeded", retryAfter: number }` | Too many requests |
| 500 | `{ error: "AI service unavailable" }` | Gemini API error |
| 503 | `{ error: "Service temporarily unavailable" }` | Maintenance mode |

**Rate Limits**:
- 10 requests per minute per IP
- 100 requests per hour per IP

**Example Request**:
```typescript
const response = await fetch('/api/ai/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: "What's your experience with AI projects?",
    mode: "technical"
  })
});

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  const chunk = decoder.decode(value);
  console.log(chunk); // "data: Hello!..."
}
```

---

## Endpoint: GET /api/ai/context

**Purpose**: Fetch AI context from Sanity (internal use, not exposed to client)

**Authentication**: Requires Sanity API token (server-side only)

**Response**: `200 OK`
```typescript
{
  businessSummary: string;
  technicalSummary: string;
  yearsExperience: number;
  specializations: Array<{ name: string; level: string }>;
  notableProjects?: Array<{ title: string; description: string }>;
}
```

**Caching**: ISR with 1-hour revalidation

---

## Endpoint: GET /api/projects

**Purpose**: Fetch all featured projects for carousel (optional caching layer)

**Query Parameters**:
- `featured?: boolean` - Filter featured projects only (default: true)
- `limit?: number` - Maximum projects to return (default: 10)

**Response**: `200 OK`
```typescript
{
  projects: Array<{
    _id: string;
    title: string;
    slug: { current: string };
    thumbnail: { url: string; alt: string };
    shortDescription: string;
    order: number;
  }>;
}
```

**Caching**: ISR with 1-hour revalidation

---

## Endpoint: POST /api/revalidate

**Purpose**: Trigger ISR revalidation (webhook from Sanity)

**Authentication**: Requires secret token via header

**Headers**:
```
Authorization: Bearer <REVALIDATION_SECRET>
```

**Request**:
```typescript
{
  paths: string[];  // Paths to revalidate, e.g., ["/", "/projects/my-project"]
}
```

**Response**: `200 OK`
```typescript
{
  revalidated: true;
  paths: string[];
}
```

**Error Responses**:

| Status | Body | Description |
|--------|------|-------------|
| 401 | `{ error: "Unauthorized" }` | Missing/invalid token |
| 400 | `{ error: "Invalid paths" }` | Malformed request |
| 500 | `{ error: "Revalidation failed" }` | Internal error |

**Setup**:
1. Generate secret: `openssl rand -hex 32`
2. Add to `.env.local`: `REVALIDATION_SECRET=your_secret`
3. Configure Sanity webhook to call this endpoint on publish

---

## Endpoint: GET /api/health

**Purpose**: Health check for monitoring and uptime verification

**Response**: `200 OK`
```typescript
{
  status: 'healthy';
  timestamp: string;
  version: string;  // App version from package.json
  services: {
    sanity: 'connected' | 'disconnected';
    gemini: 'connected' | 'disconnected';
  };
}
```

**Use Cases**:
- Vercel health checks
- Uptime monitoring (UptimeRobot, Pingdom)
- CI/CD deployment verification

---

## Request/Response Flow Diagrams

### AI Chat Flow

```
┌──────────┐
│  Client  │
└────┬─────┘
     │ POST /api/ai/chat
     │ { message, mode }
     ▼
┌─────────────────────────────┐
│  /api/ai/chat (Route Handler) │
└────┬────────────────────────┘
     │
     ├─► Fetch context from Sanity
     │   (GET /api/ai/context)
     │
     ├─► Build system prompt
     │   (inject context + mode)
     │
     ├─► Call Gemini API
     │   (streaming)
     │
     └─► Stream response to client
         (Server-Sent Events)
```

### ISR Revalidation Flow

```
┌──────────┐
│  Sanity  │
│  CMS     │
└────┬─────┘
     │ Content Published
     │ (Webhook)
     ▼
┌─────────────────────────┐
│ POST /api/revalidate    │
│ Authorization: Bearer   │
│ { paths: ["/"] }        │
└────┬────────────────────┘
     │
     ├─► Verify token
     │
     ├─► Revalidate paths
     │   (Next.js ISR)
     │
     └─► Return success
```

---

## Error Handling Strategy

**Client-Side Error Handling**:
```typescript
async function handleAIChat(message: string, mode: Mode) {
  try {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, mode }),
    });

    if (!response.ok) {
      const error = await response.json();
      
      if (response.status === 429) {
        return {
          error: `Rate limit exceeded. Try again in ${error.retryAfter} seconds.`,
        };
      }
      
      if (response.status === 503) {
        return {
          error: 'AI assistant is temporarily unavailable. Please contact us directly.',
        };
      }
      
      throw new Error(error.error || 'Unknown error');
    }

    return { response, stream: response.body };
  } catch (err) {
    return {
      error: 'Failed to connect to AI assistant. Please try again.',
    };
  }
}
```

**Server-Side Error Handling**:
```typescript
// src/app/api/ai/chat/route.ts
export async function POST(req: Request) {
  try {
    // Validate request
    const body = await req.json();
    const validation = validateRequest(body);
    
    if (!validation.valid) {
      return Response.json(
        { error: 'Invalid request', details: validation.errors },
        { status: 400 }
      );
    }

    // Fetch context
    const context = await fetchAIContext();
    
    if (!context) {
      return Response.json(
        { error: 'AI service unavailable' },
        { status: 500 }
      );
    }

    // Call Gemini API
    const result = await generateResponse(body.message, body.mode, context);
    
    return streamResponse(result);
  } catch (error) {
    console.error('AI chat error:', error);
    
    return Response.json(
      { error: 'AI service unavailable' },
      { status: 500 }
    );
  }
}
```

---

## Security Considerations

**Input Validation**:
- Sanitize user messages (prevent prompt injection)
- Enforce message length limits (max 1000 chars)
- Validate mode parameter (enum check)

**API Key Protection**:
- Gemini API key: Server-side only (`.env.local`)
- Sanity API token: Server-side only (`.env.local`)
- Never expose keys in client-side code

**CORS Configuration**:
```typescript
// next.config.ts
export default {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: process.env.ALLOWED_ORIGIN || '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      },
    ];
  },
};
```

**Rate Limiting**:
- Use Vercel KV or custom middleware
- Track by IP address
- Return `Retry-After` header on 429

---

## Testing Contracts

**Unit Tests**:
```typescript
// tests/api/ai-chat.test.ts
describe('POST /api/ai/chat', () => {
  it('returns 400 for missing message', async () => {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ mode: 'business' }),
    });
    expect(response.status).toBe(400);
  });

  it('returns 400 for invalid mode', async () => {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message: 'Hello', mode: 'invalid' }),
    });
    expect(response.status).toBe(400);
  });

  it('streams response for valid request', async () => {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message: 'Hello', mode: 'business' }),
    });
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('text/event-stream');
  });
});
```

---

## Next Steps

1. ✅ API contracts defined
2. Create Sanity schemas in `contracts/sanity-schemas/`
3. Write quickstart.md for onboarding
