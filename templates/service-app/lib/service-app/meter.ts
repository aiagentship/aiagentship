// Usage meter: one call is one credit (or a fraction for cheap tools).
// Production stores this in a durable table; the template keeps it in memory
// so the pricing model is visible in the code.

type Usage = { calls: number; credits: number }

const usageByCaller = new Map<string, Usage>()

export function recordCall(caller: string, credits = 1): Usage {
  const current = usageByCaller.get(caller) ?? { calls: 0, credits: 0 }
  current.calls += 1
  current.credits += credits
  usageByCaller.set(caller, current)
  return current
}

export function usageFor(caller: string): Usage {
  return usageByCaller.get(caller) ?? { calls: 0, credits: 0 }
}

export function readCaller(request: Request): string {
  // Production: derive the caller from an API key or subscription token.
  const token = request.headers.get('authorization')
  return token ? token.slice(-8) : 'anonymous'
}
