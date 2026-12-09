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
      { source: '/audits/agentic-crm', destination: '/audits/company-brain', permanent: true },
      { source: '/agentic-crm', destination: '/audits/company-brain', permanent: true },
      { source: '/audits/agentic-crm/:path*', destination: '/audits/company-brain', permanent: true },
      { source: '/what-we-ship/agent-factory', destination: '/agent-factory', permanent: true },
      { source: '/audits/revenue/:path*', destination: '/audits/:path*', permanent: true },
      { source: '/audits/client-input-intake', destination: '/audits/client-intake', permanent: true },
      { source: '/audits/scope-margin-leak', destination: '/audits/scope-margin', permanent: true },
      { source: '/audits/delivery-deadline-risk', destination: '/audits/delivery-risk', permanent: true },
      { source: '/company-brain', destination: '/what-we-ship/company-brain', permanent: true },
      { source: '/ai-native-org-audit', destination: '/audits', permanent: true },
      { source: '/ai-native-org-audit/:path*', destination: '/audits', permanent: true },
      { source: '/org-audit', destination: '/audits', permanent: true },
    ]
  },
}

export default nextConfig
