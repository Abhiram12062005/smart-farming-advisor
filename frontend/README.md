# SmartFarm AI — Next.js Frontend

A clean, production-ready chat UI for the SmartFarm AI fine-tuned TinyLlama model.

## Features

- **Streaming responses** — tokens appear in real time as the model generates
- **Structured markdown rendering** — sections, bold key-value pairs, tables, bullet lists, code blocks
- **8 quick-prompt buttons** — crop recommendation, profit estimate, equipment, govt schemes, pest control, crop calendar, soil, irrigation
- **Add context panel** — expandable second textarea for soil data, farm details etc.
- **Live model status** — sidebar pings FastAPI `/health` every 15 s and shows green/red
- **Responsive** — sidebar hidden on mobile, full layout on desktop
- **Stop generation** — cancel mid-stream at any time

## Prerequisites

- Node.js 18+
- FastAPI backend running on port 8000 (see `../api/`)

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
src/
├── app/
│   ├── api/chat/route.ts   # Next.js proxy → FastAPI
│   ├── page.tsx             # Main chat page
│   ├── layout.tsx           # Fonts + metadata
│   └── globals.css          # Tailwind + custom styles
├── components/
│   ├── ChatInput.tsx        # Two-field input with streaming stop
│   ├── MarkdownMessage.tsx  # Structured markdown renderer
│   ├── MessageBubble.tsx    # User + AI message bubbles
│   ├── QuickPrompts.tsx     # Category-coloured quick prompt pills
│   └── Sidebar.tsx          # Model info + live status
├── hooks/
│   └── useSmartFarm.ts      # SSE streaming hook
├── lib/
│   ├── format.ts            # Post-processes raw model output → structured markdown
│   └── prompts.ts           # 8 quick prompt definitions
└── types/
    └── index.ts             # Shared TypeScript types
```

## Environment

No `.env` needed for local dev. For production, set the FastAPI URL in `src/app/api/chat/route.ts`:

```ts
const upstream = await fetch('https://your-api-domain.com/generate', ...)
```

## Build for production

```bash
npm run build
npm start
```
