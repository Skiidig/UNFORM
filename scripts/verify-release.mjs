#!/usr/bin/env node
// Zero-dependency release gate for UNFORM (Signal / Form v1.0.0).
// Pure Node built-ins only: fs, path, url, zlib.
// Run after `npm run build`:  npm run verify:release

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const abs = (p) => join(root, p)
const rel = (p) => relative(root, p).replaceAll('\\', '/')
const read = (p) => readFileSync(abs(p), 'utf8')

const failures = []
let passed = 0

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

function check(name, fn) {
  try {
    const detail = fn()
    passed += 1
    console.log(`PASS  ${name}${detail ? ` — ${detail}` : ''}`)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    failures.push({ name, message })
    console.log(`FAIL  ${name} — ${message}`)
  }
}

function walk(dir, extensions) {
  const out = []
  if (!existsSync(abs(dir))) return out
  for (const entry of readdirSync(abs(dir), { withFileTypes: true })) {
    const child = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(child, extensions))
    else if (!extensions || extensions.includes(extname(entry.name))) out.push(child)
  }
  return out
}

function lineOf(source, index) {
  return source.slice(0, index).split('\n').length
}

// Pure-black = any hex color (#000, #0000, #000000, #000000xx) or rgb()/rgba()
// whose three RGB channels are all zero. `Arial Black` is a font name, not a color,
// so the CSS keyword `black` is intentionally not matched here.
function findPureBlack(source) {
  const hits = []
  const record = (match, index) => hits.push({ line: lineOf(source, index), match })

  const hexPattern = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/g
  for (const match of source.matchAll(hexPattern)) {
    const hex = match[0].slice(1)
    const channels = hex.length <= 4
      ? hex.slice(0, 3).split('').map((char) => char + char)
      : hex.slice(0, 6).match(/../g)
    if (channels.every((channel) => Number.parseInt(channel, 16) === 0)) {
      record(match[0], match.index)
    }
  }

  const rgbPattern = /rgba?\(\s*([^)]*)\)/g
  for (const match of source.matchAll(rgbPattern)) {
    const parts = match[1].split(/[\s,/]+/).filter(Boolean).slice(0, 3)
    if (parts.length === 3 && parts.every((part) => Number.parseFloat(part) === 0)) {
      record(match[0], match.index)
    }
  }

  return hits.sort((a, b) => a.line - b.line)
}

function assertNoPureBlack(file) {
  const source = read(file)
  const hits = findPureBlack(source)
  assert(hits.length === 0, `${file}: pure black at line ${hits.map((hit) => `${hit.line} (${hit.match})`).join(', ')}`)
}

function pngInfo(buffer, label) {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  assert(buffer.length > 24, `${label}: file is too small to be a PNG`)
  assert(buffer.subarray(0, 8).equals(signature), `${label}: invalid PNG signature`)
  assert(buffer.subarray(12, 16).toString('ascii') === 'IHDR', `${label}: missing IHDR chunk`)
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
    bitDepth: buffer[24],
    colorType: buffer[25],
  }
}

function parseTags(html, tagName) {
  return [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, 'gi'))].map((match) => {
    const tag = match[0]
    const attr = (name) => tag.match(new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, 'i'))?.[1] ?? ''
    return { tag, property: attr('property'), name: attr('name'), rel: attr('rel'), href: attr('href'), content: attr('content'), sizes: attr('sizes') }
  })
}

console.log('UNFORM release verification\n')

// 1. Zero pure black across active production sources and built CSS.
check('no pure-black hex/rgb in active sources and built CSS', () => {
  const targets = [
    ...walk('src/signal-form'),
    ...walk('src/motion'),
    'index.html',
    'public/favicon.svg',
    ...walk('dist/assets', ['.css']),
  ]
  assert(existsSync(abs('dist')), 'dist/ is missing — run `npm run build` first')
  const css = targets.filter((file) => file.endsWith('.css'))
  assert(css.length > 0, 'no built CSS found in dist/assets')
  for (const file of targets) assertNoPureBlack(file)
  return `${targets.length} files scanned`
})

// 2. Built index.html metadata, no-JS fallback, and apple-touch-icon.
check('dist/index.html has inline-styled <noscript> fallback', () => {
  const html = read('dist/index.html')
  const match = html.match(/<noscript>([\s\S]*?)<\/noscript>/i)
  assert(match, 'no <noscript> element in dist/index.html')
  const body = match[1]
  const text = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  assert(/style="/i.test(body), '<noscript> content has no inline style')
  assert(text.length >= 100, `fallback text is too short (${text.length} chars)`)
  assert(/signal/i.test(text), 'fallback text does not mention Signal / Form')
  assert(body.includes('#111111') && body.includes('#F0EEE8') && body.includes('#FF5100'), 'fallback does not use the shipped #111111 / #F0EEE8 / #FF5100 palette')
  assert(findPureBlack(body).length === 0, 'fallback contains pure black')
  return `${text.length} chars of visible fallback copy`
})

check('dist/index.html canonical + Open Graph + Twitter metadata', () => {
  const html = read('dist/index.html')
  const links = parseTags(html, 'link')
  const metas = parseTags(html, 'meta')
  const canonical = links.find((link) => link.rel === 'canonical')
  assert(canonical?.href?.startsWith('https://'), 'canonical link missing')
  const meta = (key) => metas.find((tag) => tag.property === key || tag.name === key)
  assert(meta('og:url')?.content?.startsWith('https://'), 'og:url missing')
  assert(meta('og:image')?.content?.startsWith('https://'), 'og:image missing')
  for (const key of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    assert(meta(key)?.content, `${key} missing`)
  }
  return 'canonical, og:url, og:image, twitter:* present'
})

check('dist/index.html apple-touch-icon links a valid 180x180 PNG', () => {
  const html = read('dist/index.html')
  const links = parseTags(html, 'link')
  const icon = links.find((link) => link.rel === 'apple-touch-icon')
  assert(icon, 'apple-touch-icon link missing')
  assert(icon.href === '/apple-touch-icon.png', `apple-touch-icon href is "${icon.href}"`)
  assert(icon.sizes === '180x180', `apple-touch-icon sizes is "${icon.sizes}"`)
  assert(existsSync(abs('dist/apple-touch-icon.png')), 'dist/apple-touch-icon.png missing')
  const info = pngInfo(readFileSync(abs('dist/apple-touch-icon.png')), 'dist/apple-touch-icon.png')
  assert(info.width === 180 && info.height === 180, `apple-touch-icon is ${info.width}x${info.height}, expected 180x180`)
  assert(existsSync(abs('public/apple-touch-icon.png')), 'public/apple-touch-icon.png missing')
  return `180x180 PNG, ${info.bitDepth}-bit, color type ${info.colorType}`
})

check('og:image:alt does not contain "carbon black"', () => {
  const html = read('dist/index.html')
  const metas = parseTags(html, 'meta')
  const alt = metas.find((tag) => tag.property === 'og:image:alt')
  assert(alt?.content, 'og:image:alt missing')
  assert(!/carbon\s+black/i.test(alt.content), `og:image:alt still says "${alt.content}"`)
  return `"${alt.content}"`
})

// 3. Static assets and internal anchors.
check('public/og-image.png is a 1200x630 PNG', () => {
  assert(existsSync(abs('public/og-image.png')), 'public/og-image.png missing')
  const info = pngInfo(readFileSync(abs('public/og-image.png')), 'public/og-image.png')
  assert(info.width === 1200 && info.height === 630, `og-image.png is ${info.width}x${info.height}, expected 1200x630`)
  return `${info.width}x${info.height}`
})

check('public/robots.txt and public/sitemap.xml exist', () => {
  for (const file of ['public/robots.txt', 'public/sitemap.xml']) {
    assert(existsSync(abs(file)), `${file} missing`)
    assert(read(file).trim().length > 0, `${file} is empty`)
  }
  return 'robots.txt + sitemap.xml present'
})

check('internal #anchor links resolve to real id targets', () => {
  const linkSources = [...walk('src/signal-form', ['.ts', '.tsx']), 'src/App.tsx']
  const targetSources = [...walk('src/signal-form', ['.ts', '.tsx', '.css']), 'src/App.tsx']
  const anchors = new Set()
  for (const file of linkSources) {
    const source = read(file)
    for (const match of source.matchAll(/\bhref\s*[:=]\s*\{?\s*["']#([A-Za-z][\w-]*)["']/g)) anchors.add(match[1])
  }
  const ids = new Set()
  for (const file of targetSources) {
    const source = read(file)
    for (const match of source.matchAll(/\bid=["']([^"']+)["']/g)) ids.add(match[1])
  }
  const missing = [...anchors].filter((anchor) => !ids.has(anchor))
  assert(missing.length === 0, `unresolved anchors: ${missing.map((id) => `#${id}`).join(', ')}`)
  return `${anchors.size} anchors resolved (${[...anchors].map((id) => `#${id}`).join(' ')})`
})

// 4. Accessibility and compatibility guards in active source.
check('Header.tsx media query uses (min-width: 701px)', () => {
  const source = read('src/signal-form/Header.tsx')
  assert(source.includes('(min-width: 701px)'), 'Header.tsx does not contain (min-width: 701px)')
  assert(!source.includes('(width > 700px)'), 'Header.tsx still contains CSS range syntax (width > 700px)')
  return 'matchMedia breakpoint aligned with the 700px stylesheet boundary'
})

check('Marquee.tsx exposes dynamic Pause/Resume label', () => {
  const source = read('src/signal-form/Marquee.tsx')
  assert(source.includes('Pause marquee') && source.includes('Resume marquee'), 'missing Pause/Resume label text')
  assert(!/aria-label="Pause marquee"/.test(source), 'aria-label is still static')
  assert(/aria-label=\{[^}]*Pause marquee[^}]*Resume marquee[^}]*\}/.test(source) || /aria-label=\{[^}]*Resume marquee[^}]*Pause marquee[^}]*\}/.test(source), 'aria-label is not a dynamic Pause/Resume expression')
  return 'aria-label tracks aria-pressed state'
})

check('navigation.css .brand has min-height: 44px', () => {
  const source = read('src/signal-form/navigation.css')
  const block = source.match(/\.brand\s*\{([^}]*)\}/)?.[1]
  assert(block, '.brand rule not found')
  assert(/min-height\s*:\s*44px/.test(block), '.brand has no min-height: 44px')
  assert(/display\s*:\s*inline-flex/.test(block), '.brand is not inline-flex')
  assert(/align-items\s*:\s*center/.test(block), '.brand has no align-items: center')
  return '44px touch target centered'
})

check('micro-labels are >= 10px (no 9px font-size in src/signal-form)', () => {
  const offenders = []
  for (const file of walk('src/signal-form', ['.css'])) {
    const source = read(file)
    for (const match of source.matchAll(/font-size\s*:\s*([\d.]+)px/g)) {
      if (Number.parseFloat(match[1]) < 10) offenders.push(`${file}:${lineOf(source, match.index)} (${match[0]})`)
    }
    for (const match of source.matchAll(/\bfont\s*:[^;]*?\b([\d.]+)px(?:\/|\s)/g)) {
      if (Number.parseFloat(match[1]) < 10) offenders.push(`${file}:${lineOf(source, match.index)} (${match[0].trim()})`)
    }
  }
  assert(offenders.length === 0, `sub-10px labels: ${offenders.join(', ')}`)
  return 'all font-size declarations >= 10px'
})

// 5. Exact build metrics.
console.log('')
const jsAssets = walk('dist/assets', ['.js'])
const cssAssets = walk('dist/assets', ['.css'])
let jsRaw = 0
let jsGzip = 0
let cssRaw = 0
let cssGzip = 0
for (const file of jsAssets) {
  const buffer = readFileSync(abs(file))
  const gz = gzipSync(buffer, { level: 9 }).length
  jsRaw += buffer.length
  jsGzip += gz
  console.log(`JS   ${rel(abs(file))}  raw=${buffer.length} bytes  gzip9=${gz} bytes`)
}
for (const file of cssAssets) {
  const buffer = readFileSync(abs(file))
  const gz = gzipSync(buffer, { level: 9 }).length
  cssRaw += buffer.length
  cssGzip += gz
  console.log(`CSS  ${rel(abs(file))}  raw=${buffer.length} bytes  gzip9=${gz} bytes`)
}
const distFiles = walk('dist')
console.log(`JS  total: ${jsRaw} bytes raw, ${jsGzip} bytes gzip-9 (${jsAssets.length} file${jsAssets.length === 1 ? '' : 's'})`)
console.log(`CSS total: ${cssRaw} bytes raw, ${cssGzip} bytes gzip-9 (${cssAssets.length} file${cssAssets.length === 1 ? '' : 's'})`)
console.log(`dist/ file count: ${distFiles.length}`)

console.log('')
if (failures.length > 0) {
  console.log(`RESULT: FAIL — ${failures.length} failed, ${passed} passed`)
  for (const failure of failures) console.log(`  - ${failure.name}: ${failure.message}`)
  process.exitCode = 1
} else {
  console.log(`RESULT: PASS — ${passed} checks passed`)
  process.exitCode = 0
}
