import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TrustBar } from "@/components/trust-bar"
import { AboutSection } from "@/components/about-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { DepartmentsSection } from "@/components/departments-section"
import { PricingSection } from "@/components/pricing-section"
import { WorkspacesSection } from "@/components/workspaces-section"
import { EcosystemSection } from "@/components/ecosystem-section"
import { ServicesSection } from "@/components/services-section"
import { ProcessSection } from "@/components/process-section"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { DifferentiationSection } from "@/components/differentiation-section"
import { InsightsSection, SocialSection, TechStackSection, FAQSection } from "@/components/bottom-sections"
import { FinalCTA, Footer } from "@/components/final-cta-footer"
import { WebMcpRegistration } from "@/components/webmcp-registration"

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://aiagentship.com/#organization",
      name: "AI Agentship",
      url: "https://aiagentship.com/",
      description: "AI Agentship helps AI-native companies design and build orchestration systems that coordinate agents, tools, memory, approvals, and human work.",
      slogan: "Build the orchestration layer for your AI-native company.",
      knowsAbout: ["AI agent orchestration", "AI-native company architecture", "multi-agent systems", "durable workflows", "organizational knowledge systems", "AgentOps governance", "MCP integrations"],
      areaServed: "Worldwide",
      brand: { "@type": "Brand", name: "AI Agentship" },
    },
    {
      "@type": "WebSite",
      "@id": "https://aiagentship.com/#website",
      url: "https://aiagentship.com/",
      name: "AI Agentship",
      description: "Orchestration systems that turn capable models and specialized agents into reliable company operations.",
      publisher: { "@id": "https://aiagentship.com/#organization" },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://aiagentship.com/#service",
      name: "AI Agentship Orchestration Systems",
      url: "https://aiagentship.com/#services",
      provider: { "@id": "https://aiagentship.com/#organization" },
      serviceType: "AI agent orchestration and AI-native company architecture",
      description: "We design orchestration systems that coordinate specialized agents, tools, shared state, approvals, observability, and organizational knowledge around real workflows.",
      audience: { "@type": "BusinessAudience", audienceType: "AI-native companies building coordinated agent operations" },
      areaServed: "Worldwide",
    },
    {
      "@type": "FAQPage",
      "@id": "https://aiagentship.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is agent orchestration?",
          acceptedAnswer: { "@type": "Answer", text: "Agent orchestration is the system that coordinates specialized AI agents, tools, skills, shared state, approvals, and people across a complete client-delivery workflow." },
        },
        {
          "@type": "Question",
          name: "Why isn't adding an agent to every task enough?",
          acceptedAnswer: { "@type": "Answer", text: "Standalone agents create fragmented work and unreliable handoffs. AI-native service companies become effective when agents are orchestrated across the full delivery system with shared context, defined responsibilities, and human oversight." },
        },
        {
          "@type": "Question",
          name: "What do you build into the orchestration layer?",
          acceptedAnswer: { "@type": "Answer", text: "We design agent roles, collaborative workflows, MCP-connected tools, specialized skills, shared memory, approvals, escalation paths, and observability for reliable client delivery." },
        },
        {
          "@type": "Question",
          name: "Do humans remain involved?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. Human-in-the-loop governance is designed into the workflow so people review decisions, approve sensitive actions, resolve exceptions, and maintain accountability for client outcomes." },
        },
        {
          "@type": "Question",
          name: "Can you work with our existing tools?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. We orchestrate across existing CRMs, project management, communication, documents, databases, and internal systems using MCP and APIs where appropriate." },
        },
      ],
    },
  ],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main>
      <WebMcpRegistration />
      <Navbar />
      <Hero />
      <TrustBar />
      <AboutSection />
      <ProblemSection />
      <SolutionSection />
      <DepartmentsSection />
      <PricingSection />
      <WorkspacesSection />
      <EcosystemSection />
      <ServicesSection />
      <ProcessSection />
      <CaseStudiesSection />
      <DifferentiationSection />
      <InsightsSection />
      <SocialSection />
      <TechStackSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
      </main>
    </>
  )
}
