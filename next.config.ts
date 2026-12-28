import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    /* Tailwind output is ~14 KB; inlining it removes the render-blocking
       stylesheet request that PageSpeed flagged on mobile. */
    inlineCss: true,
  },
  /* Addresses from the previous site that Google and old links still send
     people to. Without these they land on the 404 page. */
  async redirects() {
    return [
      { source: "/meet-the-team", destination: "/team", permanent: true },
    ];
  },
};

export default nextConfig;
