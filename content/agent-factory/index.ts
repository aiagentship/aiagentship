import { AGENT_USE_CASES_1 } from './part-1'
import { AGENT_USE_CASES_2 } from './part-2'
import { AGENT_USE_CASES_3 } from './part-3'
import { AGENT_USE_CASES_4 } from './part-4'
import { AGENT_USE_CASES_5 } from './part-5'
import { AGENT_FACTORY_DEPARTMENTS, AGENT_FACTORY_INDUSTRIES, departmentSlug } from './types'

export type { AgentUseCase } from './types'
export { AGENT_FACTORY_DEPARTMENTS, AGENT_FACTORY_INDUSTRIES, departmentSlug }

export const AGENT_USE_CASES = [
  ...AGENT_USE_CASES_1,
  ...AGENT_USE_CASES_2,
  ...AGENT_USE_CASES_3,
  ...AGENT_USE_CASES_4,
  ...AGENT_USE_CASES_5,
]

export const AGENT_FACTORY_STATS = {
  useCases: AGENT_USE_CASES.length,
  departments: AGENT_FACTORY_DEPARTMENTS.length,
  industries: AGENT_FACTORY_INDUSTRIES.length - 1,
} as const

export function useCasesForDepartment(department: string) {
  return AGENT_USE_CASES.filter((useCase) => useCase.department === department)
}
