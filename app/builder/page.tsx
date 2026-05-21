"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { generateDeploymentNotes, generateReviewerChecklist, generateRunbook, RunbookInput } from "@/lib/generate-runbook";

const blankRisk = { risk: "", severity: "medium", mitigation: "", rollback: "" };
const blankCheck = { item: "", method: "", evidence: "" };

const sample: RunbookInput = {
  projectName: "AgentRunbook",
  tagline: "a deployment runbook generator for AI agent builders",
  githubUrl: "https://github.com/Habibalwhd/agent-runbook",
  demoUrl: "https://agent-runbook.vercel.app",
  environment: "Vercel production",
  agentTool: "Hermes Agent + Codex",
  modelSeries: "Routed models",
  taskGoal: "Build a local-first Next.js MVP that generates runbooks, reviewer checklists, and deployment notes for agent-assisted projects.",
  scope: "Create landing, builder, examples, deterministic Markdown generators, PRD, docs, and Vercel config. Do not add auth, database, payments, or external API calls in the MVP.",
  constraints: "Do not expose secrets\nKeep output deterministic\nKeep deploy Vercel-compatible\nPrefer small reviewable changes",
  filesChanged: "app/page.tsx\napp/builder/page.tsx\nlib/generate-runbook.ts\ndocs/architecture.md\nPRD.md",
  commands: "corepack enable\npnpm install\npnpm build\npnpm dev",
  dependencies: "Next.js\nReact\nTypeScript\nlucide-react",
  envVars: "None required for MVP",
  externalServices: "GitHub repository\nVercel deployment",
  verification: "Run the production build, open /builder, load sample data, generate each output mode, copy text, and download Markdown.",
  risks: [
    { risk: "Generated runbook is too vague", severity: "medium", mitigation: "Use specific prompts, file paths, commands, checks, and evidence fields.", rollback: "Restore previous generator template and re-test output." },
    { risk: "Vercel build fails", severity: "high", mitigation: "Pin Node 20, use pnpm install command, and run pnpm build locally before deploy.", rollback: "Revert failing commit and redeploy last successful build." },
  ],
  checks: [
    { item: "Builder output generation", method: "Load sample and switch between output modes", evidence: "Screenshot or copied Markdown" },
    { item: "Production build", method: "Run pnpm build", evidence: "Terminal build output" },
  ],
};

export default function BuilderPage() {
  const [data, setData] = useState<RunbookInput>({ ...sample, risks: [blankRisk], checks: [blankCheck] });
  const [mode, setMode] = useState<"runbook" | "review" | "deploy">("runbook");
  const [copied, setCopied] = useState(false);
  const output = useMemo(() => mode === "runbook" ? generateRunbook(data) : mode === "review" ? generateReviewerChecklist(data) : generateDeploymentNotes(data), [data, mode]);
  const update = (key: keyof RunbookInput, value: string) => setData((prev) => ({ ...prev, [key]: value }));
  const updateRisk = (index: number, key: string, value: string) => setData((prev) => ({ ...prev, risks: prev.risks.map((item, i) => i === index ? { ...item, [key]: value } : item) }));
  const updateCheck = (index: number, key: string, value: string) => setData((prev) => ({ ...prev, checks: prev.checks.map((item, i) => i === index ? { ...item, [key]: value } : item) }));
  const copy = async () => { await navigator.clipboard.writeText(output); setCopied(true); window.setTimeout(() => setCopied(false), 1400); };
  const download = () => { const blob = new Blob([output], { type: "text/markdown" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = mode === "runbook" ? "agent-runbook.md" : mode === "review" ? "reviewer-checklist.md" : "deployment-notes.md"; a.click(); URL.revokeObjectURL(url); };

  return <main>
    <nav className="nav"><div className="container nav-inner"><Link className="logo" href="/">AgentRunbook</Link><div className="nav-links"><Link href="/examples">Examples</Link><Link className="pill" href="/">Home</Link></div></div></nav>
    <section className="container section">
      <div className="section-title"><div><p className="kicker">local-first MVP</p><h2>Runbook Builder</h2></div><p className="title-note">Fill the agent task, execution plan, risks, and verification notes. Export reviewer-ready Markdown.</p></div>
      <div className="builder">
        <div className="panel">
          <button type="button" className="btn primary" onClick={() => setData(sample)}>Load agent ops sample</button>
          {[["projectName","Project name"],["tagline","Tagline"],["githubUrl","GitHub URL"],["demoUrl","Live demo URL"],["environment","Target environment"],["agentTool","Agent tool"],["modelSeries","Model series"]].map(([key,label]) => <div className="field" key={key}><label>{label}</label><input value={String(data[key as keyof RunbookInput])} onChange={(e)=>update(key as keyof RunbookInput, e.target.value)} /></div>)}
          {[["taskGoal","Task goal"],["scope","Scope"],["constraints","Constraints, one per line"],["filesChanged","Expected files/areas changed"],["commands","Execution commands"],["dependencies","Dependencies"],["envVars","Environment variables"],["externalServices","External services"],["verification","Verification plan"]].map(([key,label]) => <div className="field" key={key}><label>{label}</label><textarea className={key === "commands" ? "" : "mini"} value={String(data[key as keyof RunbookInput])} onChange={(e)=>update(key as keyof RunbookInput, e.target.value)} /></div>)}
          <h3>Risks</h3>
          {data.risks.map((item, index) => <div className="panel" key={`risk-${index}`} style={{marginBottom: 12}}><div className="field"><label>Risk</label><input value={item.risk} onChange={(e)=>updateRisk(index,"risk",e.target.value)} /></div><div className="field"><label>Severity</label><select value={item.severity} onChange={(e)=>updateRisk(index,"severity",e.target.value)}><option>low</option><option>medium</option><option>high</option></select></div><div className="field"><label>Mitigation</label><textarea className="mini" value={item.mitigation} onChange={(e)=>updateRisk(index,"mitigation",e.target.value)} /></div><div className="field"><label>Rollback</label><textarea className="mini" value={item.rollback} onChange={(e)=>updateRisk(index,"rollback",e.target.value)} /></div></div>)}
          <button type="button" className="btn" onClick={() => setData((prev) => ({ ...prev, risks: [...prev.risks, { ...blankRisk }] }))}>Add risk</button>
          <h3>Verification Checks</h3>
          {data.checks.map((item, index) => <div className="panel" key={`check-${index}`} style={{marginBottom: 12}}><div className="field"><label>Item</label><input value={item.item} onChange={(e)=>updateCheck(index,"item",e.target.value)} /></div><div className="field"><label>Method</label><textarea className="mini" value={item.method} onChange={(e)=>updateCheck(index,"method",e.target.value)} /></div><div className="field"><label>Evidence</label><input value={item.evidence} onChange={(e)=>updateCheck(index,"evidence",e.target.value)} /></div></div>)}
          <button type="button" className="btn" onClick={() => setData((prev) => ({ ...prev, checks: [...prev.checks, { ...blankCheck }] }))}>Add check</button>
        </div>
        <div className="panel"><div className="hero-actions" style={{marginTop: 0}}><button type="button" className={mode === "runbook" ? "btn primary" : "btn"} onClick={() => setMode("runbook")}>Runbook</button><button type="button" className={mode === "review" ? "btn primary" : "btn"} onClick={() => setMode("review")}>Reviewer Checklist</button><button type="button" className={mode === "deploy" ? "btn primary" : "btn"} onClick={() => setMode("deploy")}>Deployment Notes</button><button type="button" className="btn" onClick={copy}>{copied ? "Copied" : "Copy"}</button><button type="button" className="btn" onClick={download}>Download MD</button></div><pre className="panel output">{output}</pre></div>
      </div>
    </section>
  </main>;
}
