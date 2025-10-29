// next.config.js
const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.resolve.alias["@"] = path.resolve(__dirname, "src");
    return config;
  },
  // ADD THIS: Fix .ts/.tsx imports
  transpilePackages: ["axios"],
  experimental: {
    // Optional: Helps with path resolution
    appDir: true,
  },
};

module.exports = nextConfig;
