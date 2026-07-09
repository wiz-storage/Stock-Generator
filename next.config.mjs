/**
 * Static-export config so the app can be deployed to GitHub Pages via Actions.
 * basePath/assetPrefix are driven by NEXT_PUBLIC_BASE_PATH, which the deploy
 * workflow sets to "/<repo-name>" for a project site. Locally it stays empty.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
