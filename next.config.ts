import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "liga-facil-api.onrender.com",
        pathname: "/uploads/**"
      }
    ]
  }
};

export default nextConfig;