import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The arena dashboard is read-only over precomputed, verified run data.
  // No agent execution endpoints are exposed to the public.
  poweredByHeader: false,
  // Pin the tracing root to this project (a stray lockfile in a parent/home
  // directory can otherwise make Next infer the wrong workspace root).
  outputFileTracingRoot: process.cwd(),
  // Vercel serverless: ensure the JSON data + challenge specs are traced into
  // the /api function bundles (pages are static; API routes read these at runtime).
  outputFileTracingIncludes: {
    '/api/**/*': ['./data/**/*', './challenges/**/*'],
  },
};

export default nextConfig;
