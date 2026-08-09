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

export default function Home() {
  return (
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
  )
}
