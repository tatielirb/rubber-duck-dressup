// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import postcss, { type AtRule, type Rule } from 'postcss'
import dts from 'vite-plugin-dts'

const isKeyframes = (rule: Rule) => rule.parent?.type === 'atrule' && /keyframes$/.test((rule.parent as AtRule).name)

// O Tailwind gera classes soltas (`.flex`, `.hidden`...) e variáveis em `:root`. Se isso fosse para a página do
// site que usa o pacote, sobrescreveria o CSS dele. Aqui tudo passa a valer só dentro do componente (`.rdd`).
function scopeStyles(): Plugin {
  return {
    name: 'rdd-scope-styles',
    enforce: 'post',
    async generateBundle(_options, bundle) {
      for (const asset of Object.values(bundle)) {
        if (asset.type !== 'asset' || !asset.fileName.endsWith('.css')) continue
        const root = postcss.parse(String(asset.source))
        root.walkAtRules('layer', (layer) => {
          if (layer.params === 'utilities') {
            layer.walkRules((rule) => {
              if (isKeyframes(rule)) return
              rule.selectors = rule.selectors.map((selector) => `.rdd ${selector}`)
            })
          }
          if (layer.params === 'theme') {
            layer.walkRules((rule) => {
              if (rule.selector === ':root,:host') rule.selector = '.rdd'
            })
          }
        })
        asset.source = root.toString()
      }
    },
  }
}

// Gera o pacote publicado no npm (dist-lib). O site continua sendo gerado por `vite.config.ts`.
export default defineConfig({
  plugins: [react(), tailwindcss(), scopeStyles(), dts({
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
        'src/lib/analytics.ts',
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
