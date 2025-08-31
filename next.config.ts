import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    turbopack: {
    root: __dirname,
  },
   images: {
    domains: ["test.blockfuselabs.com"],
  },
};

export default nextConfig;
