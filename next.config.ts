import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL('https://bg3.wiki/**'), new URL('https://bg3-helper.web.app/**')],
  },
};

export default nextConfig;
