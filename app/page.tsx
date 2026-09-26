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
import { DifferentiationSection } from "@/components/differentiation-section"
import { SocialSection, TechStackSection, FAQSection } from "@/components/bottom-sections"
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
      url: "https://www.aiagentship.com/",
      description: "AI Agentship designs and builds the operating layer around frontier models: context, tools, instructions, skills, orchestration, and feedback loops.",
      slogan: "Build the harness your AI deserves.",
      knowsAbout: ["Harness operations", "Harness engineering", "Custom harness setup", "AI operating layers", "MCP tools", "model upgrade architecture", "agent evaluations", "AI governance"],
      areaServed: "Worldwide",
      brand: { "@type": "Brand", name: "AI Agentship" },
    },
    {
      "@type": "WebSite",
      "@id": "https://aiagentship.com/#website",
      url: "https://aiagentship.com/",
      name: "AI Agentship",
      description: "Harness Setup that turns frontier models into upgrade-ready business operations.",
      publisher: { "@id": "https://aiagentship.com/#organization" },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://aiagentship.com/#service",
      name: "Harness Setup",
      url: "https://www.aiagentship.com/#services",
      provider: { "@id": "https://aiagentship.com/#organization" },
      serviceType: "AI harness architecture and operating layer design",
      description: "We build the context, tools, instructions, skills, orchestration, and feedback loops around frontier models so businesses can upgrade models without rebuilding operations.",
      audience: { "@type": "BusinessAudience", audienceType: "Founders, operators, and technical leaders building model-ready operations" },
      areaServed: "Worldwide",
    },
    {
      "@type": "FAQPage",
      "@id": "https://aiagentship.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is AI Agentship?",
          acceptedAnswer: { "@type": "Answer", text: "AI Agentship is the practice of designing and building the operating layer around a frontier model: its context, tools, instructions, skills, orchestration, and feedback loops." },
        },
        {
          "@type": "Question",
          name: "Why build a harness instead of hard-coding to a model?",
          acceptedAnswer: { "@type": "Answer", text: "Models keep upgrading. A brittle integration breaks when the model changes; a durable harness lets you swap in a stronger model while preserving the context, tools, skills, and workflows your business already built." },
        },
        {
          "@type": "Question",
          name: "What goes into a custom harness setup?",
          acceptedAnswer: { "@type": "Answer", text: "We map the model’s context, instructions, skills, MCP tools, APIs, action boundaries, routing, approvals, observability, evaluations, and feedback loops—then make the architecture ready for the next model upgrade." },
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
      <DifferentiationSection />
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
