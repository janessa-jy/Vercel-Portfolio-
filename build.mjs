import * as esbuild from './node_modules/esbuild/lib/main.js'
import { execSync } from 'child_process'
import { mkdirSync, copyFileSync, writeFileSync, cpSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

async function build() {
  console.log('Building Janessa Ng portfolio...')

  // 1. Clean + create dist
  if (existsSync('dist')) {
    cpSync('dist', 'dist_backup', { recursive: true, force: true })
  }
  mkdirSync('dist', { recursive: true })
  mkdirSync('dist/assets', { recursive: true })
  mkdirSync('dist/images', { recursive: true })

  // 2. Build Tailwind CSS
  console.log('  → Building Tailwind CSS...')
  execSync(
    'node node_modules/tailwindcss/lib/cli.js -i src/index.css -o dist/assets/index.css --minify',
    { stdio: 'inherit' }
  )

  // 3. Bundle React app with esbuild
  console.log('  → Bundling React app...')
  const result = await esbuild.build({
    entryPoints: ['src/main.tsx'],
    bundle: true,
    platform: 'browser',
    target: ['es2020', 'chrome90', 'firefox90', 'safari14'],
    outfile: 'dist/assets/main.js',
    loader: {
      '.tsx': 'tsx',
      '.ts': 'ts',
      '.css': 'empty',   // CSS handled separately via Tailwind CLI
    },
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    minify: true,
    sourcemap: false,
    metafile: true,
  })

  if (result.errors.length) {
    console.error('esbuild errors:', result.errors)
    process.exit(1)
  }

  // 4. Copy public assets
  console.log('  → Copying public assets...')
  if (existsSync('public')) {
    cpSync('public', 'dist', { recursive: true })
  }

  // 5. Write index.html
  console.log('  → Writing index.html...')
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Janessa Ng — Business Analyst (Payments) portfolio" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/assets/index.css" />
    <title>Janessa Ng — Business Analyst</title>
  </head>
  <body>
    <div id="root"></div>
    <script src="/assets/main.js"></script>
  </body>
</html>`
  writeFileSync('dist/index.html', html)

  console.log('  ✓ Build complete → dist/')
}

build().catch((err) => {
  console.error(err)
  process.exit(1)
})
