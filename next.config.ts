import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Without this, importing a few icons pulls the entire Fluent icon set
    // (several MB) into every page's JavaScript.
    optimizePackageImports: ["@fluentui/react-icons"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
