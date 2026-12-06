export type Guide = {
  slug: string
  title: string
  answer: string
  body: string[]
  table: { left: string; right: string }[]
  architecture: string
}

export const GUIDES: Guide[] = [
  {
    slug: 'company-brain-vs-agentic-crm',
    title: 'Company Brain vs. CRM-first replacement in 2026',
    answer: 'A Company Brain preserves shared institutional knowledge on top of existing tools; replacing your CRM does not solve fragmented SOPs, transcripts, pricing, frameworks, permissions, or agent context.',
    body: ['CRM-first replacement moves contacts and pipeline into a new database but leaves knowledge silos. Company Brain adds governed memory and permissions while keeping Drive, Notion, Slack, and CRM intact.', 'Agents need shared truth, source citations, version control, MCP access, approval gates, and evidence. A CRM can be a connector, not the entire knowledge layer.'],
    table: [{ left: 'Company Brain', right: 'Shared institutional knowledge across all agents and humans' }, { left: 'CRM-first replacement', right: 'Contacts and pipeline in a new database, silos remain' }, { left: 'Zero migration', right: 'Keep existing tools; structure and permission knowledge' }],
    architecture: 'Source -> Structure -> Permission -> Governed MCP -> Company Harness',
  },
  {
    slug: 'what-is-a-company-harness-and-agent-factory',
    title: 'What Is a Company Harness? Inside the Agent Factory Architecture for Enterprise Knowledge Work',
    answer: 'A Company Harness is the governed execution runtime around a Company Brain: sandboxed compute, MCP tools, SKILL.md, evaluation, ADP, Slack & Telegram approval, and an Agent Factory that mints departmental Domain-Trained Expert Agents.',
    body: ['An Agent Factory is a meta-system that mints, tests, versions, evaluates, and deploys role-specific agents from shared context and SKILL.md blueprints.', 'Enterprise knowledge work needs memory, runtime, tools, document perception, approvals, audit logs, and evaluation, not just a prompt.'],
    table: [{ left: 'Company Brain', right: 'Shared knowledge layer' }, { left: 'Company Harness', right: 'Execution runtime' }, { left: 'Agent Factory', right: 'Mint, test, version, deploy analysts' }, { left: 'ADP', right: 'Human-grade document processing' }],
    architecture: 'Company Brain -> Agent Factory -> SKILL.md -> Sandboxed Compute -> MCP -> ADP -> Slack & Telegram Approval',
  },
  {
    slug: 'agentic-document-processing-explained',
    title: 'Agentic Document Processing: Why Agents Must Read Documents Like Humans Before Workflows Can Scale',
    answer: 'Agentic Document Processing gives agents human-grade visual document comprehension, structured extraction, table reconstruction, math checks, and clickable bounding-box citations before downstream action.',
    body: ['Standard OCR text chunking loses layout, reading order, merged cells, scanned signatures, footnotes, and cross-document evidence. ADP inspects pages visually and preserves source regions.', 'Deterministic tie-outs and human approval make high-stakes document workflows reliable.'],
    table: [{ left: 'OCR text', right: 'Loses layout and table semantics' }, { left: 'Vector RAG', right: 'Can miss visual evidence' }, { left: 'ADP', right: 'Visual grounding + structured output + citations + tie-outs' }],
    architecture: 'Page image -> OCR where needed -> Layout -> Tables -> Structured JSON -> Bounding-box -> Verify',
  },
  {
    slug: 'shared-knowledge-for-ai-agents',
    title: 'Why Every AI Agent Fails Without a Shared Company Brain (And How to Build One in 5 Days)',
    answer: 'Every agent fails without shared company truth; a 5-day Company Brain deployment connects sources, structures permissioned markdown, exposes governed MCP, and validates cited outputs.',
    body: ['Fragmented prompts create contradictions. A shared Company Brain gives every agent the same SOPs, pricing, transcripts, past deals, frameworks, policies, and approval rules.', 'Zero migration means keeping existing tools while adding a governed memory layer.'],
    table: [{ left: '5 days', right: 'Connect -> Structure -> Permission -> MCP -> Validate' }, { left: 'Sources', right: 'Drive, Notion, Slack, transcripts, PDFs, spreadsheets' }, { left: 'Output', right: 'Versioned markdown, graph, permissions, citations' }],
    architecture: 'Sources -> Company Brain -> Agent Factory -> Departmental Analysts',
  },
  {
    slug: 'why-generic-rag-fails-bounding-box-citations',
    title: 'Why Generic Vector RAG Fails in Finance & Legal, And How Bounding-Box Citations Fix It',
    answer: 'Generic vector RAG can retrieve the wrong passage or ignore tables and layout; bounding-box citations bind every claim to a source page region for verification.',
    body: ['Finance and legal need numeric accuracy, reading order, table headers, footnotes, source version, and evidence attribution. Retrieval correctness is not answer correctness.', 'Bounding boxes let reviewers inspect exactly where a claim came from and run deterministic checks.'],
    table: [{ left: 'Vector RAG', right: 'Semantic text chunks' }, { left: 'ADP', right: 'Visual + text + table + region' }, { left: 'Evaluation', right: 'Answer correctness + attributed accuracy + tie-out' }],
    architecture: 'Claim -> Evidence ID -> Source version -> Page -> Bounding box -> Verify',
  },
  {
    slug: 'skill-md-standard-for-ai-agents',
    title: 'The SKILL.md Standard: How to Package Company SOPs, Guardrails, and Rubrics for AI Agents',
    answer: 'SKILL.md packages role, inputs, outputs, SOPs, guardrails, examples, approval thresholds, handoffs, tools, and evaluation rubrics in a portable agent-ready markdown spec.',
    body: ['A good SKILL.md separates facts from instructions, defines allowed tools, names owners, forbids invented evidence, and specifies approval.', 'The Agent Factory can mint, test, version, and deploy agents from shared Company Brain context plus SKILL.md.'],
    table: [{ left: 'Role', right: 'Domain-Trained Expert Agent mission' }, { left: 'SOPs', right: 'Company procedure' }, { left: 'Guardrails', right: 'Permissions, privacy, no invention' }, { left: 'Rubric', right: 'Accuracy, citation, completion, cost' }],
    architecture: 'Company Brain + SKILL.md -> Agent Factory -> Test -> Version -> Deploy',
  },
  {
    slug: 'human-in-the-loop-slack-approval-gates',
    title: 'Designing High-Trust Slack & Telegram Approval Gates: How to Keep Humans in Control of Autonomous Agents',
    answer: 'High-trust Slack & Telegram approval gates pause high-stakes actions, show cited drafts, verified tie-outs, confidence, cost, and risk, and require Approve, Edit, or Reject before external action.',
    body: ['Autonomous agents prepare work; humans remain in control of high-stakes actions. Monochrome Slack cards make evidence inspectable.', 'No external action should happen without scoped permissions, audit logs, and approval thresholds.'],
    table: [{ left: 'Approve', right: 'Allow action' }, { left: 'Edit', right: 'Modify draft first' }, { left: 'Reject', right: 'Stop action' }, { left: 'Evidence', right: 'Citations, tie-outs, confidence, cost, risk' }],
    architecture: 'Agent -> Cited draft -> Slack gate -> Human decision -> Action / Stop',
  },
  {
    slug: 'zero-migration-ai-architecture-guide',
    title: 'Zero-Migration AI Infrastructure: Deploying Department-Wide Domain-Trained Expert Agents Without Switching Tools',
    answer: 'Zero-migration AI infrastructure adds a Company Brain, Company Harness, ADP, and governed MCP on top of Drive, Notion, Slack, CRM, and existing workflows without forced migration.',
    body: ['Keep source systems. Add structure, permissions, retrieval, runtime, approvals, evaluation. Deploy department-wide analysts without replacing your stack.', 'Agent Factory expands from one high-value workflow to a company-wide knowledge workforce.'],
    table: [{ left: 'Keep', right: 'Drive, Notion, Slack, CRM, transcripts' }, { left: 'Add', right: 'Company Brain + Harness + Agent Factory + ADP' }, { left: 'Govern', right: 'Permissions, audit logs, approval, eval' }],
    architecture: 'Existing tools -> Governed MCP -> Company Brain -> Agent Factory -> Analysts',
  },
]

export function getGuide(slug: string) { return GUIDES.find((g) => g.slug === slug) }
