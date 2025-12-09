import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  // Useful for static exports ('next export') 
  // where Next.js image optimization isn't available.
  images: {
    unoptimized: true,
  },
  // Allows the project to build even if ESLint reports errors.
  // It is generally better to fix these errors instead.
  eslint: {
    ignoreDuringBuilds: true,
  },
  // !! DANGER !!
  // This allows your project to build even if it has TypeScript 
  // type errors.
  // It is highly recommended that you fix the type errors 
  // instead of using this.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;