// Task ledger: the north star of a Service App is task completion.
// An agent delegates a task; we record whether it was completed, blocked on a
// partner, rejected, or failed - and which sources it read.
//
// Production stores this in a durable table. The template keeps it in memory
// so the metric model is visible in the code.

export type TaskState = 'requested' | 'in_progress' | 'needs_approval' | 'completed' | 'rejected' | 'failed'

export type TaskRecord = {
  id: string
  tool: string
  caller: string
  state: TaskState
  sources: string[]
  createdAt: string
  updatedAt: string
}

const tasks = new Map<string, TaskRecord>()
let counter = 0

export function openTask(input: { tool: string; caller: string; sources?: string[] }): TaskRecord {
  counter += 1
  const now = new Date().toISOString()
  const task: TaskRecord = {
    id: `task_${String(counter).padStart(6, '0')}`,
    tool: input.tool,
    caller: input.caller,
    state: 'requested',
    sources: Array.isArray(input.sources) ? input.sources.map(String) : [],
    createdAt: now,
    updatedAt: now,
  }
  tasks.set(task.id, task)
  return task
}

export function transition(id: string, state: TaskState): TaskRecord | undefined {
  const task = tasks.get(id)
  if (!task) return undefined
  task.state = state
  task.updatedAt = new Date().toISOString()
  return task
}

export function getTask(id: string): TaskRecord | undefined {
  return tasks.get(id)
}

export function completionMetrics() {
  const all = [...tasks.values()]
  const count = (state: TaskState) => all.filter((t) => t.state === state).length
  const completed = count('completed')
  const rejected = count('rejected')
  const failed = count('failed')
  const needsApproval = count('needs_approval')
  const inFlight = count('requested') + count('in_progress')
  const resolved = completed + rejected + failed
  const byTool: Record<string, { total: number; completed: number }> = {}
  for (const task of all) {
    const entry = (byTool[task.tool] ??= { total: 0, completed: 0 })
    entry.total += 1
    if (task.state === 'completed') entry.completed += 1
  }
  return {
    north_star: 'task completion rate',
    total: all.length,
    completed,
    rejected,
    failed,
    needs_approval: needsApproval,
    in_flight: inFlight,
    // The north star: share of resolved tasks that actually completed.
    completion_rate: resolved > 0 ? Math.round((completed / resolved) * 100) / 100 : null,
    by_tool: byTool,
  }
}
