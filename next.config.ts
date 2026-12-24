import type { NextConfig } from "next";

const config: NextConfig = {
  // Static pages only, so hosting on Cloudflare stays free.
  output: "export",
  turbopack: { root: __dirname },
};

export default config;
