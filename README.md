# CareerCRM — AI-Powered Job Application & Career CRM

A full-stack AI-powered command center for managing every stage of your job hunt.

## Features

- **Kanban Pipeline** — Drag-and-drop job application tracking (8 stages)
- **AI Resume Tailoring** — Rewrites bullet points to match job descriptions
- **AI Cover Letter Generator** — Unique, non-generic letters per application
- **Interview Prep** — AI-generated questions, practice mode, company research
- **Salary Coach** — Negotiation scripts based on offer details
- **Contacts CRM** — Network tracking with interaction logs
- **Analytics Dashboard** — Funnel metrics, stage breakdown, conversion rates

## Tech Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui-inspired components
- Prisma ORM + PostgreSQL
- OpenAI GPT-4o (AI features)
- Clerk (Auth — Google/Linkedin OAuth)
- Resend (Email reminders)

## Getting Started

```bash
# 1. Clone and install
git clone <repo>
cd career-crm
npm install

# 2. Start local Postgres
docker compose up -d

# 3. Set up environment
cp .env.example .env
# Fill in: DATABASE_URL, Clerk keys, OPENAI_API_KEY

# 4. Run migrations
npx prisma migrate dev

# 5. Start dev server
npm run dev
```

## Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `OPENAI_API_KEY` | OpenAI API key (GPT-4o) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (optional) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service key (optional) |
| `RESEND_API_KEY` | Resend API key (email reminders) |
| `NEXT_PUBLIC_APP_URL` | App URL for emails |

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import to Vercel
3. Set environment variables
4. Deploy with `npm run build`

## Project Structure

```
src/
├── app/
│   ├── api/          # API routes (jobs, resume, cover-letter, interview, contacts, analytics)
│   ├── dashboard/    # Protected pages (kanban, jobs, resume-builder, cover-letters, interview-prep, contacts, analytics, settings)
│   └── page.tsx      # Landing page
├── components/
│   └── kanban/       # KanbanBoard, JobCard
├── lib/
│   ├── ai.ts         # OpenAI integration (tailoring, matching, generation)
│   ├── auth.ts       # Auth middleware
│   └── db.ts         # Prisma client
└── types/
    └── index.ts      # Shared types
prisma/
└── schema.prisma     # Full database schema (15 models)
```

## API Routes

| Route | Description |
|---|---|
| `POST /api/jobs` | Create application |
| `GET /api/jobs` | List applications (with filters) |
| `PATCH /api/jobs/:id` | Update status / details |
| `DELETE /api/jobs/:id` | Delete application |
| `POST /api/resume` | Tailor, score, save resume |
| `POST /api/cover-letter` | Generate / save cover letter |
| `POST /api/interview` | Questions, research, feedback |
| `GET/POST /api/contacts` | Contact CRM |
| `GET /api/analytics` | Dashboard metrics |
