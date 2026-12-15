// The order of these tables is part of the v1 link format. Append new entries.
const stacks = ['Helix', 'Ripple', 'Orbit', 'Spindle', 'Wave']
export const liquids = [
  {name:'Mercury', finish:6, rig:0, camera:1, yaw:-.52, pitch:.32, phase:.82},
  {name:'Halo',    finish:6, rig:2, camera:3, yaw:-.26, pitch:.42, phase:.42},
  {name:'Lotus',   finish:7, rig:1, camera:2, yaw:-.12, pitch:.18, phase:1.1},
  {name:'Drift',   finish:8, rig:0, camera:1, yaw:.03, pitch:.06, phase:.54},
  {name:'Knot',    finish:5, rig:0, camera:3, yaw:.16, pitch:.12, phase:.93},
  {name:'Ferro',   finish:8, rig:2, camera:1, yaw:-.28, pitch:.22, phase:1.75},
  {name:'Dew',   material:11,finish:5,rig:1,camera:1,yaw:.14,pitch:.08,phase:.45},
  {name:'Shell', material:12,finish:7,rig:0,camera:3,yaw:-.2,pitch:.32,phase:.6},
  {name:'Fold',  material:13,finish:4,rig:0,camera:1,yaw:-.55,pitch:.43,phase:.72}
] as const
export const forms = [...stacks,...liquids.map(l=>l.name)]
export function defaultMaterial(form:number){
  const look=liquidFor(form)
  return look ? ('material' in look ? look.material : 6) : 0
}
export type Liquid = typeof liquids[number]
export const liquidFor=(form:number):Liquid|undefined=>liquids[form-stacks.length]
// Broad, front-facing forms rock through a smaller arc so their openings stay visible.
export function rocks(form:number){
  const name=liquidFor(form)?.name
  return name==='Halo'||name==='Lotus'||name==='Drift'||name==='Knot'
}
export const finishes = [
  ['Tangerine', '#fa6026'], ['Cobalt', '#426ceb'], ['Sage', '#829d80'],
  ['Lilac', '#b399de'], ['Graphite', '#494949'],
  ['Solar', '#ffbe49', '#e02854'], ['Lagoon', '#65f3ce', '#1933c7'],
  ['Bloom', '#ffa599', '#7221c5'], ['Dusk', '#bcbcff', '#242568'],
  ['Citrus', '#ebfa69', '#087c62']
]
export const materials=['Satin','Glass','Chrome','Neon','Gold','Diamond','Liquid chrome','Rose gold','Titanium','Porcelain','Iridescent','Amber','Pearl','Marble']
export const lightingNames=['Softbox','Sunset','Moonlight','Backlight']
export const cameras=['Manual','Orbit','Dolly','Crane']
export const qualities=['Auto','Performance','Balanced','Ultra','Photo']
export const skies=['Studio','Stardust','Galaxy']
export const defaults = () => ({
  rig:0, camera:0, travel:65, elastic:75, gloss:100, exposure:100,
  form: 0, layers: 32, twist: 210, spacing: 12, speed: 1, auto: true, playing: true,
  name: "", dark: false, material: 0, sky: 0, colors: "",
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
  ...liquids.map(({name,...look},i):[string,Partial<State>]=>[
    name.toLowerCase(),{material:6,...look,form:stacks.length+i,dark:true,elastic:100}
  ]),
  ['gold', {name:'Aurum',material:4,dark:true,finish:5,rig:0,camera:1,pitch:.1,yaw:-.17,phase:.22}],
  ['diamond', {name:'ICE',material:5,dark:true,finish:8,sky:1,rig:2,camera:2,pitch:.13,yaw:-.18}],
  ['nova', {name:'NOVA', finish:6, material:3, sky:2, dark:true, yaw:-.22, pitch:.12, phase:.76}],
  ['flare', {form:0, finish:5, material:2, sky:1, dark:true, layers:36, twist:270, spacing:11, yaw:.7, pitch:.38, phase:2.3}],
  ['prism', {form:2, finish:7, material:1, sky:1, dark:true, layers:36, twist:215, spacing:11, yaw:.5, pitch:.38, phase:1.6}],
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
  const form=pick(0, forms.length - 1)
  return {...defaults(), form, material:defaultMaterial(form), finish: pick(0, finishes.length - 1),
    layers, twist: pick(12, 97) * 5, spacing: Math.max(9, Math.min(23, Math.round(pick(335, 525) / layers))),
    yaw: random() * (rocks(form)?.5:Math.PI), pitch: pick(12, 60) / 100, phase: random() * Math.PI * 2}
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
  const base = '#v1/' + [s.form, s.finish, s.layers, s.twist, s.spacing, Math.round(s.speed * 10),
    Number(s.auto), Number(s.playing), s.zoom, angle(s.yaw), angle(s.pitch), angle(s.phase)].join('/')
  const extra=[s.rig,s.camera,s.travel,s.elastic,s.gloss,s.exposure]
  if(liquidFor(s.form) || s.material>3 || extra.join()!=='0,0,65,75,100,100'){
    return base.replace('#v1/','#v3/')+'/'+[Number(s.dark),s.material,s.sky,s.colors,encodeURIComponent(s.name),...extra].join('/')
  }
  if(!s.name && !s.dark && !s.material && !s.sky && !s.colors) return base
  return base.replace('#v1/', '#v2/') + '/' + [Number(s.dark), s.material, s.sky, s.colors, encodeURIComponent(s.name)].join('/')
}

export function validName(name: string) {
  return name.length <= 18 && name === name.trim() && !/[\p{C}\p{Zl}\p{Zp}]/u.test(name)
}

export function palette(s:State) {
  const [,top,bottom=top] = finishes[s.finish]
  return s.colors ? ['#'+s.colors.slice(0,6),'#'+s.colors.slice(6)] : [top,bottom]
}

export function identity(name: string) {
  let seed = 123
  for(const letter of name) seed = Math.imul(seed ^ letter.codePointAt(0)!, 16777619)
  const style = daily((seed>>>0) * 86400000)
  return {...style, name, pitch:.12, yaw:-.19, material:4, dark:true, sky:1}
}

export const challenges = [
  'Make a silver sculpture with fewer than 20 layers.',
  'Build an ocean wave with the Lagoon finish.',
  'Turn your initials into neon lettering.',
  'Set a glass helix against a galaxy.',
  'Make a sculpture pulse to a song.',
  'Use two custom colors inspired by sunset.',
  'Turn a favorite landscape into a moving relief.'
]
export const today = () => challenges[Math.floor(Date.now()/86400000)%challenges.length]

export function loopPose(s: State, fraction: number, relief=false) {
  const cycle = Math.PI * 2 * fraction
  const turns = Math.max(1, Math.round(s.speed))
  return {phase:s.phase + cycle*turns, yaw:s.yaw + (s.auto && !s.name && !relief && !rocks(s.form) ? cycle : 0)}

}

export function decode(hash: string): State | null {
  if(hash.startsWith('#v3/') && hash.length<520){
    const parts=hash.split('/')
    if(parts.length!==24 || !/^\d{1,2}$/.test(parts[14]) || !materials[+parts[14]])return null
    const material=Number(parts[14])
    parts[14]='0'
    const s=decode('#v2/'+parts.slice(1,18).join('/'))
    if(!s || parts.slice(18).some(v=>!/^\d{1,3}$/.test(v)))return null
    const [rig,camera,travel,elastic,gloss,exposure]=parts.slice(18).map(Number)
    if(!lightingNames[rig] || !cameras[camera] || travel>100 || elastic>100 ||
      gloss<35 || gloss>180 || exposure<50 || exposure>160)return null
    return {...s,material,rig,camera,travel,elastic,gloss,exposure}
  }
  if(hash.startsWith('#v2/') && hash.length<430){
    const parts=hash.split('/')
    if(parts.length!==18)return null
    const s=decode('#v1/'+parts.slice(1,13).join('/'))
    const [dark,material,sky,colors,raw]=parts.slice(13)
    if(!s || !/^[01]$/.test(dark) || !/^[0-3]$/.test(material) || !/^[0-2]$/.test(sky)
      || (colors && !/^[0-9a-f]{12}$/i.test(colors))) return null
    try{
      const name=decodeURIComponent(raw)
      return validName(name) ? {...s,dark:!!+dark,material:+material,sky:+sky,colors,name} : null
    }catch{return null}
  }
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
  const s = {...defaults(), form, finish, layers, twist, spacing, speed: rate / 10, auto: !!spin,
    playing: !!play, zoom, yaw, pitch, phase}
  if (sliders.some(([key, , min, max]) => s[key] < min || s[key] > max)) return null
  return s
}
