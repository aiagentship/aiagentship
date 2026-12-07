'use client'

import { useState } from 'react'
import { CompanyBrainAuditQuiz } from '@/components/company-brain-audit-quiz'
import { CompanyHarnessAuditQuiz } from '@/components/company-harness-audit-quiz'
import { AgentFactoryAuditQuiz } from '@/components/agent-factory-audit-quiz'

const tabs = [
  { id: 'brain', label: 'Company Brain Audit' },
  { id: 'harness', label: 'Company Harness Audit' },
  { id: 'factory', label: 'Agent Factory Audit' },
] as const

export function HomepageAuditWidget() {
  const [mode, setMode] = useState<'brain' | 'harness' | 'factory'>('brain')

  return (
    <div>
      <div role="tablist" aria-label="Choose a 60-second audit" className="mb-3 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => setMode(tab.id)}
            className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${mode === tab.id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-900'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {mode === 'brain' ? <CompanyBrainAuditQuiz /> : mode === 'harness' ? <CompanyHarnessAuditQuiz compact /> : <AgentFactoryAuditQuiz />}
    </div>
  )
}
