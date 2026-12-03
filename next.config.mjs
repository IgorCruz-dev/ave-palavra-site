import type { NextConfig } from 'next';

/**
 * Configuração do Next.js para exportação estática.
 */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
