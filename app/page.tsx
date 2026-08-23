import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TrustBar } from "@/components/trust-bar"
import { AboutSection } from "@/components/about-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { DepartmentsSection } from "@/components/departments-section"
import { PricingSection } from "@/components/pricing-section"
import { ShipOsSection } from "@/components/ship-os-section"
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
          name: "What is a Knowledge System?",
          acceptedAnswer: { "@type": "Answer", text: "A Knowledge System is the layer between AI agents and tools. It contains agent rules, business rules, and decision trees in a machine-readable format so agents can stay grounded, compliant, and reliable." },
        },
        {
          "@type": "Question",
          name: "Why do agents hallucinate?",
          acceptedAnswer: { "@type": "Answer", text: "AI agents hallucinate when they lack grounding in an organization's rules and operations. A Knowledge System gives agents the operational truth they need before they act." },
        },
        {
          "@type": "Question",
          name: "How do you train agents on an organization's operations?",
          acceptedAnswer: { "@type": "Answer", text: "We audit how the organization works, document its agent rules and decision trees, and encode them into schemas that agents can query before executing workflows." },
        },
        {
          "@type": "Question",
          name: "Can AI Agentship integrate with existing tools?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. AI Agentship adds a governed Knowledge System layer to existing tools such as Notion, ClickUp, Slack, Airtable, CRMs, databases, MCP servers, and APIs." },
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
      <ShipOsSection />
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
