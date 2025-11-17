import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  transpilePackages: [
    'tamagui',
    '@tamagui/core',
    '@tamagui/animations-react-native',
    '@tamagui/config',
    'react-native-web',
    'react-native-svg',
  ],
  // Turbopack configuration for Next.js 16
  turbopack: {
    resolveAlias: {
      'react-native': 'react-native-web',
    },
  },
  // Keep webpack config for backward compatibility
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': 'react-native-web',
    }
    config.resolve.extensions = [
      '.web.js',
      '.web.jsx',
      '.web.ts',
      '.web.tsx',
      ...config.resolve.extensions,
    ]
    return config
  },
};

export default nextConfig;
