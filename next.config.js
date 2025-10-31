const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  trailingSlash: true,
  images: {
    unoptimized: true,
    domains: ["localhost", "engohub.com"],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
  sassOptions: {
    includePaths: [path.join(process.cwd(), "src/lib/assets/scss")],
    prependData: `
      @import "variables.scss";
      @import "mixins.scss";
    `,
  },
};

module.exports = nextConfig;
