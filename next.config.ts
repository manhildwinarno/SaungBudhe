import type { NextConfig } from "next";
import createNextintlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};
const withNextIntl = createNextintlPlugin();

export default withNextIntl(nextConfig);
