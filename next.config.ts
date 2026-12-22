import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./lib/image-sizes.mjs";

const nextConfig: NextConfig = {
  output: "export",
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", deviceSizes, imageSizes },
};

export default nextConfig;
