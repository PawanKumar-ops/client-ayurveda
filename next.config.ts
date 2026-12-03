import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "india.indewild.com",
        pathname: "/cdn/shop/files/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/g4d4xft3/image/upload/**",
      },
    ],
  },
};

export default nextConfig;
