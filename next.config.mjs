/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: process.cwd(),
  // The lead magnet library is read from disk at request time; make sure the
  // markdown files ship with the serverless output.
  outputFileTracingIncludes: {
    '/**': ['./content/skills/**', './content/teardowns/**'],
  },
  turbopack: { root: process.cwd() },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/token-cost-estimator', destination: '/ai-cost-estimator', permanent: true },
      { source: '/token-cost-estimator/:path*', destination: '/ai-cost-estimator/:path*', permanent: true },
      { source: '/industries', destination: '/who-we-serve', permanent: true },
      { source: '/industries/:path*', destination: '/who-we-serve/:path*', permanent: true },
      { source: '/company-brain', destination: '/what-we-ship/company-brain', permanent: true },
      { source: '/what-we-ship/agent-factory', destination: '/agent-factory', permanent: true },
      { source: '/billable-hour-leak-audit', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/diagnostics/ai-native-readiness', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/diagnostics/agent-led-delivery', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/diagnostics/agent-workforce', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/diagnostics/billable-hour-leak', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/diagnostics/client-intake', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/diagnostics/scope-margin', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/diagnostics/billing-cash', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/diagnostics/delivery-risk', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/agentic-crm', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/audits', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/audits/:path*', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/ai-native-org-audit', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/ai-native-org-audit/:path*', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/org-audit', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/harness-audit', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/site-audit', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/document-audit', destination: '/diagnostics/ai-native-ops', permanent: true },
      { source: '/sample-run', destination: '/diagnostics/ai-native-ops', permanent: true },
    ]
  },
}

export default nextConfig
