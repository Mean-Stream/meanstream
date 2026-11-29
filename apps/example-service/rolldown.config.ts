import { defineConfig } from 'rolldown';
// eslint-disable-next-line @nx/enforce-module-boundaries
import packageJson from '../../package.json' with { type: 'json' };

// Installed at runtime instead of bundled (native addons, dynamic requires).
const dependencies = Object.keys(packageJson.dependencies);

export default defineConfig([
  {
    input: 'src/main.ts',
    platform: 'node',
    tsconfig: 'tsconfig.app.json',
    external: (id) =>
      dependencies.some((dep) => id === dep || id.startsWith(`${dep}/`)),
    output: {
      dir: '../../dist/apps/example-service',
      cleanDir: true,
      format: 'esm',
      entryFileNames: '[name].mjs',
      sourcemap: true,
    },
  },
]);
