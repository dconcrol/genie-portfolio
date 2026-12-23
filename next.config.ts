import type { NextConfig } from "next";

// GitHub Pages serves the site from /<repo-name>. Set NEXT_PUBLIC_BASE_PATH
// (e.g. "/genie-portfolio") at build time; leave it empty for a root domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
