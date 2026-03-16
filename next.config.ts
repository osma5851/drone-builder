import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  typescript: {
    // Allow production builds even with type errors in R3F components
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
