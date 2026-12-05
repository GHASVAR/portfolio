import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // shortcut: basePath فعلاً خالی است؛ <username>/portfolio در ticket 09 و پس از ساخت حساب GitHub تنظیم و ثبت می‌شود.
};

export default nextConfig;
