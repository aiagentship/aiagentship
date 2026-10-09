import { SITE_DESCRIPTION, SITE_CAPABILITIES, SITE_FAQS } from "@/lib/site-content"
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
import { WebMcpRegistration } from "@/components/webmcp-registration"

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://aiagentship.com/#organization",
      name: "AI Agentship",
      url: "https://www.aiagentship.com/",
      description: SITE_DESCRIPTION,
      slogan: "Intelligent systems for firms that sell expertise.",
      knowsAbout: SITE_CAPABILITIES,
      areaServed: "Worldwide",
      brand: { "@type": "Brand", name: "AI Agentship" },
    },
    {
      "@type": "WebSite",
      "@id": "https://aiagentship.com/#website",
      url: "https://aiagentship.com/",
      name: "AI Agentship",
      description: SITE_DESCRIPTION,
      publisher: { "@id": "https://aiagentship.com/#organization" },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://aiagentship.com/#service",
      name: "Intelligent Systems",
      url: "https://www.aiagentship.com/#services",
      provider: { "@id": "https://aiagentship.com/#organization" },
      serviceType: "Intelligent dashboards, research, reporting, and decision support",
      description: "We build Intelligent Systems that connect company knowledge, data, and tools into internal workspaces, client-facing experiences, and embedded products.",
      audience: { "@type": "BusinessAudience", audienceType: "Firms that sell expertise and want better research, reporting, and decisions" },
      areaServed: "Worldwide",
    },
    {
      "@type": "FAQPage",
      "@id": "https://aiagentship.com/#faq",
      mainEntity: SITE_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main id="main-content" tabIndex={-1}>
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
      <FinalCTA />
      <Footer />
      </main>
    </>
  )
}
