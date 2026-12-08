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
      <div role="tablist" aria-label="Choose a 60-second audit" className="segmented-toggle mb-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => setMode(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {mode === 'brain' ? <CompanyBrainAuditQuiz /> : mode === 'harness' ? <CompanyHarnessAuditQuiz compact /> : <AgentFactoryAuditQuiz />}
    </div>
  )
}
