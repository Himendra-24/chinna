import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: path.resolve(__dirname),
  outputFileTracingIncludes: {
    "/birthday.html": ["./src/templates/birthday.html"],
    "/last.html": ["./src/templates/last.html"],
  },
};

export default nextConfig;
