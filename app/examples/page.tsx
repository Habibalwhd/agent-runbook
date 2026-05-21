import Link from "next/link";

const examples = [
  { title: "Vercel MVP Agent Runbook", tag: "Deployment", body: "A runbook for shipping a no-login Next.js MVP with build checks, smoke tests, and rollback notes." },
  { title: "GitHub PR Agent Review", tag: "Code review", body: "A reviewer checklist for agent-authored code changes with command logs, file scope, and human QA evidence." },
  { title: "Web3 Ops Dashboard", tag: "Agent ops", body: "A sample operational runbook for wallet monitoring dashboards, API keys, rate limits, and safe deploys." },
];

export default function ExamplesPage() {
  return <main>
    <nav className="nav"><div className="container nav-inner"><Link className="logo" href="/">AgentRunbook</Link><div className="nav-links"><Link href="/builder">Builder</Link><Link className="pill" href="/">Home</Link></div></div></nav>
    <section className="container section"><div className="section-title"><h2>Example runbooks</h2><p className="kicker">reviewer-facing samples</p></div><div className="grid">{examples.map((item) => <article className="card" key={item.title}><span className="badge">{item.tag}</span><strong>{item.title}</strong><p>{item.body}</p></article>)}</div><div className="hero-actions"><Link className="btn primary" href="/builder">Load sample in builder</Link><a className="btn" href="/examples/vercel-mvp-runbook.md">Open Markdown sample</a></div></section>
  </main>;
}
