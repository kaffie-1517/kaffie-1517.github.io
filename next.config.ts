import type { NextConfig } from "next";

// Static export: the whole site is plain files, ready for S3 + CloudFront.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
