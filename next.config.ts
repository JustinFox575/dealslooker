import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["better-sqlite3", "better-auth"],
  images: {
    formats: ["image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "m.media-amazon.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "img2.55haitao.com" },
      { protocol: "https", hostname: "i5.walmartimages.com" },
      { protocol: "https", hostname: "**.ssl-images-amazon.com" },
    ],
  },
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "us.localhost",
    "ca.localhost",
    "uk.localhost",
    "de.localhost",
    "fr.localhost",
    "it.localhost",
    "es.localhost",
    "au.localhost",
    "sa.localhost",
    "sg.localhost",
  ],
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();

