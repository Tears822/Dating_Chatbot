# AI Companion – MVP

GPT-based AI companion with personality, basic memory, and streaming responses. Built with **Next.js** (frontend) and **TypeScript** (backend).

## Features

- **Streaming responses** – tokens stream from the API to the UI in real time
- **Personality & emotions** – companion-style tone (caring, playful, natural)
- **Basic memory** – user context stored in PostgreSQL, reused in conversations
- **Mobile-friendly** – simple chat UI, works on small screens
- **Clean structure** – layered backend, typed API, reusable frontend components

## Project structure

```
├── backend/          # TypeScript API (Express)
│   ├── prisma/       # Schema and migrations
│   └── src/
│       ├── config/   # Env validation
│       ├── lib/      # Prisma client
│       ├── repositories/  # DB access
│       ├── routes/   # HTTP routes
│       ├── services/ # OpenAI + chat logic
│       └── types/
├── frontend/         # Next.js 14 (App Router)
│   └── src/
│       ├── app/      # Layout, page, globals
│       ├── components/
│       ├── lib/      # API client
│       └── types/
├── .env.example
└── README.md
```

## Prerequisites

- Node.js 18+
- PostgreSQL
- OpenAI API key

## Setup

1. **Clone and install**

   ```bash
   cd Chatbot
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env` in the project root and set:

   - `OPENAI_API_KEY` – your OpenAI API key
   - `DATABASE_URL` – PostgreSQL connection string (e.g. `postgresql://user:pass@localhost:5432/ai_companion`)

3. **Database**

   Ensure PostgreSQL is running. Then create the app database and tables:

   **Option A – PostgreSQL already running**

   ```bash
   npm run db:generate
   npm run db:create   # creates DB from DATABASE_URL if missing
   npm run db:push    # creates/updates tables
   ```

   **Option B – Start PostgreSQL with Docker**

   ```bash
   docker run -d --name ai-companion-db -e POSTGRES_USER=user -e POSTGRES_PASSWORD=password -e POSTGRES_DB=ai_companion -p 5432:5432 postgres:16-alpine
   ```

   Then in `.env` set:

   `DATABASE_URL=postgresql://user:password@localhost:5432/ai_companion`

   Then:

   ```bash
   npm run db:generate
   npm run db:push
   ```

4. **Run**

   - API: `npm run dev:api` (default: http://localhost:4000)
   - Frontend: `npm run dev:web` (default: http://localhost:3000)

   Or both: `npm run dev`

5. **Frontend env (optional)**

   If the API is not on `http://localhost:4000`, set in `.env.local` at project root:

   ```
   NEXT_PUBLIC_API_URL=http://localhost:4000
   ```

## Running on a VPS

When the app runs on a VPS, the browser must call the API using the **server’s address**, not localhost.

1. **Backend `.env` (on the VPS)**  
   Set `CORS_ORIGIN` to the URL where the frontend is served (so the API accepts requests from the browser):
   ```env
   CORS_ORIGIN=http://YOUR_VPS_IP:3000
   ```
   If you use a domain: `CORS_ORIGIN=https://your-domain.com`

2. **Frontend – API URL**  
   Create or edit **`frontend/.env.local`** (Next.js loads env from the frontend folder) and set the API base URL to your VPS IP and API port:
   ```env
   NEXT_PUBLIC_API_URL=http://YOUR_VPS_IP:4000
   ```
   Example: if the VPS IP is `95.216.34.244` and the API runs on port 4000:
   ```env
   NEXT_PUBLIC_API_URL=http://95.216.34.244:4000
   ```

3. **Rebuild the frontend** after changing `NEXT_PUBLIC_*` (it’s baked in at build time):
   ```bash
   npm run build:web
   ```
   Then run or restart the frontend (e.g. `npm run start:web` or `npm run dev:web`).

Result: users open `http://YOUR_VPS_IP:3000`, and the app sends API requests to `http://YOUR_VPS_IP:4000`.

## API

- `GET /health` – health check
- `POST /api/chat/stream` – streaming chat  
  - Body: `{ "message": "…", "userId": "optional" }`  
  - Response: plain text stream; header `X-User-Id` set for persistence

## Tech stack

- **Backend:** Express, TypeScript, Prisma, OpenAI SDK, Zod
- **Frontend:** Next.js 14, React, TypeScript, Tailwind CSS

## License

Private / as per project agreement.
