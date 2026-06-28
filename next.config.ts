import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "svgl.app",
        pathname: "/library/**",
      },
    ],
  },
  allowedDevOrigins: ["172.23.16.1", "172.20.10.3"],
};

export default nextConfig;
