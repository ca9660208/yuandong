import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: "/sitemap", destination: "/sitemap.xml", permanent: true }];
  },
  async headers() {
    // 頁面在 CDN（CloudFront）只快取 60 秒，部署後很快就會更新；預設是一年。
    // 只套用在頁面；/_next 與圖片等檔案維持原本的快取。
    const headers = [{ key: "Cache-Control", value: "public, max-age=0, s-maxage=60, must-revalidate" }];
    return [
      { source: "/((?!_next/|.*\\..*).*)", headers },
    ];
  },
};

export default nextConfig;
