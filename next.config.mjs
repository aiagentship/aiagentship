/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: process.cwd(),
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
      { source: '/billable-hour-leak-audit', destination: '/diagnostics/billable-hour-leak', permanent: true },
      { source: '/what-we-ship/agent-factory', destination: '/agent-factory', permanent: true },
      { source: '/agentic-crm', destination: '/diagnostics', permanent: true },
      { source: '/audits/agentic-crm', destination: '/diagnostics', permanent: true },
      { source: '/audits/agentic-crm/:path*', destination: '/diagnostics', permanent: true },
      { source: '/audits/revenue/:path*', destination: '/diagnostics', permanent: true },
      { source: '/audits/client-input-intake', destination: '/diagnostics/client-intake', permanent: true },
      { source: '/audits/scope-margin-leak', destination: '/diagnostics/scope-margin', permanent: true },
      { source: '/audits/delivery-deadline-risk', destination: '/diagnostics/billing-cash', permanent: true },
      { source: '/audits/billable-hour-leak', destination: '/diagnostics/billable-hour-leak', permanent: true },
      { source: '/audits/client-intake', destination: '/diagnostics/client-intake', permanent: true },
      { source: '/audits/scope-margin', destination: '/diagnostics/scope-margin', permanent: true },
      { source: '/audits/delivery-risk', destination: '/diagnostics/billing-cash', permanent: true },
      { source: '/diagnostics/delivery-risk', destination: '/diagnostics/billing-cash', permanent: true },
      { source: '/audits', destination: '/diagnostics', permanent: true },
      { source: '/audits/:path*', destination: '/diagnostics', permanent: true },
      { source: '/ai-native-org-audit', destination: '/diagnostics', permanent: true },
      { source: '/ai-native-org-audit/:path*', destination: '/diagnostics', permanent: true },
      { source: '/org-audit', destination: '/diagnostics', permanent: true },
    ]
  },
}

export default nextConfig
