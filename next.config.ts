import type { NextConfig } from "next";
import python from "pyodide/package.json";

const config: NextConfig = {
  // Static pages only, so hosting on Cloudflare stays free.
  output: "export",
  turbopack: { root: __dirname },
  // The folder in public/pyodide that scripts/copy-python.mjs makes.
  env: { PYTHON_FILES: python.version },
};

export default config;
