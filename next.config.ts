import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/media/image-loader.ts",
    deviceSizes: [320, 480, 640, 768, 960, 1122, 1440],
    imageSizes: [64, 96, 128, 256],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/favicon.svg", destination: "/zainab-abdullah-favicon.webp", permanent: true },
      { source: "/assets/brand/logo-light.webp", destination: "/assets/brand/zainab-abdullah-logo-light.webp", permanent: true },
      { source: "/assets/brand/logo-dark-colour.webp", destination: "/assets/brand/zainab-abdullah-logo-dark.webp", permanent: true },
      { source: "/assets/brand/logo-dark.png", destination: "/assets/brand/zainab-abdullah-logo-dark-original.webp", permanent: true },
      { source: "/assets/brand/logo-light.png", destination: "/assets/brand/zainab-abdullah-logo-light-original.webp", permanent: true },
      { source: "/og-image.png", destination: "/zainab-abdullah-growth-strategy.webp", permanent: true },
      { source: "/og-zainab-abdullah.jpg", destination: "/zainab-abdullah-paid-advertising-social-preview.webp", permanent: true },

      {
        source: "/how-to-grow-small-business-on-social-media",
        destination: "/blog/how-to-grow-small-business-on-social-media",
        permanent: true,
      },
      {
        source: "/7-types-of-content-every-business-should-post",
        destination: "/blog/7-types-of-content-every-business-should-post",
        permanent: true,
      },
      {
        source: "/social-media-marketing-mistakes",
        destination: "/blog/social-media-marketing-mistakes",
        permanent: true,
      },
      {
        source: "/what-is-digital-marketing",
        destination: "/blog/what-is-digital-marketing",
        permanent: true,
      },
      {
        source: "/how-to-create-social-media-strategy-2026",
        destination: "/blog/how-to-create-social-media-strategy-2026",
        permanent: true,
      },
      {
        source: "/instagram-reach-dropping-despite-consistent-posting",
        destination: "/blog/instagram-reach-dropping-despite-consistent-posting",
        permanent: true,
      },
      {
        source: "/why-meta-ads-suddenly-stopped-working",
        destination: "/blog/why-meta-ads-suddenly-stopped-working",
        permanent: true,
      },
      {
        source: "/your-followers-are-not-your-reach-anymore",
        destination: "/blog/your-followers-are-not-your-reach-anymore",
        permanent: true,
      },
      {
        source: "/why-professional-looking-content-may-be-performing-worse",
        destination: "/blog/why-professional-looking-content-may-be-performing-worse",
        permanent: true,
      },
      {
        source: "/social-media-posts-get-views-but-no-customers",
        destination: "/blog/social-media-posts-get-views-but-no-customers",
        permanent: true,
      },
      {
        source: "/can-dentists-advertise-on-chatgpt",
        destination: "/blog/can-dentists-advertise-on-chatgpt",
        permanent: true,
      },
      {
        source: "/measure-chatgpt-ads-click-to-booked-job",
        destination: "/blog/measure-chatgpt-ads-click-to-booked-job",
        permanent: true,
      },
      {
        source: "/meta-ads-leads-but-no-sales",
        destination: "/blog/meta-ads-leads-but-no-sales",
        permanent: true,
      },
      {
        source: "/mobile-form-errors-paid-ads-lost-leads",
        destination: "/blog/mobile-form-errors-paid-ads-lost-leads",
        permanent: true,
      },
      {
        source: "/google-ads-search-terms-wasted-budget",
        destination: "/blog/google-ads-search-terms-wasted-budget",
        permanent: true,
      },
      {
        source: "/why-cheaper-leads-increase-customer-acquisition-cost",
        destination: "/blog/why-cheaper-leads-increase-customer-acquisition-cost",
        permanent: true,
      },
      {
        source: "/meta-ads-budget-increase-cpa-scaling",
        destination: "/blog/meta-ads-budget-increase-cpa-scaling",
        permanent: true,
      },
      {
        source: "/performance-max-existing-demand-roas-incrementality",
        destination: "/blog/performance-max-existing-demand-roas-incrementality",
        permanent: true,
      },
      {
        source: "/meta-capi-deduplication-purchase-events",
        destination: "/blog/meta-capi-deduplication-purchase-events",
        permanent: true,
      },
      {
        source: "/highest-spend-ad-vs-best-creative",
        destination: "/blog/highest-spend-ad-vs-best-creative",
        permanent: true,
      },
      {
        source: "/retargeting-frequency-audience-saturation",
        destination: "/blog/retargeting-frequency-audience-saturation",
        permanent: true,
      },
      {
        source: "/hypothesis-driven-marketing-swipe-file",
        destination: "/blog/hypothesis-driven-marketing-swipe-file",
        permanent: true,
      },
      {
        source: "/conversion-lag-unfinished-cpa-data",
        destination: "/blog/conversion-lag-unfinished-cpa-data",
        permanent: true,
      },
      {
        source: "/ads-generate-leads-but-no-confirmed-jobs",
        destination: "/blog/ads-generate-leads-but-no-confirmed-jobs",
        permanent: true,
      },
      {
        source: "/why-one-roas-target-can-favor-wrong-products",
        destination: "/blog/why-one-roas-target-can-favor-wrong-products",
        permanent: true,
      },
      {
        source: "/google-ads-spending-but-no-sales",
        destination: "/blog/google-ads-spending-but-no-sales",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/assets/optimized/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/studio/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
    ];
  },
};
export default nextConfig;
