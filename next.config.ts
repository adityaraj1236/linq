import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ['@clerk/shared', '@clerk/nextjs', '@clerk/clerk-react'],
};

export default nextConfig;
