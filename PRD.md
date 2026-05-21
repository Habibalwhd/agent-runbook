# PRD - AgentRunbook

## Overview
AgentRunbook is a local-first web app that turns AI agent task plans, execution commands, risk notes, rollback steps, and verification evidence into deployment-ready Markdown runbooks.

## Problem
AI builders increasingly use agents to plan, code, debug, and deploy. The work can be fast, but the operational trail is often unclear. Reviewers and maintainers need to know what the agent was asked to do, what commands were run, what could go wrong, and how the result was verified.

## Goals
- Generate a runbook in under three minutes.
- Produce reviewer checklists and deployment notes from the same input.
- Make AI agent execution reviewable, repeatable, and recoverable.
- Run publicly without login, database, or API key for the MVP.
- Deploy easily to Vercel.

## Non-Goals
- No authentication or team workspace in the MVP.
- No permanent file storage.
- No automatic deployment or external command execution.
- No secret collection.

## MVP Features
1. Project profile form.
2. Agent task scope capture.
3. Execution commands and dependency notes.
4. Risk, mitigation, and rollback register.
5. Verification checklist.
6. Markdown generators for runbook, reviewer checklist, and deployment notes.
7. Example gallery and public sample.

## Success Criteria
- The app builds locally with Next.js.
- The builder can generate and download Markdown.
- The repository includes README, PRD, docs, and examples.
- The live demo can be used as proof that the agent runbook workflow exists.
