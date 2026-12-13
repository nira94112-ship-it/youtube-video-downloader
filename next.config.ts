import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ["192.168.56.1", "127.0.0.1"],
  serverExternalPackages: [
    "@distube/ytdl-core",
    "ffmpeg-static",
    "jsdom",
  ],
  outputFileTracingIncludes: {
    "/api/download": [
      "./node_modules/ffmpeg-static/**/*",
      "./node_modules/@distube/ytdl-core/**/*",
    ],
    "/api/info": [
      "./node_modules/@distube/ytdl-core/**/*",
    ],
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**.ytimg.com" },
      { protocol: "https", hostname: "**.ggpht.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
