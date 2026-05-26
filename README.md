# Notesy

A tiny notes app used as the **evaluation target** for the IQ Source AI Code Reviewer hackathon (May 2026).

## What this is

A minimal Next.js + SQLite notes app. Users have notes; notes have titles, content, and view counts. There's a list view, a detail view, and a tiny REST API.

This repo exists so participants in the hackathon can point their AI code reviewer tools at real Pull Requests and see how their tool performs.

## Running locally

```bash
npm install
npm run seed   # creates notesy.db with 2 users and 4 notes
npm run dev    # http://localhost:3000
```

Requires Node.js 20+.

## Project structure

```
app/                # Next.js App Router
  api/              # REST endpoints
  notes/[id]/       # note detail page
  page.tsx          # notes list
lib/db.ts           # SQLite connection + schema
db/seed.ts          # seed script
```

## For hackathon participants

There are **open Pull Requests on this repo** with intentional issues across categories: security, correctness, performance, code quality. Your tool should be able to read a PR by URL and produce a useful review.

Your tool will be evaluated on **a private set of PRs that will be revealed Friday May 29 at 9:00 CR**. The currently-open PRs are practice — they share structure and difficulty with the eval set but are not the eval set itself.

## License

MIT.
