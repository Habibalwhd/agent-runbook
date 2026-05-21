# AgentRunbook

**Deployment-ready runbooks for AI agent builders.**

AgentRunbook is a local-first web app that helps builders turn messy AI agent plans, terminal commands, risk notes, rollback steps, and verification evidence into reviewer-ready Markdown runbooks.

![AgentRunbook screenshot](public/screenshot.png)

## Live project
- Live demo: https://agent-runbook.vercel.app
- Builder: https://agent-runbook.vercel.app/builder
- Examples: https://agent-runbook.vercel.app/examples
- PRD: https://agent-runbook.vercel.app/PRD.md
- GitHub repository: https://github.com/Habibalwhd/agent-runbook

## Why this matters
AI agents can plan, code, debug, and deploy quickly, but the operational trail is often scattered. AgentRunbook makes the work reviewable by documenting what the agent was asked to do, which commands were run, what could fail, how to recover, and which evidence proves the result is safe to ship.

## What it generates
- Agent execution runbook
- Reviewer checklist
- Deployment notes

## MVP capabilities
- Capture project profile and public links
- Record agent tool, model series, task goal, scope, and constraints
- List commands, dependencies, environment variables, and external services
- Add risks with severity, mitigation, and rollback
- Add verification checks mapped to evidence
- Copy or download Markdown output
- Run fully in the browser with no login, database, or API key required

## Product flow
1. Open `/builder`
2. Enter project and agent task details
3. Add execution commands, risks, and verification checks
4. Generate runbook, reviewer checklist, or deployment notes
5. Copy or download the final Markdown output

## Pages
- `/` - landing page
- `/builder` - interactive runbook builder
- `/examples` - sample runbooks
- `/PRD.md` - public product requirements document

## Tech stack
- Next.js 15
- React 19
- TypeScript
- Client-side state
- Vercel deployment
- pnpm

## Run locally
```bash
corepack enable
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Production build
```bash
pnpm build
```

## Project structure
```text
app/                       Next.js routes
app/builder/               Interactive runbook builder
app/examples/              Example runbook gallery
lib/generate-runbook.ts    Markdown generators
public/examples/           Markdown samples
docs/                      Architecture and workflow notes
PRD.md                     Product requirements
vercel.json                Deployment commands
```

## Current scope
This is an MVP focused on fast runbook creation. It does not include auth, database persistence, AI API calls, file uploads, or automatic deployment.
