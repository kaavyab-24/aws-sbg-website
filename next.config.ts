import type { NextConfig } from "next";

// Safely extract just the hostname in case .env contains http:// or a port
const rawOrigin = process.env.DEV_ORIGIN?.trim();
const cleanHost = rawOrigin
  ?.replace(/^https?:\/\//, "")
  .split(":")[0]
  .split("/")[0];

const nextConfig: NextConfig = {
  allowedDevOrigins: cleanHost ? [cleanHost] : [],
};

export default nextConfig;
  