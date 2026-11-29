import { defineConfig } from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/example-service',
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    name: 'example-service',
    watch: false,
    globals: false,
    environment: 'node',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    passWithNoTests: true,
    reporters: ['default'],
    coverage: {
      reportsDirectory: '../../coverage/apps/example-service',
      provider: 'v8' as const,
    }
  },
}));
