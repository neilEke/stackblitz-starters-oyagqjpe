/** @type {import('next').NextConfig} */
const nextConfig = {
  // Try adding this to help the compiler ignore certain worker issues
  webpack: (config) => {
    config.resolve.fallback = { fs: false };
    return config;
  },
};

export default nextConfig;
