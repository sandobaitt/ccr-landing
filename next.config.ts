import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Solo WebP: AVIF pesa algo menos, pero decodificarlo traba el scroll en celulares modestos
    formats: ['image/webp'],
    // Las únicas imágenes externas son las que se cargan en Sanity
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' },
    ],
  },
};

export default nextConfig;
