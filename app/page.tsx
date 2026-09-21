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
import { CalendlySection } from "@/components/calendly-section"
import { WebMcpRegistration } from "@/components/webmcp-registration"

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://aiagentship.com/#organization",
      name: "AI Agentship",
      url: "https://aiagentship.com/",
      description: "AI Agentship designs AI-native organizations where humans and AI agents work as one operating system, supported by clear roles, workflows, decision rights, tools, and governance.",
      slogan: "Design your AI-native organization.",
      knowsAbout: ["AI-native organization design", "AI operating models", "human-agent collaboration", "agent team topology", "decision rights", "workflow design", "AI governance", "MCP integrations"],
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
      name: "AI-Native Organization Design",
      url: "https://aiagentship.com/#services",
      provider: { "@id": "https://aiagentship.com/#organization" },
      serviceType: "AI-native organization design and operating model architecture",
      description: "We design operating models that coordinate people, AI agents, tools, knowledge, workflows, decision rights, approvals, and governance around real organizational work.",
      audience: { "@type": "BusinessAudience", audienceType: "Founders and operators designing AI-native organizations" },
      areaServed: "Worldwide",
    },
    {
      "@type": "FAQPage",
      "@id": "https://aiagentship.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is AI-Native Organization Design?",
          acceptedAnswer: { "@type": "Answer", text: "AI-Native Organization Design is the practice of redesigning roles, workflows, decision rights, tools, and collaboration so humans and AI agents can work as one operating system." },
        },
        {
          "@type": "Question",
          name: "Why isn't adding an agent to every task enough?",
          acceptedAnswer: { "@type": "Answer", text: "Standalone agents create fragmented work and unclear accountability. AI-native organizations become effective when roles, workflows, decision rights, and human-agent collaboration are designed as one coherent operating model." },
        },
        {
          "@type": "Question",
          name: "What do you design into an AI-native organization?",
          acceptedAnswer: { "@type": "Answer", text: "We design the operating model, team topology, work allocation, workflows, decision rights, tools, organizational knowledge, approval paths, escalation patterns, and measurement needed for humans and agents to work together." },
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
      <CalendlySection />
      <FinalCTA />
      <Footer />
      </main>
    </>
  )
}
