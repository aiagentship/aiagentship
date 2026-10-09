'use client'

import { SITE_FAQS } from '@/lib/site-content'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function GlassFaq() {
  return <section id="faq" className="relative px-6">
    <div className="mx-auto max-w-4xl">
      <div className="mb-10"><p className="section-eyebrow mb-4">FAQ</p><h2>The details behind a confident decision.</h2></div>
      <Accordion type="single" collapsible>
        {SITE_FAQS.map((faq, index) => (
          <AccordionItem key={faq.q} value={`faq-${index}`} className="glass-panel glass-faq-item border-b-0">
            <AccordionTrigger>{faq.q}</AccordionTrigger>
            <AccordionContent>{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
}
