import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import { projects } from './src/projects.js'

export default defineConfig({
  base: './',
  resolve: { alias: [{ find: /^three$/, replacement: fileURLToPath(new URL('./vendor/three/build/three.module.js', import.meta.url)) }] },
  build: {
    modulePreload: false,
    rollupOptions: {
      output: { format: 'iife', inlineDynamicImports: true },
    },
  },
  plugins: [{
    name: 'local-case-pages',
    apply: 'build',
    async closeBundle() {
      const index = new URL('./dist/index.html', import.meta.url)
      const html = (await readFile(index, 'utf8'))
        .replace('<script type="module" crossorigin ', '<script defer ')
        .replace('<link rel="stylesheet" crossorigin ', '<link rel="stylesheet" ')
      await writeFile(index, html)
      for (const project of projects) {
        const folder = new URL('./dist/' + project.slug + '/', import.meta.url)
        await mkdir(folder, { recursive: true })
        const page = html
          .replace('<html lang="ru">', '<html lang="ru" data-project="' + project.slug + '">')
          .replaceAll('"./assets/', '"../assets/')
          .replace('href="./styles.css"', 'href="../styles.css"')
          .replace('href="./icon.svg"', 'href="../icon.svg"')
        await writeFile(new URL('index.html', folder), page)
      }
    },
  }],
})


