import { Buffer } from 'node:buffer'
import console from 'node:console'
import sharp from 'sharp'
import { mkdirSync, writeFileSync } from 'node:fs'
import { PDFDocument } from 'pdf-lib'
import process from 'node:process'
mkdirSync('public/images', { recursive: true })
mkdirSync('public/documents', { recursive: true })
for (const name of ['portrait', 'patio', 'room', 'stair', 'library', 'cafe', 'forest']) {
  const path = process.argv[2] + '/' + name + '.png'
  const { width, height } = await sharp(path).metadata()
  console.log(name, width, height)
  if (['patio', 'library', 'cafe', 'forest'].includes(name))
    await sharp(path)
      .resize(960)
      .webp({ quality: 82 })
      .toFile('public/images/' + name + '-cover.webp')
  for (const size of [640, name === 'portrait' ? 1024 : 1440])
    await sharp(path)
      .resize(size)
      .webp({ quality: 88 })
      .toFile('public/images/' + name + (size === 640 ? '-sm' : '') + '.webp')
}
const certificate = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1600">
<rect width="100%" height="100%" fill="#f6efe3"/><rect x="60" y="60" width="1480" height="1480" fill="none" stroke="#924229" stroke-width="5"/>
<g fill="none" stroke="#924229" stroke-width="5">${Array.from({ length: 14 }, (_, i) => '<circle cx="' + (670 + i * 20) + '" cy="380" r="148"/>').join('')}</g>
<g text-anchor="middle" font-family="Georgia" fill="#302d29" font-size="70"><text x="800" y="730">AULA PRISMA</text><text x="800" y="970" font-size="138">Luz y atmósfera</text><text x="800" y="1130">32 h · 06 / 2025</text><text x="800" y="1380" fill="#924229">Muestra / Sample</text></g></svg>`)
for (const size of [1600, 250])
  await sharp(certificate)
    .resize(size)
    .webp({ quality: 95 })
    .toFile('public/' + (size === 250 ? 'images' : 'documents') + '/light.webp')
const pdf = await PDFDocument.create()
const page = pdf.addPage()
page.drawRectangle({ x: 32, y: 32, width: 530, height: 778, borderWidth: 1 })
;['Campus Trazo', 'Coordinación BIM', '04 / 2023', 'Muestra / Sample'].forEach((text, i) =>
  page.drawText(text, { x: 80, y: 680 - i * 170, size: i === 1 ? 42 : 24 }),
)
writeFileSync('public/documents/bim.pdf', await pdf.save())
