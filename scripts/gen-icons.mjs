// Génère les icônes PWA (192/512 + maskable) à partir d'un SVG.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

mkdirSync(new URL('../public/icons', import.meta.url), { recursive: true })

function svg(size, maskable) {
  const pad = maskable ? size * 0.18 : size * 0.12 // safe zone maskable
  const c = size / 2
  const flame = size - pad * 2
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${maskable ? 0 : size * 0.22}" fill="#0E0E0E"/>
  <g transform="translate(${c}, ${c}) scale(${flame / 24}) translate(-12,-12)">
    <path d="M12 2c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1 .3-1.8.7-2.5C8 9 7 11 7 13a5 5 0 0 0 10 0c0-4-3-7-5-11Z" fill="#F97316"/>
  </g>
</svg>`
}

const targets = [
  { name: 'icon-192.png', size: 192, maskable: false },
  { name: 'icon-512.png', size: 512, maskable: false },
  { name: 'maskable-512.png', size: 512, maskable: true },
  { name: 'apple-touch-icon.png', size: 180, maskable: false },
]

for (const t of targets) {
  await sharp(Buffer.from(svg(t.size, t.maskable)))
    .png()
    .toFile(new URL(`../public/icons/${t.name}`, import.meta.url).pathname)
  console.log('✓', t.name)
}
