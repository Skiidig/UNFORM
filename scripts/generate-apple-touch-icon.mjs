#!/usr/bin/env node
// Renders public/apple-touch-icon.png (180x180) from the geometry of public/favicon.svg.
// Pure Node built-ins (fs, path, url, zlib) — no image library or new dependency.
// Usage: node scripts/generate-apple-touch-icon.mjs

import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { deflateSync } from 'node:zlib'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const output = join(root, 'public', 'apple-touch-icon.png')

const SIZE = 180
const VIEWBOX = 32
const SUPERSAMPLE = 4
const scale = SIZE / VIEWBOX

const INK = [0x11, 0x11, 0x11]
const PAPER = [0xf0, 0xee, 0xe8]
const SIGNAL = [0xff, 0x51, 0x00]

// public/favicon.svg geometry:
//   <rect width="32" height="32" fill="#111111"/>
//   <path d="M7 6h5v15h8V6h5v20H7Z" fill="#F0EEE8"/>
//   <rect x="26" y="22" width="4" height="4" fill="#FF5100"/>
function inGlyph(x, y) {
  const leftStem = x >= 7 && x < 12 && y >= 6 && y < 26
  const rightStem = x >= 20 && x < 25 && y >= 6 && y < 26
  const base = x >= 7 && x < 25 && y >= 21 && y < 26
  return leftStem || rightStem || base
}

function inSignal(x, y) {
  return x >= 26 && x < 30 && y >= 22 && y < 26
}

function crc32(buffer) {
  let crc = 0xffffffff
  for (const byte of buffer) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
    }
  }
  return (crc ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const typeBytes = Buffer.from(type, 'ascii')
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([typeBytes, data])))
  return Buffer.concat([length, typeBytes, data, crc])
}

const raw = Buffer.alloc(SIZE * (SIZE * 3 + 1))
let offset = 0
const samples = SUPERSAMPLE * SUPERSAMPLE

for (let py = 0; py < SIZE; py += 1) {
  raw[offset] = 0 // filter type: none
  offset += 1
  for (let px = 0; px < SIZE; px += 1) {
    let r = 0
    let g = 0
    let b = 0
    for (let sy = 0; sy < SUPERSAMPLE; sy += 1) {
      for (let sx = 0; sx < SUPERSAMPLE; sx += 1) {
        const x = (px + (sx + 0.5) / SUPERSAMPLE) / scale
        const y = (py + (sy + 0.5) / SUPERSAMPLE) / scale
        const color = inSignal(x, y) ? SIGNAL : inGlyph(x, y) ? PAPER : INK
        r += color[0]
        g += color[1]
        b += color[2]
      }
    }
    raw[offset] = Math.round(r / samples)
    raw[offset + 1] = Math.round(g / samples)
    raw[offset + 2] = Math.round(b / samples)
    offset += 3
  }
}

const ihdr = Buffer.alloc(13)
ihdr.writeUInt32BE(SIZE, 0)
ihdr.writeUInt32BE(SIZE, 4)
ihdr[8] = 8 // bit depth
ihdr[9] = 2 // color type: truecolor RGB
ihdr[10] = 0 // compression
ihdr[11] = 0 // filter
ihdr[12] = 0 // interlace

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
])

writeFileSync(output, png)
console.log(`wrote ${output} (${png.length} bytes, ${SIZE}x${SIZE} RGB)`)
