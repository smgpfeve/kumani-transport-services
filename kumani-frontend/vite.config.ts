import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Determine base path based on environment
  // Custom domain production: base "/"
  // Temporary GitHub Pages URL: base "/kumani-transport-services/"
  // Local development: base "/"
  const isCustomDomain = process.env.VITE_PUBLIC_SITE_URL?.startsWith('https://') &&
    !process.env.VITE_PUBLIC_SITE_URL?.includes('github.io')

  const base = isCustomDomain ? '/' : '/kumani-transport-services/'

  return {
    base,
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      outDir: '../../docs',
      sourcemap: true,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            supabase: ['@supabase/supabase-js'],
            icons: ['lucide-react'],
          },
        },
      },
    },
    server: {
      port: 3000,
      open: true,
    },
  }
})