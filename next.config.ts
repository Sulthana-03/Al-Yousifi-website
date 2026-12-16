import type { NextConfig } from "next";

// The site is exported as fixed files into out/ for Firebase Hosting.
// Redirects from the old website addresses are in firebase.json.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
