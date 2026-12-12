import { drawFlat } from './flat'

const GEAR_TEETH = 8

function gearPoints(cx, cy, outer, inner) {
  const step = (Math.PI * 2) / (GEAR_TEETH * 4)
  return Array.from({ length: GEAR_TEETH * 4 }, (_, k) => {
    const r = k % 4 === 1 || k % 4 === 2 ? outer : inner
    return [+(cx + r * Math.cos(k * step)).toFixed(1), +(cy + r * Math.sin(k * step)).toFixed(1)]
  })
}

const trail = (from, y, to) => `<path class="flow" d="M${from} ${y}L${to} ${y}"/>`
const cloud = (markup, delay) => `<g class="cloudpass" style="--d:${delay}s">${markup}</g>`

// The browser pads the box of rotated art, so the plane states its own
export const COOP_VIEW_BOX = '-146 -66 254 146'

export const coop = drawFlat(({ rect, disc, line, poly, shape }) => {
  const engine = (x, y, k) => {
    const at = (dx, dy) => `${+(x + dx * k).toFixed(1)} ${+(y + dy * k).toFixed(1)}`
    return shape(`M${at(-12, -2.5)}L${at(-20, 0)}L${at(-12, 2.5)}Z`, 'f r') +
      shape(`M${at(11, -6.5)}C${at(2, -8)} ${at(-8, -6)} ${at(-13, -3.5)}L${at(-13, 3.5)}C${at(-8, 6)} ${at(2, 8)} ${at(11, 6.5)}Z`, 'f t') +
      shape(`M${at(11, -6.5)}C${at(15, -6.5)} ${at(15, 6.5)} ${at(11, 6.5)}C${at(7, 6.5)} ${at(7, -6.5)} ${at(11, -6.5)}Z`, 'f r') +
      shape(`M${at(4, -7.4)}C${at(0.5, -4)} ${at(0.5, 4)} ${at(4, 7.4)}`, 'st')
  }
  const mainDeck = Array.from({ length: 19 }, (_, k) => rect(-64 + k * 7, -4.5, 2, 3, 'f r')).join('')
  const upperDeck = [44, 50, 56, 62, 68].map(x => rect(x, -13.5, 2, 2.6, 'f r')).join('')

  const farSide = poly([[26, -8], [0, -8], [-44, -50], [-53, -60], [-50, -49], [-36, -50]], 'f r') +
    poly([[-74, -5], [-90, -5], [-110, -20], [-103, -21]], 'f r') +
    engine(46, 17, 0.8)
  const fuselage = shape('M-50 -11C-62 -12 -69 -17 -75 -25L-92 -50L-107 -50L-97 -5Z', 'f t') +
    line([-101, -50], [-92, -8]) +
    line([-89.5, -30], [-92.5, -27]) + line([-92.5, -27], [-89.5, -24]) + line([-85, -30], [-82, -27]) + line([-82, -27], [-85, -24]) +
    shape('M-114 -5C-96 -9 -70 -12 -44 -12L22 -12C34 -12 40 -19 54 -19.5C68 -20 81 -14 89 -8C96 -3 101 0 100 4C99 9 90 13 74 13L-30 13C-62 13 -92 5 -114 -1Z', 'f l') +
    shape('M-114 -1C-84 4 -60 5 -30 5L78 5C88 5 95 5 100 4C99 9 90 13 74 13L-30 13C-62 13 -92 5 -114 -1Z', 'f t') +
    shape('M75 -14.5L81 -12L87.5 -7L79 -7.5Z', 'f r') + line([80.5, -12], [82.5, -7.5]) +
    mainDeck + upperDeck
  const nearSide = poly([[-82, 0], [-100, 0], [-122, 17], [-113, 18]], 'f l') +
    poly([[32, 6], [-18, 7], [-68, 51], [-82, 46], [-70, 57], [-56, 56]], 'f l') +
    line([-9, 12], [-58, 52]) + line([-32, 20], [-25, 25]) + line([-48, 34], [-42, 39]) +
    engine(14, 27, 1.15) + engine(-16, 44, 1.15) +
    disc(-82, 46, 1.6, 'f beacon')

  const clouds = cloud(shape('M62 52C54 52 54 43 62 43C64 34 77 34 79 41C86 37 93 43 90 46C97 46 97 52 91 52Z', 'f r'), 0) +
    cloud(shape('M-34 -46C-41 -46 -41 -38 -34 -38L-6 -38C1 -38 1 -46 -7 -46C-8 -54 -19 -55 -22 -48C-27 -52 -33 -50 -32 -46Z', 'f r'), -4)
  const trails = trail(-14, 27, -62) + trail(-44, 44, -96) + trail(-122, -3, -146) + trail(-100, 30, -132)

  return clouds + `<g transform="rotate(-13)"><g class="bob">${trails}${farSide}${fuselage}${nearSide}</g></g>`
})

export const intern = drawFlat(({ rect, disc, line, poly }) => {
  const rows = [-20, -4, 12]
  const checks = rows.slice(0, 2).map(y => line([-17, y], [-14.5, y + 2.5]) + line([-14.5, y + 2.5], [-10, y - 3.5])).join('')
  const boxes = rows.map(y => rect(-19, y - 5, 10, 10, 'f r')).join('')
  const text = rows.map((y, k) => line([-4, y], [k === 2 ? 8 : 18, y])).join('')
  return rect(-30, -44, 60, 88, 'f l') + rect(-24, -34, 48, 72, 'f t') + rect(-10, -50, 20, 12, 'f r') + disc(0, -45, 2, 'f l') +
    boxes + checks + text +
    poly(gearPoints(28, 34, 12, 9), 'f l') + disc(28, 34, 4, 'f t')
})
