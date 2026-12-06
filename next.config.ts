import type { NextConfig } from 'next';

// Exported as static HTML so the same build runs on GitHub Pages (amrut.is-a.dev today) or Vercel.
// Images are pre-compressed WebP in src/assets, so the runtime optimiser isn't needed.
const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
