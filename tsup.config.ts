import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    // Main entry point
    'index': 'types.ts',
    // Module-specific entry points
    'content/index': 'content/index.ts',
    // 'sections/index': 'sections/index.ts', // Temporarily disabled due to import issues
    'forms/index': 'forms/index.ts',
    'navigation/index': 'navigation/index.ts',
    'interactive/index': 'interactive/index.ts',
    'dashboards/index': 'dashboards/index.ts',
    'media/index': 'media/index.ts',
    'layout/index': 'layout/index.ts',
    'ecommerce/index': 'ecommerce/index.ts',
    'ui-elements/index': 'ui-elements/index.ts',
    'data/index': 'data/index.ts'
  },
  format: ['esm'],
  dts: true,
  clean: true,
  outDir: 'dist',
  splitting: false,
  sourcemap: true,
  minify: false,
  external: ['react', 'react-dom', 'react-query', '@tanstack/react-query'],
  treeshake: true
})