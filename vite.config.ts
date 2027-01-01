import type { Plugin } from 'vite'

import { sveltekit } from '@sveltejs/kit/vite'
import { relative } from 'node:path'
// @ts-expect-error ts(7016)
import LightningCSS from 'postcss-lightningcss'
import TailwindCSS from 'tailwindcss'
import { defineConfig } from 'vite'

import { collect, write as writeIcons } from './scripts/icons.mjs'
import { ROOT } from './scripts/icons.mjs'
import tailwindConfig from './tailwind.config'

function icons(): Plugin {
  const run = (log: (msg: string) => void) => {
    const { icons, problems } = collect()
    writeIcons(icons)
    for (const problem of problems) log(problem)
    return problems as string[]
  }
  let building = false
  return {
    buildStart() {
      const problems = run(msg => this.warn(msg))
      if (problems.length && building)
        this.error(`${problems.length} icon problem(s), see above`)
    },
    configResolved(config) {
      building = config.command === 'build'
    },
    configureServer(server) {
      server.watcher.on('change', (file) => {
        if (/\/src\/.*\.(?:svelte|ts|js)$/.test(file))
          run(msg => server.config.logger.warn(`[icons] ${msg}`))
      })
    },
    name: 'icons',
  }
}

function reload(): Plugin {
  return {
    handleHotUpdate({ file, server }) {
      const path = relative(ROOT, file)
      if (/^src\/lib\/config\//.test(path)) {
        server.ws.send({ type: 'full-reload' })
        return []
      }
    },
    name: 'reload',
  }
}

export default defineConfig({
  css: {
    postcss: {
      plugins: [TailwindCSS(tailwindConfig), LightningCSS()],
    },
  },
  envPrefix: 'URARA_',
  plugins: [
    icons(),
    reload(),
    sveltekit(),
  ],
})
