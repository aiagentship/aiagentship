'use client'

import { useState } from 'react'

export function AdpBeforeAfter() {
  const [after, setAfter] = useState(false)
  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap gap-2"><button type="button" onClick={() => setAfter(false)} aria-pressed={!after} className={`glass-button ${!after ? 'glass-button--primary' : ''}`}>Before: messy scanned PDF</button><button type="button" onClick={() => setAfter(true)} aria-pressed={after} className={`glass-button ${after ? 'glass-button--primary' : ''}`}>After: verified JSON + tie-out</button></div>
      {!after ? <pre className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[12px] text-slate-700">{`scanned page 142
multi-column table
merged headers
footnote ...
[messy layout]`}</pre> : <pre className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[12px] text-slate-700">{`{
  "cell": "1,240.00",
  "page": 142,
  "bbox": [142,310,480,355],
  "header": "Current assets",
  "sourceVersion": "..."
}
-> deterministic tie-out
-> Tie-Out Report`}</pre>}
    </div>
  )
}
