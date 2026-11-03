import { Hero } from './home/hero'
import { Problem, Solution, BeforeAfter, WhatsIncluded, WhoItsFor, HowItWorks } from './home/narrative'
import { DemoSection } from './home/demo'
import { AuditSection, PricingSection, FaqSection, FinalCta } from './home/conversion'

// Homepage section order (locked to the Agentic Funnel narrative):
// 1 Hero · 2 Problem · 3 Solution · 4 Before/After · 5 What's included ·
// 6 Who this is for · 7 How it works · 8 Live proof · 9 Free audit ·
// 10 Pricing · 11 FAQ · 12 Final CTA
export function HomepageV2() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <BeforeAfter />
      <WhatsIncluded />
      <WhoItsFor />
      <HowItWorks />
      <DemoSection />
      <AuditSection />
      <PricingSection />
      <FaqSection />
      <FinalCta />
    </>
  )
}
