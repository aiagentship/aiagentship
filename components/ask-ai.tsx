'use client'

import { useRef, useState } from 'react'
import { KNOWLEDGE_BASE, answerFromKnowledgeBase, DEMO } from '@/lib/offer'

type Message = {
  role: 'user' | 'bot'
  text: string
  source?: string
  refused?: boolean
}

export function AskAI() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const threadRef = useRef<HTMLDivElement>(null)

  function ask(question: string) {
    const q = question.trim()
    if (!q) return
    const result = answerFromKnowledgeBase(q)
    const next: Message[] = [{ role: 'user', text: q }]
    if (result.answered && result.entry) {
      next.push({ role: 'bot', text: result.entry.answer, source: result.entry.source })
    } else {
      next.push({
        role: 'bot',
        refused: true,
        text: 'That question is outside the approved AI Agentship knowledge base. I can only answer from our public content: what we do, who it is for, Throughput Engineering, Agent Jobs, pricing, MCP/WebMCP, and how to get started. Try one of the suggested questions.',
      })
    }
    setMessages((prev) => [...prev, ...next])
    setInput('')
    requestAnimationFrame(() => {
      threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: 'smooth' })
    })
  }

  return (
    <div className="glass-panel p-6 md:p-8">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">Ask AI about AI Agentship</h3>
        <span className="status-pill status-pill--exp">Approved KB only</span>
      </div>

      <div ref={threadRef} className="ask-ai-thread mt-5" aria-live="polite">
        {messages.length === 0 && (
          <p className="text-[14px] text-text-dim">
            Ask anything about AI Agentship. Answers come only from approved public content and cite their
            source page.
          </p>
        )}
        {messages.map((message, index) => (
          <div
            key={index}
            className={`ask-ai-bubble ${message.role === 'user' ? 'ask-ai-bubble--user' : 'ask-ai-bubble--bot'}`}
          >
            {message.text}
            {message.source && (
              <a className="ask-ai-cite" href={message.source}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M2 8L8 2M8 2H3.5M8 2v4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                source: {message.source}
              </a>
            )}
          </div>
        ))}
      </div>

      <form
        className="mt-5 flex flex-wrap items-center gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          ask(input)
        }}
      >
        <label htmlFor="ask-ai-input" className="sr-only">
          Ask a question
        </label>
        <input
          id="ask-ai-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="What is Throughput Engineering?"
          className="glass-input min-w-0 flex-1 px-4 py-3 text-[15px]"
        />
        <button type="submit" className="glass-button glass-button--primary">
          Ask
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {DEMO.askAiQuestions.slice(0, 4).map((question) => (
          <button key={question} type="button" onClick={() => ask(question)} className="glass-chip hover:bg-white/50">
            {question}
          </button>
        ))}
      </div>

      <p className="mt-5 text-[12px] leading-relaxed text-text-dim">{DEMO.askAiDisclaimer}</p>
    </div>
  )
}

export function knowledgeBaseForAgents() {
  return KNOWLEDGE_BASE.map((entry) => ({
    question: entry.question,
    answer: entry.answer,
    source: entry.source,
  }))
}
