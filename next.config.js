/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { domains: ["img.clerk.com", "logo.clearbit.com"] },
  experimental: { serverComponentsExternalPackages: ["pdf-parse"] },
};
module.exports = nextConfig;
