import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// Static export: the whole site is plain files, ready for S3 + CloudFront.
// Dev uses its own folder so `npm run build` can't clobber a running `npm run dev`.
export default function config(phase: string): NextConfig {
  return {
    output: "export",
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    images: { unoptimized: true },
    trailingSlash: true,
    outputFileTracingRoot: __dirname,
  };
}
