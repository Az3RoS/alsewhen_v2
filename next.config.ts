import type { NextConfig } from "next";

// Static export for GitHub Pages. For a project site (username.github.io/world-seeds)
// set NEXT_PUBLIC_BASE_PATH=/world-seeds at build time; leave it empty for a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
