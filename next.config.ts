import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The arena dashboard is read-only over precomputed, verified run data.
  // No agent execution endpoints are exposed to the public.
  poweredByHeader: false,
};

export default nextConfig;
