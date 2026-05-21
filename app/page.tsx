import Link from "next/link";

const features = [
  ["Agent task scope", "Capture what the agent should do, which files it may touch, and what constraints it must respect."],
  ["Execution commands", "Document install, build, test, deploy, and smoke-test commands in a repeatable format."],
  ["Risk register", "List likely failures, severity, mitigation, and rollback steps before work is shipped."],
  ["Verification checklist", "Map every major claim to build logs, test output, screenshots, or public URLs."],
  ["Reviewer output", "Generate Markdown runbooks, reviewer checklists, and deployment notes for grants or audits."],
  ["Vercel-ready MVP", "Runs without login, database, or API key; deploys as a simple public proof artifact."],
];

export default function Home() {
  return <main>
    <nav className="nav"><div className="container nav-inner"><Link className="logo" href="/">AgentRunbook</Link><div className="nav-links"><a href="#features">Features</a><Link href="/examples">Examples</Link><a href="/PRD.md">PRD</a><Link className="pill cta" href="/builder">Open Builder</Link></div></div></nav>
    <section className="container hero">
      <div><div className="kicker">Deployment-ready runbooks for AI agent builders</div><h1>Make agent work safe to ship.</h1><p className="lede">AgentRunbook turns messy agent plans, terminal commands, risk notes, and verification steps into reviewer-ready runbooks for builders deploying AI-assisted projects.</p><div className="hero-actions"><Link className="btn primary" href="/builder">Generate a runbook</Link><Link className="btn" href="/examples">View examples</Link></div><div className="badge-row"><span className="badge">No login MVP</span><span className="badge">Markdown export</span><span className="badge">Built for agent ops</span></div></div>
      <div className="terminal-card"><div className="term-head"><span>agentrunbook://ship</span><span>plan → execute → verify → rollback</span></div><div className="term-body"><div><span className="green">$</span> define scope ./agent-task.md</div><div><span className="green">$</span> run pnpm build && smoke-test</div><div><span className="orange">risk</span> unverified code, env mismatch, failed deploy</div><div><span className="blue">evidence</span> logs, checks, screenshot, Vercel URL</div><br/><div><span className="green">✓</span> Runbook generated</div><div><span className="green">✓</span> Reviewer checklist ready</div></div></div>
    </section>
    <section id="features" className="container section"><div className="section-title"><h2>Small scope. Operational signal.</h2><p className="kicker">MVP features</p></div><div className="grid">{features.map(([title, body]) => <div className="card" key={title}><strong>{title}</strong><p>{body}</p></div>)}</div></section>
    <footer className="footer"><div className="container">AgentRunbook - built to make AI agent execution reviewable.</div></footer>
  </main>;
}
