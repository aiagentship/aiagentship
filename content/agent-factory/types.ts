export type AgentUseCase = {
  slug: string
  title: string
  department: string
  industries: string[]
  summary: string
  job: string
  brainSources: string[]
  skill: string
  tools: string[]
  output: string
  approval: string
  metric: string
}

export const AGENT_FACTORY_DEPARTMENTS = [
  'Leadership',
  'Executive',
  'Research',
  'Design',
  'Strategy',
  'Engineering',
  'Product',
  'Marketing',
  'Sales',
  'Customer Support',
  'Revenue',
  'Project Management',
  'Finance & Capital',
  'Accounting',
  'HR & Talent',
  'Operations',
  'Data Analytics',
  'Knowledge',
  'Legal',
  'PR & Communications',
  'Compliance',
  'IT Support',
  'Investor Relations',
  'Procurement',
  'Quality Assurance',
] as const

export const AGENT_FACTORY_INDUSTRIES = [
  'All',
  'PE / VC',
  'Accounting & Audit',
  'Consulting & Agencies',
  'Legal & Compliance',
  'B2B Revenue',
  'Financial Services',
  'Healthcare',
  'Manufacturing',
  'Insurance',
  'Technology',
  'Government',
] as const

export const departmentSlug = (name: string) => name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
