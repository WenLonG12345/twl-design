// Writes the real icon markup (assets/icons.json, dumped from icons/index.ts) into the scenes, between the marker comments.
// Rerun after the icon set changes: node tools/inject-icons.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const icons = JSON.parse(readFileSync('assets/icons.json', 'utf8'))
const fill = (file, tag, html) => {
  const src = readFileSync(file, 'utf8')
  const re = new RegExp(`(<!-- ${tag}:start -->)[\\s\\S]*?(<!-- ${tag}:end -->)`)
  writeFileSync(file, src.replace(re, `$1\n${html}\n      $2`))
}

fill('compositions/page.html', 'cards', icons.map((ic, i) =>
  `      <div id="card-${ic.slug}" class="iconcard" style="left: ${380 + (i % 6) * 196}px; top: ${466 + Math.floor(i / 6) * 214}px">` +
  `<span class="iconcard__glyph">${ic.svg}</span><span class="iconcard__name">${ic.name}</span>` +
  `<span class="iconcard__copy">Copy SVG<i class="copy-done">Copied</i></span><span class="iconcard__dl">Download</span></div>`).join('\n'))

// the page's live counts ("{n} line icons", "{n} icons", "{n} shown")
const page = readFileSync('compositions/page.html', 'utf8').replace(/<span class="n">\d+<\/span>/g, `<span class="n">${icons.length}</span>`)
writeFileSync('compositions/page.html', page)

// wall: 10 columns, as many rows as the set needs, sized to fit 1500 x 800; red packet in the middle cell
const COLS = 10
const rows = Math.ceil(icons.length / COLS)
const cell = Math.min(150, Math.floor(800 / rows))
const x0 = 960 - (COLS * cell) / 2, y0 = 540 - (rows * cell) / 2
const center = Math.floor(rows / 2) * COLS + COLS / 2 - 1
const order = icons.slice(1)
order.splice(Math.min(center, order.length), 0, icons[0])
fill('compositions/wall.html', 'cells', order.map((ic, i) =>
  `      <div id="cell-${ic.slug}" class="cell" style="left: ${x0 + (i % COLS) * cell}px; top: ${y0 + Math.floor(i / COLS) * cell}px" data-col="${i % COLS}" data-row="${Math.floor(i / COLS)}">${ic.svg}</div>`).join('\n'))
const wall = readFileSync('compositions/wall.html', 'utf8').replace(/--cell: \d+px; --glyph: \d+px/, `--cell: ${cell}px; --glyph: ${Math.round(cell * 0.587)}px`)
writeFileSync('compositions/wall.html', wall)
