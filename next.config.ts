import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site became a single page: old inner pages point to their home-page sections.
  async redirects() {
    return [
      { source: "/about", destination: "/#why", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/portfolio", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
