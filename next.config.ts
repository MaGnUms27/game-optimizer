import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/estimate", destination: "/calculator", permanent: true },
      { source: "/estimator", destination: "/calculator", permanent: true },
    ];
  },
};

export default nextConfig;
