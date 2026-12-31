import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
  },
  // Old addresses that people or search engines may still have.
  async redirects() {
    return [
      { source: "/solutions/marketing", destination: "/products/crm", permanent: true },
      { source: "/solutions/service", destination: "/products/crm", permanent: true },
      { source: "/solutions/operations", destination: "/products/hrms", permanent: true },
      { source: "/blog/1", destination: "/blog/crm-logic-for-real-estate-teams", permanent: true },
      { source: "/blog/2", destination: "/blog/website-speed-that-converts", permanent: true },
      { source: "/blog/3", destination: "/blog/automation-for-finance-operations", permanent: true },
      { source: "/websites", destination: "/services/web", permanent: true },
    ];
  },
};

export default nextConfig;
