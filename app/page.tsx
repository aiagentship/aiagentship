import { Navbar } from "@/components/navbar"
import { OperatorSection } from "@/components/operator-section"
import { Hero } from "@/components/hero"
import { AudienceSection } from "@/components/audience-section"
import { AboutSection } from "@/components/about-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { PricingSection } from "@/components/pricing-section"
import { WorkspacesSection } from "@/components/workspaces-section"
import { ProcessSection } from "@/components/process-section"
import { WhereItRunsSection, ResearchExamplesSection } from "@/components/research-context-sections"
import { GlassFaq as FAQSection } from "@/components/glass-faq"
import { FinalCTA, Footer } from "@/components/final-cta-footer"
import { structuredData, serializeJsonLd } from "@/lib/site-discovery"


export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      <main id="main-content" tabIndex={-1}>
      <Navbar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <AboutSection />
      <ResearchExamplesSection />
      <OperatorSection />
      <AudienceSection />
      <PricingSection />
      <WorkspacesSection />
      <ProcessSection />
      <WhereItRunsSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
      </main>
    </>
  )
}
