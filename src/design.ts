// The order of these tables is part of the v1 link format. Append new entries.
export const forms = ['Helix', 'Ripple', 'Orbit', 'Spindle', 'Wave']
export const finishes = [
  ['Tangerine', '#fa6026'], ['Cobalt', '#426ceb'], ['Sage', '#829d80'],
  ['Lilac', '#b399de'], ['Graphite', '#494949'],
  ['Solar', '#ffbe49', '#e02854'], ['Lagoon', '#65f3ce', '#1933c7'],
  ['Bloom', '#ffa599', '#7221c5'], ['Dusk', '#bcbcff', '#242568'],
  ['Citrus', '#ebfa69', '#087c62']
]
export const defaults = () => ({
  form: 0, layers: 32, twist: 210, spacing: 12, speed: 1, auto: true, playing: true,
  finish: 5, zoom: 100, yaw: -.52, pitch: .32, phase: 0
})
export type State = ReturnType<typeof defaults>
export const sliders = [
  ['layers', 'Layers', 6, 60, 1, ''],
  ['twist', 'Twist', 0, 540, 1, '°'],
  ['spacing', 'Spacing', 9, 24, 1, ' mm'],
  ['speed', 'Speed', .1, 3, .1, '×']
] as const

const presets = new Map<string, Partial<State>>([
  ['afterglow', {form: 0, finish: 5, layers: 42, twist: 285, spacing: 10, yaw: .27, pitch: .4}],
  ['riptide', {form: 1, finish: 6, layers: 34, twist: 112, spacing: 14, yaw: -.76, phase: .8}],
  ['parade', {form: 2, finish: 7, layers: 48, twist: 450, spacing: 10, yaw: .36, pitch: .46}],
  ['equinox', {form: 3, finish: 8, layers: 44, twist: 380, spacing: 11, pitch: .08}],
  ['canopy', {form: 4, finish: 9, layers: 30, twist: 218, spacing: 15, yaw: .1, phase: 2.4}],
  ['paper', {form: 0, finish: 4, layers: 16, twist: 130, spacing: 22, yaw: .55, pitch: .55}]
])

export function remix(random = Math.random): State {
  const pick = (min: number, max: number) => min + Math.floor(random() * (max - min + 1))
  const layers = pick(17, 48)
  return {...defaults(), form: pick(0, forms.length - 1), finish: pick(0, finishes.length - 1),
    layers, twist: pick(12, 97) * 5, spacing: Math.max(9, Math.min(23, Math.round(pick(335, 525) / layers))),
    yaw: random() * Math.PI, pitch: pick(12, 60) / 100, phase: random() * Math.PI * 2}
}

// All visitors get the same starting point for a UTC day.
export function daily(now = Date.now()): State {
  let seed = Math.floor(now / 86400000)
  return remix(() => {
    let n = seed += 0x6d2b79f5
    n = Math.imul(n ^ n >>> 15, n | 1)
    n ^= n + Math.imul(n ^ n >>> 7, n | 61)
    return ((n ^ n >>> 14) >>> 0) / 4294967296
  })
}

const angle = (value: number) => Number((value % (Math.PI * 2)).toFixed(5))
export function encode(s: State) {
  return '#v1/' + [s.form, s.finish, s.layers, s.twist, s.spacing, Math.round(s.speed * 10),
    Number(s.auto), Number(s.playing), s.zoom, angle(s.yaw), angle(s.pitch), angle(s.phase)].join('/')
}

export function decode(hash: string): State | null {
  if (hash === '#daily') return daily()
  const preset = presets.get(hash.slice(1))
  if (preset) return {...defaults(), ...preset}
  if (hash.length > 120 || !hash.startsWith('#v1/')) return null
  const fields = hash.slice(4).split('/')
  if (fields.length !== 12 || fields.some(f => !/^-?\d+(\.\d{1,5})?$/.test(f))) return null
  const values = fields.map(Number)
  const [form, finish, layers, twist, spacing, rate, spin, play, zoom, yaw, pitch, phase] = values
  if (!values.slice(0, 9).every(Number.isInteger) || !forms[form] || !finishes[finish]
    || spin < 0 || spin > 1 || play < 0 || play > 1 || zoom < 50 || zoom > 200
    || Math.abs(yaw) > 6.284 || Math.abs(pitch) > 1.5 || Math.abs(phase) > 6.284) return null
  const s = {form, finish, layers, twist, spacing, speed: rate / 10, auto: !!spin,
    playing: !!play, zoom, yaw, pitch, phase}
  if (sliders.some(([key, , min, max]) => s[key] < min || s[key] > max)) return null
  return s
}
