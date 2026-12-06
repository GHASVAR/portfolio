import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: "/portfolio",
  // مخزن عمومی «portfolio» در GitHub Pages (تصویب ticket 12/13)؛ با تغییر نام مخزن، این مقدار و پیشوندهای دستی img در Hero/About باید همزمان عوض شوند.
};

export default nextConfig;
