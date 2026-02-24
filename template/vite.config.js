import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { execSync } from 'child_process'

let gitVersion = 'dev'
try {
  gitVersion = execSync('git describe --tags --always').toString().trim()
} catch {
  // No git repo yet -- use fallback
}

// Emits a version.json asset for deploy-time version checking
function versionJsonPlugin(version) {
  return {
    name: 'version-json',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ version }),
      })
    },
  }
}

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(gitVersion),
  },
  plugins: [
    react(),
    versionJsonPlugin(gitVersion),
    process.env.ANALYZE && visualizer({
      filename: 'dist/bundle-report.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ].filter(Boolean),
  server: {
    port: 3000,
    open: true,
  },
  build: {
    chunkSizeWarningLimit: 600,
    reportCompressedSize: false,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-utils/setup.js'],
    css: false,
  },
})
