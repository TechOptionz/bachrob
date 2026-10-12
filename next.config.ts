import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    /* Tailwind output is ~14 KB; inlining it removes the render-blocking
       stylesheet request that PageSpeed flagged on mobile. */
    inlineCss: true,
  },
};

export default nextConfig;
