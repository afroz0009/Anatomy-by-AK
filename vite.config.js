import { defineConfig } from 'vite'

// Build with a relative base so the site works both on the default GitHub
// Pages project URL (`/Anatomy-by-AK/`) and on a future custom domain root.
// Asset URLs in JS are built from import.meta.env.BASE_URL — see
// src/utils/paths.js — because `base` alone does not rewrite string literals.
const PRODUCTION_BASE = './'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? PRODUCTION_BASE : '/',
  build: {
    target: 'esnext',
    assetsInlineLimit: 0
  },
  server: {
    port: 3000,
    open: true
  }
}))
