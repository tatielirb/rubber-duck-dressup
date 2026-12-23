// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

// Gera o pacote publicado no npm (dist-lib). O site continua sendo gerado por `vite.config.ts`.
export default defineConfig({
  plugins: [react(), tailwindcss(), dts({
      tsconfigPath: './tsconfig.lib.json',
      entryRoot: 'src',
      include: ['src'],
      exclude: [
        'src/test',
        'src/main.tsx',
        'src/App.tsx',
        'src/i18n.ts',
        'src/components/Header.tsx',
        'src/components/LanguageSwitcher.tsx',
        'src/components/ThemeToggle.tsx',
        'src/components/DuckIcon.tsx',
        'src/lib/theme.ts',
        'src/lib/birthday.ts',
      ],
    })],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  publicDir: false,
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'style',
    },
    rollupOptions: {
      external: [/^react(\/|$)/, /^react-dom(\/|$)/, /^radix-ui(\/|$)/, 'clsx', 'tailwind-merge', 'class-variance-authority'],
      // O componente usa estado e localStorage: no Next.js (App Router) ele precisa ser um componente de cliente.
      output: { banner: "'use client'" },
    },
  },
})
