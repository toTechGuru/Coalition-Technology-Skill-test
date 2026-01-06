import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fedskillstest.ct.digital",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "fedskillstest.coalitiontechnologies.workers.dev",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
