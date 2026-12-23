import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    plugin: 'src/plugin/index.ts',
    react: 'src/adapters/react/index.ts',
    vue: 'src/adapters/vue/index.ts',
  },
  outDir: 'dist',
  format: ['esm', 'cjs'],
  fixedExtension: true,
  dts: true,
  clean: true,
  publint: true,
  deps: {
    neverBundle: [
      'vite',
      'fast-glob',
      'glob',
      'ts-morph',
      'react',
      'react-dom',
      'vue',
      '@vue/compiler-sfc',
      'zod',
    ],
  },
});
