import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';

// Turbopack is the default bundler in Next 16 for both `next dev` and
// `next build`. Tailwind runs through postcss.config.mjs, which Turbopack
// picks up on its own, so no `turbopack` block is needed here.
const nextConfig: NextConfig = {
  // Playwright runs its own dev server next to a normal one, so it gets a
  // separate build directory and tsconfig to keep the two from clashing.
  ...(process.env.PLAYWRIGHT_TEST === 'true' && {
    distDir: '.next-playwright',
    devIndicators: false,
  }),
};

export default function config(phase: string): NextConfig {
  return {
    ...nextConfig,
    typescript: {
      tsconfigPath:
        process.env.PLAYWRIGHT_TEST === 'true'
          ? 'tsconfig.playwright.json'
          : phase === PHASE_PRODUCTION_BUILD
            ? 'tsconfig.build.json'
            : 'tsconfig.json',
    },
  };
}
