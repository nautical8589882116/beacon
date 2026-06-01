import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Next doesn't infer it from lockfiles in parent
  // directories (the dev environment nests this app under other tooling).
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
