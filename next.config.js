/** @type {import('next').NextConfig} */
const nextConfig = {
     reactStrictMode: false,   // ← thêm dòng này
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
};

module.exports = nextConfig;