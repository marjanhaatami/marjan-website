import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",             // `next build` writes a plain static site to out/
  trailingSlash: true,          // out/projects/x/index.html, which suits static hosts
  images: { unoptimized: true } // static export has no image optimisation server
};

export default config;
