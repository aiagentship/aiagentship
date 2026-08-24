'use client'

import { useState } from 'react'

const DEPARTMENTS = [
  {
    name: "Leadership",
    icon: "👔",
    workflows: ["Strategic decision support", "Board reporting automation", "Executive dashboards"],
    benefit: "Real-time operational intelligence across all departments"
  },
  {
    name: "Product",
    icon: "📦",
    workflows: ["Feature request processing", "Product roadmap automation", "Release coordination"],
    benefit: "Agents handle triage, prioritization, and cross-team coordination"
  },
  {
    name: "Engineering",
    icon: "⚙️",
    workflows: ["Ticket routing & assignment", "Code review automation", "Deployment workflows"],
    benefit: "CI/CD orchestration and intelligent task distribution"
  },
  {
    name: "Design",
    icon: "🎨",
    workflows: ["Design feedback collection", "Asset management", "Design system maintenance"],
    benefit: "Automated design reviews and component documentation"
  },
  {
    name: "Marketing",
    icon: "📣",
    workflows: ["Campaign automation", "Lead nurturing sequences", "Content calendar management"],
    benefit: "Agentic landing pages + automated customer engagement"
  },
  {
    name: "Sales",
    icon: "💰",
    workflows: ["Lead qualification agents", "Deal pipeline automation", "Sales forecasting"],
    benefit: "Agentic revenue operations—qualify leads, close deals 24/7"
  },
  {
    name: "Customer Success",
    icon: "🤝",
    workflows: ["Customer onboarding agents", "Health score automation", "Churn prevention workflows"],
    benefit: "Proactive customer intelligence and automated support"
  },
  {
    name: "Support",
    icon: "🛠️",
    workflows: ["Ticket routing intelligence", "FAQ automation", "Escalation workflows"],
    benefit: "AI agents as first responders, intelligent escalation"
  },
  {
    name: "Operations",
    icon: "📊",
    workflows: ["Process optimization", "Vendor management", "Compliance tracking"],
    benefit: "Agents automate operational procedures and rule-based tasks"
  },
  {
    name: "Finance",
    icon: "💳",
    workflows: ["Invoice processing", "Expense automation", "Financial reporting"],
    benefit: "Agentic accounting—agents handle data entry, reconciliation, analysis"
  },
  {
    name: "People Ops",
    icon: "👥",
    workflows: ["Recruitment automation", "Onboarding agents", "Compliance workflows"],
    benefit: "Agentic HR—agents handle hiring, learning, payroll coordination"
  },
  {
    name: "Agent Ops",
    icon: "🤖",
    workflows: ["Agent swarm orchestration", "Performance monitoring", "Workflow optimization"],
    benefit: "Monitor and optimize your entire agent infrastructure"
  },
]

export function DepartmentsSection() {
  const [hoveredDept, setHoveredDept] = useState<number | null>(null)

  return (
    <section id="departments" className="py-16 sm:py-20 lg:py-24 border-t border-hairline">
      <div className="container mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-2xl mb-12 text-center mx-auto">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            Use Cases
          </p>
          <p className="text-sm text-accent font-semibold mb-4">
            Agent Orchestration for Client Delivery
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground mb-6">
            Orchestrated Agent Teams for <span className="text-accent">Every Engagement</span>
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed text-pretty">
            Every service engagement requires judgment, coordination, and accountable execution. We orchestrate specialized agents around the way your team delivers client work—connecting the right tools, skills, context, and human approvals across 12 core functions.
          </p>
        </div>

        {/* Departments Grid - Equal Height Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16 auto-rows-fr">
          {DEPARTMENTS.map((dept, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredDept(i)}
              onMouseLeave={() => setHoveredDept(null)}
              className={`group relative rounded-lg border overflow-hidden transition-all duration-300 cursor-pointer flex flex-col ${
                hoveredDept === i
                  ? 'border-accent bg-surface shadow-xl'
                  : 'border-hairline bg-card'
              }`}
            >
              {/* Top gradient accent bar - expands on hover */}
              <div className={`absolute top-0 left-0 right-0 h-1 transition-all duration-300 ${
                hoveredDept === i 
                  ? 'bg-gradient-to-r from-accent to-accent/40' 
                  : 'bg-gradient-to-r from-accent/40 to-accent/0'
              }`}></div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-4 flex-1">
                {/* Header with icon and title */}
                <div className="flex items-start gap-3">
                  <span className={`text-3xl transition-all duration-300 ${
                    hoveredDept === i ? 'scale-125 translate-y-0' : 'scale-100'
                  }`}>{dept.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-sm font-semibold transition-colors duration-300 ${
                      hoveredDept === i ? 'text-accent' : 'text-accent'
                    }`}>{dept.name}</h3>
                    <div className={`h-1 mt-2 bg-accent/30 rounded-full transition-all duration-300 ${
                      hoveredDept === i ? 'w-full' : 'w-6'
                    }`}></div>
                  </div>
                </div>

                {/* Workflows - visible on hover */}
                <div className={`flex flex-col gap-2 transition-all duration-300 ${
                  hoveredDept === i ? 'opacity-100 visible' : 'opacity-0 invisible absolute'
                }`}>
                  <p className="text-xs text-muted-foreground font-mono tracking-wider uppercase font-semibold">
                    Workflows
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {dept.workflows.map((workflow, j) => (
                      <li
                        key={j}
                        className="text-xs text-muted-foreground leading-relaxed transition-all duration-300"
                        style={{
                          transitionDelay: hoveredDept === i ? `${j * 40}ms` : '0ms',
                        }}
                      >
                        <span className="text-accent font-semibold">›</span> {workflow}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefit - always visible but changes style on hover */}
                <div className={`pt-3 border-t transition-all duration-300 mt-auto ${
                  hoveredDept === i ? 'border-accent/40' : 'border-hairline/50'
                }`}>
                  <p className={`text-xs leading-relaxed font-medium transition-colors duration-300 ${
                    hoveredDept === i ? 'text-accent' : 'text-foreground/70'
                  }`}>
                    {dept.benefit}
                  </p>
                </div>
              </div>

              {/* Bottom accent line - appears on hover */}
              <div className={`h-0.5 bg-gradient-to-r from-accent/40 via-accent to-accent/40 transition-all duration-300 ${
                hoveredDept === i ? 'opacity-100' : 'opacity-0'
              }`}></div>
            </div>
          ))}
        </div>

        {/* Summary statement */}
        <div className="border-l-2 border-accent pl-6 py-4 mb-12 max-w-3xl mx-auto">
          <p className="text-sm text-foreground font-medium mb-2">
            Every engagement needs coordination. Every agent needs a role.
          </p>
          <p className="text-sm text-muted-foreground">
            Your agents operate reliably when they read from a structured Knowledge System before they act—grounded in your rules, compliant with your policies, aligned with your operational reality. That's how you turn raw AI into trusted Operator Agents across every function.
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-6">
            Start with one delivery workflow. Orchestrate the system around every engagement.
          </p>
          <a
              href="https://chat.aiagentship.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent text-accent-foreground rounded-sm text-sm font-semibold hover:bg-accent/90 transition-colors"
          >
              Build your client delivery system
          </a>
        </div>
      </div>
    </section>
  )
}
