# Chat Sales Assistant

Generate WhatsApp sales content for small businesses. Fill in your details, pick a generator, copy the output, paste into WhatsApp.

No WhatsApp API. No automatic sending. No database. No auth.

---

## Product spec

### User flow

1. User opens the app.
2. User fills in the business details form (name, type, product, price, tone, goal, etc.).
3. User optionally saves the form to localStorage so it persists across sessions.
4. User scrolls to any of the 4 generator sections.
5. User picks generator-specific options (scenario, time window, promo type, etc.).
6. User clicks Generate.
7. The app calls POST /api/generate with the form data and options.
8. Output appears below the button as cards.
9. User clicks Copy on any card to copy the text to clipboard.
10. User pastes into WhatsApp.

### 4 outputs

**Status posts** - 7 daily WhatsApp Status posts varying across teasers, reminders, offers, tips, and social proof prompts.

**Enquiry replies** - 3 variants (short, detailed, closing) for 6 common customer scenarios: price question, delivery query, discount request, location query, "I'll come back later", and payment details request.

**Follow-up messages** - 2 variants for customers who went quiet after 24h, 48h, 7 days, or 30+ days.

**Broadcast messages** - 3 broadcast messages for a chosen promo type (discount, new product, limited stock, restock, seasonal) with a selectable broadcast tone.

---

## Setup

### Prerequisites

- Node.js 18+
- An Anthropic API key

### Install

```bash
git clone <repo-url>
cd chat-sales-assistant
npm install
```

### Environment variables

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and set your key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

---

## Project structure

```
/app
  /api/generate/route.ts   - Single API route handling all 4 actions
  /page.tsx                - Main page with form and all 4 generators
  /layout.tsx              - Root layout with fonts
  /globals.css             - All styles

/components
  InputForm.tsx            - Business details form with localStorage persistence
  GeneratorSection.tsx     - Reusable section wrapper with generate/copy logic
  OutputCard.tsx           - Individual message card with copy button

/lib
  types.ts                 - All TypeScript types
  validation.ts            - Zod schemas for request validation
  llmClient.ts             - Anthropic API wrapper with JSON retry logic
  rateLimit.ts             - In-memory per-IP rate limiter (20 req/min)
  prompts/
    status.ts              - Status post prompt builder
    replies.ts             - Enquiry reply prompt builder
    followups.ts           - Follow-up prompt builder
    broadcast.ts           - Broadcast prompt builder
```

---

## API

### POST /api/generate

All generators use a single endpoint.

**Request body:**

```json
{
  "action": "status" | "replies" | "followups" | "broadcast",
  "inputs": { ...BusinessInputs },
  "options": { ...action-specific options }
}
```

**Response:**

```json
{
  "action": "status",
  "result": {
    "days": [
      { "day": 1, "text": "..." },
      ...
    ]
  }
}
```

See `lib/types.ts` for the full schema of each result shape.

**Rate limiting:** 20 requests per IP per minute. Returns 429 on breach.

---

## Deploy notes

### Vercel (recommended)

1. Push to GitHub.
2. Import into Vercel.
3. Add `ANTHROPIC_API_KEY` in Project Settings > Environment Variables.
4. Deploy.

The in-memory rate limiter resets on each serverless function cold start. For production use with high traffic, replace with a Redis-backed solution (e.g. Upstash).

### Other platforms

Set `ANTHROPIC_API_KEY` as an environment variable and run `npm run build && npm start`.

---

## Constraints and content rules

Prompt templates enforce:

- No income claims or guaranteed results
- No fabricated scarcity
- No sensitive personal attribute targeting
- Straight quotes only
- Short, WhatsApp-ready message lengths
- Minimal emoji usage
