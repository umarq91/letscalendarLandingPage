import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// This project sits inside a repo that has its own lockfiles, so Next infers the
// wrong workspace root and tries to compile the parent app. Pin the root here.
const root = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: { root },
};

export default nextConfig;
