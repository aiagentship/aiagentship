import type { Article } from './types'

// Workflow triage framework: eliminate, automate, augment, keep human.
// Source framework popularized by Onni (onni.ai) and widely shared in the
// AI productivity community; adapted here for AI-native organizations.
export const BATCH_8: Article[] = [
  {
    slug: 'eliminate-automate-augment-keep-human',
    title: 'Workflow Triage: Eliminate, Automate, Augment, Keep Human',
    description:
      'A practical framework for deciding what to do with every step in a workflow: eliminate it, automate it with agents, augment human work with AI, or keep it human. Includes a step-by-step method and how to wire the result into an AI-native organization.',
    category: 'Foundations',
    keywords: [
      'eliminate automate augment keep human',
      'workflow triage framework',
      'how to identify processes suitable for ai',
      'ai process classification',
      'automate vs augment vs keep human',
      'ai workflow design',
      'process automation framework',
      'ai-native organization workflow',
    ],
    published: '2026-11-19',
    updated: '2026-11-19',
    readingTime: '2 min read',
    answer:
      'Eliminate, automate, augment, keep human is a four-bucket triage for every step in a workflow. First ask whether the step should exist at all (eliminate). If it must exist and is deterministic, hand it to software or an agent (automate). If judgment or relationship is the value, give a human AI assistance (augment). If risk, trust, or irreversibility is high, keep it human. Classify before you build: automating bureaucracy only makes bureaucracy faster.',
    takeaways: [
      'Classify every step before you build: eliminate, automate, augment, or keep human.',
      'Eliminate first. Many steps exist only because of old limits on people and systems.',
      'Automate the deterministic steps with software or agents, not the judgment steps.',
      'Augment when human judgment is the value; keep human when risk or trust is high.',
      'Wire the result into your AI-native org: agents, brain, guardrails, and owners.',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'Most teams start AI adoption by asking which tool to buy. The better question is which work should exist at all. The eliminate, automate, augment, keep human framework forces that question first, then sorts the surviving work into the right executor.',
          'It is a classification exercise, not a technology decision. You run it on a workflow you already do, step by step, and the output is a redesigned workflow plus a short list of agent candidates. That list is what feeds an [AI-native organization](/guides/what-is-an-ai-native-organization).',
        ],
      },
      {
        h2: 'The four buckets',
        paragraphs: ['Each bucket answers a different question. Apply them in order.'],
        list: [
          '**Eliminate.** Does this step create value, protect risk, or satisfy a real requirement? If not, remove it. Many steps exist because people and legacy systems had limits that AI no longer has. If a step only moves information from one place to another, it is usually eliminable.',
          '**Automate.** If the step must exist and its inputs, rules, and outputs are predictable, hand it to software or an agent. Deterministic work belongs to deterministic executors. This is where [AI agents](/guides/how-to-build-an-agent-workforce) earn their keep.',
          '**Augment.** If human judgment, taste, or relationship is the value, keep the human and give them AI assistance: drafting, summarizing, checking, surfacing. The human still decides; the AI reduces the effort.',
          '**Keep human.** If the action is irreversible, client-facing, financial, or carries trust, a person owns it. No agent completes it alone. This is the [human-in-the-loop](/guides/human-in-the-loop-vs-human-on-the-loop) boundary.',
        ],
      },
      {
        h2: 'Why eliminate comes first',
        paragraphs: [
          'Automating a step that should not exist is the most expensive way to be faster. You spend engineering effort preserving a process nobody needed, and you lock the new design to the old one.',
          'The test is simple: ask what breaks if the step disappears. If the answer is "nothing, we just always did it," eliminate it. If the answer is "a risk goes unmanaged," keep it and classify it as automate or keep human.',
          'This is the same discipline as [process discovery](/guides/ai-native-org-readiness-checklist): understand the real work, including the informal work, before you redesign it.',
        ],
      },
      {
        h2: 'How to apply it to a workflow',
        paragraphs: ['Run this on one workflow end to end. A single workflow teaches more than a company-wide plan.'],
        list: [
          '**Write the workflow as it actually runs.** Include the informal steps, the hand-offs, and the exceptions. The documented process is rarely the real one.',
          '**Score each step on four questions:** does it create value, is it deterministic, is human judgment the value, and is it risky or irreversible.',
          '**Assign a bucket** to each step. When two buckets both seem right, prefer the one that removes work from a person.',
          '**Redesign the flow** with the eliminated steps gone, the automated steps handed off, and the augmented steps reshaped around the human.',
          '**Name an owner** for every surviving step, human or agent. A step with no owner does not run.',
          '**Set a baseline** before you change anything: time, cost, quality, volume, rework. You need it to know whether the redesign worked.',
        ],
      },
      {
        h2: 'Where agents fit in an AI-native organization',
        paragraphs: [
          'The framework is the input to your [agentic operating model](/guides/agentic-operating-model). Each bucket maps to a different part of the design.',
        ],
        list: [
          '**Eliminated steps** become candidates for removal from the [company brain](/guides/company-brain-explained): no collection, no agent, no maintenance. Removing them is part of keeping the brain honest.',
          '**Automated steps** become agent charters: a named agent, a written job, the collections it reads, the tools it may call, and the threshold at which it escalates. These are the agents in your [agent workforce](/guides/how-to-build-an-agent-workforce).',
          '**Augmented steps** stay with a human but gain an agent assistant: drafting, summarizing, checking against the brain. The human keeps the decision and the relationship.',
          '**Kept-human steps** become guardrails and approval gates in the control layer. They are written into the agent charters as "never do this without approval," not as vague policy.',
        ],
      },
      {
        h2: 'Common mistakes',
        paragraphs: ['These are the patterns that stall teams after a promising start.'],
        list: [
          '**Starting with tools.** Picking an agent platform before classifying the work produces agents nobody needs. Classify first.',
          '**Automating judgment.** Putting a deterministic executor in charge of a judgment step creates confident wrong answers. Augment or keep human instead.',
          '**Skipping eliminate.** The biggest productivity gains usually come from removing work, not from doing it faster.',
          '**No owner for augmented steps.** If nobody owns the augmented step, the AI assistance becomes optional and quietly stops.',
          '**Measuring hours, not outcomes.** Hours saved only count when they become capacity, cost reduction, avoided loss, or a better result. Baseline first.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'Pick one workflow you run every week and run the four buckets on it this week. The output is a shorter workflow, a short list of agent candidates, and a clear line between what stays human and what does not.',
          'Then run the free [Billable-Hour Leak Audit](/diagnostics/billable-hour-leak) to see which layer you are missing: knowledge, workflow, tools, team, or governance. The [our delivery engagements](/pricing) ships the first version of this in practice: one agent with a charter, approval gates, the brain collections it reads, and a roadmap for the next four.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the eliminate, automate, augment, keep human framework?',
        a: 'It is a four-bucket triage for every step in a workflow. Eliminate removes steps that create no value. Automate hands deterministic steps to software or agents. Augment gives humans AI assistance where judgment is the value. Keep human reserves irreversible, client-facing, financial, or trust-sensitive actions for people.',
      },
      {
        q: 'In what order should I apply the buckets?',
        a: 'Eliminate first, then automate, then augment, then keep human. Removing work usually delivers more than doing it faster, and automating a step that should not exist locks the new design to the old one.',
      },
      {
        q: 'How do I decide between automate and augment?',
        a: 'Ask whether a person is needed for the outcome or just for the effort. If rules and inputs are predictable, automate. If judgment, taste, or relationship is the value, augment: the human decides, the AI reduces effort.',
      },
      {
        q: 'Which steps should stay human?',
        a: 'Anything irreversible, client-facing, financial, or carrying trust: sending to clients, payments, record changes, and decisions with legal or contractual weight. Agents may prepare and recommend; a person owns the action.',
      },
      {
        q: 'How does this connect to building an AI-native organization?',
        a: 'The buckets become your design inputs. Eliminated steps leave the company brain. Automated steps become agent charters with tools and escalation thresholds. Augmented steps stay human with AI assistance. Kept-human steps become approval gates and guardrails in the control layer.',
      },
    ],
    related: [
      'agentic-operating-model',
      'human-in-the-loop-vs-human-on-the-loop',
      'how-to-choose-your-first-agent-workflow',
      'company-brain-explained',
      'what-is-an-ai-native-organization',
    ],
    cta: 'audit',
  },
]
