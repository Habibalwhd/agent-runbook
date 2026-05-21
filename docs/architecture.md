# Architecture

AgentRunbook MVP is a client-side Next.js application.

## Layers
- UI routes: landing, builder, examples.
- Builder state: React local state.
- Generation engine: deterministic TypeScript functions in `lib/generate-runbook.ts`.
- Export: browser Blob download and clipboard copy.
- Deployment: Vercel static/server-rendered Next.js app.

## Why local-first
The MVP does not need accounts, database, or API keys. Keeping generation deterministic makes the app cheap to host, easy to inspect, and safe to use for public grant/hackathon proof.

## Future Extensions
- Optional AI rewrite route for clearer runbooks.
- GitHub repository analyzer.
- Terminal log parser.
- PDF export.
- Saved workspaces.
