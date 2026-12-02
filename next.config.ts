import type { NextConfig } from 'next';

const isGithubPages = process.env.GITHUB_PAGES === 'true';
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'portfolio';

const nextConfig: NextConfig = {
  output: isGithubPages ? 'export' : undefined,
  trailingSlash: isGithubPages ? true : undefined,
  basePath: isGithubPages ? `/${repositoryName}` : undefined,
  experimental: { globalNotFound: true },
  turbopack: { root: process.cwd() },
  images: { unoptimized: isGithubPages, formats: ['image/avif', 'image/webp'] },
};

export default nextConfig;
