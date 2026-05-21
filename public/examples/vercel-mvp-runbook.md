# Vercel MVP Agent Runbook

## Summary
This sample describes how an AI agent ships a no-login Next.js MVP to Vercel with clear commands, risks, rollback, and verification notes.

## Public Links
- GitHub: https://github.com/Habibalwhd/agent-runbook
- Live demo: https://agent-runbook.vercel.app

## Agent Workflow
- Agent tool: Hermes Agent + Codex
- Model series: routed models
- Task goal: build a local-first runbook generator and deploy it publicly.

## Execution Commands
```bash
corepack enable
pnpm install
pnpm build
pnpm dev
```

## Risks and Mitigations
1. **Build failure**
   - Severity: high
   - Mitigation: run `pnpm build` locally before deploy.
   - Rollback: revert failing commit and redeploy previous build.

2. **Generated output is vague**
   - Severity: medium
   - Mitigation: require commands, file scope, evidence, and rollback fields.
   - Rollback: restore previous template and re-test sample output.

## Verification Checklist
1. Open `/builder`.
2. Load sample data.
3. Generate runbook, reviewer checklist, and deployment notes.
4. Copy and download Markdown.
5. Verify Vercel URL is public.
