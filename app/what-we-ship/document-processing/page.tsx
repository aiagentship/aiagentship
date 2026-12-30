import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { AdpBeforeAfter } from '@/components/adp-before-after'
import { ProblemOutcome } from '@/components/problem-outcome'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Agentic Document Processing | ${BRAND.name}`,
  'Agentic Document Processing. Human-grade visual parsing for messy PDFs, scans, tables, data rooms, contracts, and invoices. Bounding box citations, deterministic tie outs, and structured output for Domain-Trained Expert Agents.',
  '/what-we-ship/document-processing',
)

const cases = [
  'PE/VC Data Rooms',
  'Accounting Close & Tie-Outs',
  'Commercial Insurance Policy Comparisons',
  'Legal Contract Redlines',
]

export default function DocumentProcessingPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="adp-h"><span className="section-eyebrow">PILLAR 03 · DOCUMENT ENGINE</span><h1 id="adp-h" className="mt-3 max-w-4xl">Agentic Document Processing: Where Agents Read Messy Documents Like Humans, So Everything Works.</h1><p className="mt-5 max-w-3xl text-lg text-slate-600">The specialized perception and extraction layer where agents read, parse, cross-reference, and verify messy real-world documents, PDFs, scans, invoices, data rooms, and contracts like humans do, so downstream workflows actually work without breaking on tables or layouts.</p></header>
      <ProblemOutcome
        problemTitle="Your most expensive people still read the PDFs."
        problemBody="Tables, scans, exhibits, and 500 page data rooms break text only extraction. A wrong cell becomes a wrong decision, and a page level citation is not proof."
        problems={[
          'Multi column tables lose headers and row relationships.',
          'Scanned signatures, footnotes, and rotated pages disappear.',
          'Citations point to a page, not the exact evidence.',
          'No deterministic tie out, so a wrong number looks confident.',
        ]}
        outcomeTitle="Human grade document comprehension with proof you can click."
        outcomeBody="Agents inspect pages visually, extract structured output, reconcile numbers, and attach bounding box citations before anything reaches a workflow."
        outcomes={[
          'Every field has a page and a source region.',
          'Exceptions are flagged, not smoothed over.',
          'Structured JSON feeds downstream agents and databases.',
          'Approval happens before a number hits ERP or a diligence pack.',
        ]}
      />

      <section className="py-16 px-6" aria-labelledby="ocr-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Why Standard OCR &amp; RAG Fail</span><h2 id="ocr-h" className="mt-3">Complex multi-column financial tables, scanned signatures, footnotes, and cross-document tie-outs break standard text chunking.</h2><p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Text-only retrieval loses reading order, table headers, merged cells, layout, handwriting, figures, and visual evidence. Human-grade visual grounding needs both machine-readable structure and rendered source regions.</p></div></section>
      <section className="py-16 px-6" aria-labelledby="grounding-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Human-Grade Visual Grounding</span><h2 id="grounding-h" className="mt-3">Visual inspection, structured JSON, math checks, clickable PDF bounding-box citations.</h2><div className="mt-6 grid gap-5 md:grid-cols-2"><div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="text-lg font-semibold">ADP pipeline</h3><p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">Inspect pages visually. Extract structured output. Reconstruct tables. Preserve reading order. Reconcile numbers. Attach source version, page, and region. Verify tie-outs.</p></div><pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[12px] leading-relaxed text-slate-700">{`[bbox: 142, 310, 480, 355] -> Verified Tie-Out
page: 142
table header retained
row + column association
source version retained
structured JSON / database output`}</pre></div></div></section>
      <section className="py-16 px-6" aria-labelledby="before-after-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Interactive Before/After Extraction Viewer</span><h2 id="before-after-h" className="mt-3">Messy scanned PDF → bounding-box verified JSON + tie-out report.</h2><AdpBeforeAfter /></div></section>
      <section className="py-16 px-6" aria-labelledby="cases-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">High-Stakes Use Cases</span><h2 id="cases-h" className="mt-3">Where human-grade document work is required.</h2><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cases.map((c) => <article key={c} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm text-[14px] font-semibold text-slate-900">{c}</article>)}</div></div></section>
      <section className="py-16 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Put this pipeline on your real files.</h2><p className="mt-3 text-muted-foreground">Start with the document workflow audit, or score the whole company first.</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/adp#document-workflow-audit" className="glass-button glass-button--primary">Run the document workflow audit →</Link><Link href="/diagnostics/ai-native-ops" className="glass-button">Audit Your Service-as-Software Potential →</Link></div></div></section>
    </ContentShell>
  )
}
