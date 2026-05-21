export type RiskItem = { risk: string; severity: string; mitigation: string; rollback: string };
export type CheckItem = { item: string; method: string; evidence: string };
export type RunbookInput = {
  projectName: string;
  tagline: string;
  githubUrl: string;
  demoUrl: string;
  environment: string;
  agentTool: string;
  modelSeries: string;
  taskGoal: string;
  scope: string;
  constraints: string;
  filesChanged: string;
  commands: string;
  dependencies: string;
  envVars: string;
  externalServices: string;
  verification: string;
  risks: RiskItem[];
  checks: CheckItem[];
};

const fallback = (value: string, alt: string) => value.trim() || alt;
const lines = (value: string) => value.split("\n").map((v) => v.trim()).filter(Boolean);
const bullets = (value: string, alt: string) => {
  const items = lines(value);
  return items.length ? items.map((item) => `- ${item}`).join("\n") : `- ${alt}`;
};
const codeBlock = (value: string, alt: string) => `\`\`\`bash\n${fallback(value, alt)}\n\`\`\``;

export function generateRunbook(data: RunbookInput) {
  const riskRows = data.risks.filter((item) => item.risk || item.mitigation || item.rollback).map((item, index) => `${index + 1}. **${fallback(item.risk, "Unspecified risk")}**\n   - Severity: ${fallback(item.severity, "medium")}\n   - Mitigation: ${fallback(item.mitigation, "Define mitigation before execution.")}\n   - Rollback: ${fallback(item.rollback, "Revert changes and redeploy the last known good version.")}`).join("\n") || "1. **Unverified agent changes**\n   - Severity: medium\n   - Mitigation: Run build, tests, and manual QA before deploy.\n   - Rollback: Revert the commit and redeploy the previous version.";

  const checkRows = data.checks.filter((item) => item.item || item.method || item.evidence).map((item, index) => `${index + 1}. **${fallback(item.item, "Verification item")}**\n   - Method: ${fallback(item.method, "Manual review")}\n   - Evidence: ${fallback(item.evidence, "Screenshot, terminal log, or public URL")}`).join("\n") || "1. **Production smoke test**\n   - Method: Open the live demo and complete the primary user flow.\n   - Evidence: Demo URL or screenshot.";

  return `# ${fallback(data.projectName, "AgentRunbook Project")} Runbook\n\n## Summary\n${fallback(data.projectName, "This project")} is ${fallback(data.tagline, "an AI-agent-assisted software project")} prepared for the ${fallback(data.environment, "staging")} environment. The goal is to make agent execution clear, reviewable, and recoverable.\n\n## Public Links\n- GitHub: ${fallback(data.githubUrl, "Not provided yet")}\n- Live demo: ${fallback(data.demoUrl, "Not deployed yet")}\n\n## Agent Workflow\n- Agent tool: ${fallback(data.agentTool, "Hermes Agent")}\n- Model series: ${fallback(data.modelSeries, "Routed models")}\n- Task goal: ${fallback(data.taskGoal, "Plan, implement, verify, and document the project change.")}\n\n## Scope\n${fallback(data.scope, "Define the smallest useful change that can be reviewed and shipped safely.")}\n\n## Constraints\n${bullets(data.constraints, "Do not ship unverified code or expose secrets.")}\n\n## Expected Files / Areas Changed\n${bullets(data.filesChanged, "List files or folders before execution.")}\n\n## Dependencies\n${bullets(data.dependencies, "No new dependencies expected.")}\n\n## Environment Variables\n${bullets(data.envVars, "No environment variables required for MVP.")}\n\n## External Services\n${bullets(data.externalServices, "Vercel deployment only.")}\n\n## Execution Commands\n${codeBlock(data.commands, "corepack enable\npnpm install\npnpm build")}\n\n## Risks and Mitigations\n${riskRows}\n\n## Rollback Strategy\nIf verification fails, stop deployment, revert the failing commit, restore the last known good environment variables, and redeploy the previous successful build.\n\n## Verification Plan\n${fallback(data.verification, "Run the production build, open the deployed app, test the primary flow, and capture evidence.")}\n\n## Verification Checklist\n${checkRows}\n\n## Reviewer Notes\nThis runbook is generated so a human reviewer can inspect what the agent was asked to do, what commands were run, how risk was handled, and which evidence proves the result is safe to ship.\n`;
}

export function generateReviewerChecklist(data: RunbookInput) {
  return `# ${fallback(data.projectName, "AgentRunbook Project")} Reviewer Checklist\n\n## Project Identity\n- [ ] Repository is public or accessible: ${fallback(data.githubUrl, "add GitHub URL")}\n- [ ] Demo is accessible: ${fallback(data.demoUrl, "add demo URL")}\n- [ ] Environment is clear: ${fallback(data.environment, "staging/production")}\n\n## Agent Scope\n- [ ] Agent tool is documented: ${fallback(data.agentTool, "Hermes Agent")}\n- [ ] Task goal is specific: ${fallback(data.taskGoal, "add task goal")}\n- [ ] Files or areas changed are listed\n- [ ] Constraints are documented\n\n## Execution\n- [ ] Commands are reproducible\n- [ ] Dependencies are listed\n- [ ] Environment variables do not expose secrets\n- [ ] External services are identified\n\n## Risk Review\n- [ ] Risks have mitigation notes\n- [ ] Rollback plan is understandable\n- [ ] Human verification is required before production deploy\n\n## Evidence\n- [ ] Build output captured\n- [ ] Test output captured\n- [ ] Screenshot or demo link captured\n- [ ] Final runbook exported as Markdown\n`;
}

export function generateDeploymentNotes(data: RunbookInput) {
  return `# ${fallback(data.projectName, "AgentRunbook Project")} Deployment Notes\n\nTarget environment: ${fallback(data.environment, "Vercel production")}\n\n## Preflight\n${bullets(data.constraints, "Confirm no secrets are committed and scope is reviewable.")}\n\n## Commands\n${codeBlock(data.commands, "corepack enable\npnpm install\npnpm build")}\n\n## Verify\n${fallback(data.verification, "Open the live deployment and complete the primary flow.")}\n\n## Rollback\nRevert to the last known good commit and redeploy. If environment variables changed, restore the previous values first.\n`;
}
