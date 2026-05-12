import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    optimizePackageImports: ["@fortum/elemental-ui"],
  },
  cacheComponents: true,
  output: "standalone",
  reactStrictMode: false,
  compiler: {
    styledComponents: {
      // setting this will override the default for all environments.
      displayName: true,
      // Enabled by default.
      ssr: true,
      // Enabled by default.
      fileName: true,
      // Enabled by default.
      minify: true,
      // Enabled by default.
      transpileTemplateLiterals: true,
      // Enabled by default.
      cssProp: true,
    },
  },
};

export default nextConfig;
