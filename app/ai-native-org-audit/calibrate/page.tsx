import { redirect } from 'next/navigation'

/**
 * The pre-audit calibration step was removed: the hero form now goes straight
 * to the audit page, where the submitted domain is prefilled. This route stays
 * as a redirect so old links and shared URLs keep working.
 */
export default async function CalibratePage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>
}) {
  const params = await searchParams
  const url = String(params.url ?? '').trim().slice(0, 400)
  redirect(url ? `/ai-native-org-audit?url=${encodeURIComponent(url)}` : '/ai-native-org-audit')
}
