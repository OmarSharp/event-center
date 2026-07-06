import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

module.exports = {
    images: {
        // Set a lower duration (in seconds) so images expire faster
        minimumCacheTTL: 60,
    },
}


export default nextConfig;
