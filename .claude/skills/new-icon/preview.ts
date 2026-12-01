/**
 * Renders icon variants next to existing icons, for review.
 *
 *   bun .claude/skills/new-icon/preview.ts out.png a=draft-a.svg b=draft-b.svg check bell
 *
 * `label=file.svg` is a draft, a bare name is an icon of src/icons. Each column shows the icon
 * zoomed (96px), then at 24px and 16px on light and dark, with its label underneath.
 */
import fs from 'node:fs'
import path from 'node:path'
import { Resvg } from '@resvg/resvg-js'

const [out, ...items] = process.argv.slice(2)

if (!out || !items.length) {
  console.error('Usage: bun preview.ts <out.png> <label=file.svg | icon-name>...')
  process.exit(1)
}

const ROOT = path.resolve(import.meta.dirname, '../../..')
const LIGHT = { background: '#ffffff', color: '#09090b' }
const DARK = { background: '#09090b', color: '#fafafa' }
const COLUMN = 128
const HEIGHT = 250

const icons = items.map((item) => {
  const [label, file] = item.includes('=') ? item.split('=') as [string, string] : [item, path.join(ROOT, 'src/icons', `${item}.svg`)]
  const inner = fs.readFileSync(file, 'utf-8').replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '')

  return { label, inner }
})

// fill="none" on every nested <svg>, or resvg fills the paths
const place = (inner: string, x: number, y: number, size: number, color: string) =>
  `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">${inner.replaceAll('"black"', `"${color}"`)}</svg>`

const columns = icons.map(({ label, inner }, index) => {
  const x = index * COLUMN

  return [
    `<rect x="${x + 16}" y="16" width="96" height="96" rx="20" fill="#f4f4f5"/>`,
    place(inner, x + 16, 16, 96, LIGHT.color),
    place(inner, x + 28, 128, 24, LIGHT.color),
    place(inner, x + 68, 132, 16, LIGHT.color),
    `<rect x="${x + 16}" y="164" width="96" height="40" rx="10" fill="${DARK.background}"/>`,
    place(inner, x + 28, 172, 24, DARK.color),
    place(inner, x + 68, 176, 16, DARK.color),
    `<text x="${x + COLUMN / 2}" y="232" text-anchor="middle" font-family="Arial" font-size="15" fill="${LIGHT.color}">${label}</text>`
  ].join('')
})

const width = icons.length * COLUMN
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${HEIGHT}"><rect width="${width}" height="${HEIGHT}" fill="${LIGHT.background}"/>${columns.join('')}</svg>`

fs.writeFileSync(out, new Resvg(svg, { fitTo: { mode: 'zoom', value: 2 } }).render().asPng())
console.log(`Preview written to ${out}`)
