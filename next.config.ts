import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Cover uploads go through server actions; allow up to the 5 MB image limit.
  experimental: { serverActions: { bodySizeLimit: '6mb' } },
};

export default nextConfig;
