import type { NextConfig } from "next";

/**
 * Normal build: server rendering + API routes (/api/enquiry, /api/careers).
 * GitHub Pages build (STATIC_EXPORT=1): fully static files in ./out, served under /<repo> (BASE_PATH).
 */
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  images: isStatic ? { loader: "custom", loaderFile: "./src/lib/image-loader.ts" } : { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE_PATH: isStatic ? process.env.BASE_PATH || "" : "" },
  ...(isStatic ? { output: "export", trailingSlash: true, distDir: ".next-static", basePath: process.env.BASE_PATH || "" } : {}),
};

export default nextConfig;
