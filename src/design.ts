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
  {name:'Fold',  material:13,finish:4,rig:0,camera:1,yaw:-.55,pitch:.43,phase:.72},
  {name:'Crown', material:14,finish:1,rig:0,camera:3,yaw:.41,pitch:.37,phase:2.27},
  {name:'Rose',  material:15,finish:7,rig:0,camera:2,yaw:-.24,pitch:.32,phase:.93},
  {name:'Ember', material:16,finish:0,rig:1,camera:1,yaw:.32,pitch:.28,phase:1.23},
  {name:'Crystal',material:1,finish:8,rig:0,camera:4,yaw:-.19,pitch:.08,phase:.3},
  {name:'Coin',material:4,finish:5,rig:0,camera:1,yaw:-.35,pitch:.05,phase:.12},
  {name:'Ink',material:6,finish:6,rig:2,camera:2,yaw:-.12,pitch:.04,phase:.12},
  {name:'Hourglass',material:4,finish:5,rig:0,camera:4,yaw:-.42,pitch:.13,phase:1.12},
  {name:'Jelly',material:17,finish:0,rig:0,camera:0,yaw:-.53,pitch:.39,phase:.23},
  {name:'Glacier',material:18,finish:0,rig:0,camera:0,yaw:-.67,pitch:.35,phase:.4}
] as const
export const forms = [...stacks,...liquids.map(l=>l.name)]
// Keep saved form IDs stable. Only these models appear in the picker and remixes.
export const collection=['Jelly','Glacier','Fold','Crown','Mercury','Dew','Crystal','Rose','Coin','Hourglass',
  'Ember','Shell','Drift','Ferro','Lotus','Halo','Knot','Ink','Helix'].map(name=>forms.indexOf(name))
export function adjacent(form:number,step:1|-1){
  const i=collection.indexOf(form)
  if(i<0)return collection[step===1 ? 0 : collection.length-1]
  return collection[(i+step+collection.length)%collection.length]
}
export function personalForm(form:number){
  return ['Crystal','Coin','Ink','Hourglass'].includes(forms[form])
}
export function defaultMaterial(form:number){
  const look=liquidFor(form)
  return look ? ('material' in look ? look.material : 6) : 0
}
export type Liquid = typeof liquids[number]
export const liquidFor=(form:number):Liquid|undefined=>liquids[form-stacks.length]
// Broad, front-facing forms rock through a smaller arc so their openings stay visible.
export function rocks(form:number){
  const name=liquidFor(form)?.name
  return personalForm(form)||name==='Halo'||name==='Lotus'||name==='Drift'||name==='Knot'||name==='Rose'
}
export const finishes = [
  ['Tangerine', '#fa6026'], ['Cobalt', '#426ceb'], ['Sage', '#829d80'],
  ['Lilac', '#b399de'], ['Graphite', '#494949'],
  ['Solar', '#ffbe49', '#e02854'], ['Lagoon', '#65f3ce', '#1933c7'],
  ['Bloom', '#ffa599', '#7221c5'], ['Dusk', '#bcbcff', '#242568'],
  ['Citrus', '#ebfa69', '#087c62']
]
export const materials=['Satin','Glass','Chrome','Neon','Gold','Diamond','Liquid chrome','Rose gold','Titanium','Porcelain','Iridescent','Amber','Pearl','Marble','Sapphire','Velvet','Magma','Jelly','Melting ice']
export const jellyFinishes=[
  ['Raspberry','#ff3854','#c30638'],['Apricot','#ff9742','#fa3821'],
  ['Honey','#ffdf61','#fb8913'],['Lime','#d8ff55','#56c82d'],
  ['Mint','#65ffcf','#049994'],['Ocean','#5af4ff','#1061dc'],
  ['Blueberry','#859aff','#4930ce'],['Grape','#df86ff','#9511ac'],
  ['Peach','#ffcebc','#ff6588'],['Ice','#f6fffe','#afddef']
]
export const jellyDefaults=()=>({shape:1,height:100,bubbles:55,density:58})
export const isJelly=(s:State)=>!s.name && forms[s.form]==='Jelly'
export const iceFinishes=[
  ['Arctic','#f0faff','#94cfef'],['Clear','#ffffff','#e5edf1'],
  ['Lagoon ice','#cafcf3','#48b9bb'],['Cobalt ice','#bddfff','#3764ba'],
  ['Midnight','#95abc7','#254166'],['Lavender','#f3eaff','#a59cde'],
  ['Rosé','#fff3ec','#e796a4'],['Citrus ice','#fff6cf','#fdab54'],
  ['Mint ice','#c7ffef','#64c293'],['Smoke','#ecece7','#787b82']
]
export const iceDefaults=()=>({melt:24,frost:26,fractures:82})
export const isGlacier=(s:State)=>!s.name && forms[s.form]==='Glacier'
export const swatches=(s:State,photo=false)=>photo?finishes:isGlacier(s)?iceFinishes:isJelly(s)?jellyFinishes:finishes
// Keep the saved elasticity setting for when the user returns to a soft finish.
// Crown keeps its cut with any coating. A 3D name can share its underlying form ID.
const rigidFinishes=new Set(['Melting ice','Diamond','Sapphire','Glass','Porcelain','Titanium','Chrome','Gold','Rose gold'])
export function rigidSurface(s:State){
  return (!s.name && ['Crown','Coin','Hourglass','Crystal','Glacier'].includes(forms[s.form])) || rigidFinishes.has(materials[s.material])
}
export const lightingNames=['Softbox','Sunset','Moonlight','Backlight']
export const cameras=['Manual','Orbit','Dolly','Crane','Cinema','Flyby','Glide']
export const qualities=['Auto','Performance','Balanced','Ultra','Photo']
export const skies=['Studio','Stardust','Galaxy']
// Numeric order and ranges are shared by the Fold editor and v4 links.
export const fonts=['Classic','Modern','Script','Italic']
export const inlays=[
  ['Gold','#f2b341'],['Rose gold','#ec987a'],['Platinum','#ccd6e3'],
  ['Onyx','#272430'],['Stone','#ded5c1'],['Enamel','#3069b5']
]
export const marbles=[
  ['Carrara','#e7e6e1','#424654'],['Nero','#171822','#d6a655'],
  ['Jade','#12433d','#b0dfbe'],['Blush','#e7bbb7','#97574e'],
  ['Lapis','#152955','#d2ad69'],['Ivory','#e6d3af','#865437']
]
export const foldRanges={
  font:[0,fonts.length-1], metal:[0,inlays.length-1], relief:[0,2], ornament:[0,2],
  size:[35,100], elevation:[-45,45], tracking:[0,24], depth:[0,100], repeat:[0,1],
  veins:[0,150], curl:[0,125], edge:[3,12]
} as const
export const gemstones=['None','Diamond','Ruby','Emerald','Sapphire']
export const settings=['Solitaire','Pair','Four corners']
export const foldDefaults=()=>({
  pattern:0, gold:0, gem:0, setting:0, signature:'', back:'',
  inscription:'', caption:'', font:0, metal:0, relief:0, ornament:1,
  size:92, elevation:0, tracking:3, depth:60, repeat:0,
  stone:marbles[0][1], vein:marbles[0][2], enamel:'#225cad', veins:100, curl:100, edge:5
})
export type Fold=ReturnType<typeof foldDefaults>
export const isFold=(s:State)=>!s.name && liquidFor(s.form)?.name==='Fold'
export const inscribed=(s:State)=>isFold(s) && !!(s.fold.inscription || s.fold.caption || s.fold.signature || s.fold.gem || s.fold.back)
export const facingFront=(s:State)=>inscribed(s) && !s.fold.repeat
export const defaults = () => ({
  fold:foldDefaults(), jelly:jellyDefaults(), ice:iceDefaults(), label:"", date:"",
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

export function opening(){return decode('#'+forms[collection[0]].toLowerCase())!}

export function remix(random = Math.random): State {
  const pick = (min: number, max: number) => min + Math.floor(random() * (max - min + 1))
  const layers = pick(17, 48)
  const form=collection[pick(0,collection.length-1)]
  return {...defaults(), form, material:defaultMaterial(form), finish: pick(0, finishes.length - 1),
    layers, twist: pick(12, 97) * 5, spacing: Math.max(9, Math.min(23, Math.round(pick(335, 525) / layers))),
    yaw: random() * (rocks(form)?.5:Math.PI), pitch: pick(12, 60) / 100, phase: random() * Math.PI * 2,
    dark:!!liquidFor(form)}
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

const foldKeys=Object.keys(foldRanges) as (keyof typeof foldRanges)[]
export function validLine(line:string){
  return line.length<=24 && line===line.trim() && !/[\p{Cc}\p{Cs}\p{Zl}\p{Zp}\u202a-\u202e\u2066-\u2069]/u.test(line)
}
const angle = (value: number) => Number((value % (Math.PI * 2)).toFixed(5))
// Keep the original v1–v4 payload intact. v5 only adds data relevant to
// the current form, so switching models never shares a previous signature.
export function encode(s:State){
  const core=encodeCore(s)
  if(s.name)return core
  if(isGlacier(s)){
    const {melt,frost,fractures}=s.ice
    return '#v7/'+[Math.round(melt),frost,fractures,core.slice(1)].join('/')
  }
  if(isJelly(s)){
    const {shape,height,bubbles,density}=s.jelly
    return '#v6/'+[shape,height,bubbles,density,core.slice(1)].join('/')
  }
  const f=isFold(s)?s.fold:foldDefaults()
  const label=personalForm(s.form)?s.label:''
  const date=forms[s.form]==='Coin'?s.date:''
  if(!(f.pattern||f.gold||f.gem||f.setting||f.signature||f.back||label||date))return core
  return '#v5/'+[f.pattern,f.gold,f.gem,f.setting,f.signature,encodeURIComponent(f.back),
    encodeURIComponent(label),encodeURIComponent(date),core.slice(1)].join('/')
}
function encodeCore(s: State) {
  const base = '#v1/' + [s.form, s.finish, s.layers, s.twist, s.spacing, Math.round(s.speed * 10),
    Number(s.auto), Number(s.playing), s.zoom, angle(s.yaw), angle(s.pitch), angle(s.phase)].join('/')
  const extra=[s.rig,s.camera,s.travel,s.elastic,s.gloss,s.exposure]
  if(liquidFor(s.form) || s.material>3 || extra.join()!=='0,0,65,75,100,100'){
    const link=base.replace('#v1/','#v3/')+'/'+[Number(s.dark),s.material,s.sky,s.colors,encodeURIComponent(s.name),...extra].join('/')
    if(!isFold(s))return link
    const f=s.fold, original=foldDefaults()
    if(!Object.keys(original).some(key=>f[key as keyof Fold]!==original[key as keyof Fold]))return link
    return link.replace('#v3/','#v4/')+'/'+[encodeURIComponent(f.inscription),encodeURIComponent(f.caption),
      f.stone.slice(1),f.vein.slice(1),f.enamel.slice(1),...foldKeys.map(k=>f[k])].join('/')
  }
  if(!s.name && !s.dark && !s.material && !s.sky && !s.colors) return base
  return base.replace('#v1/', '#v2/') + '/' + [Number(s.dark), s.material, s.sky, s.colors, encodeURIComponent(s.name)].join('/')
}

export function validName(name: string) {
  return name.length <= 18 && name === name.trim() && !/[\p{C}\p{Zl}\p{Zp}]/u.test(name)
}

export function palette(s:State,photo=false) {
  const [,top,bottom=top] = swatches(s,photo)[s.finish]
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
  return {phase:s.phase + cycle*turns, yaw:s.yaw + (s.auto && !s.name && !relief && !rocks(s.form) && !facingFront(s) ? cycle : 0)}

}

export function decode(hash: string): State | null {
  if(hash.startsWith('#v7/') && hash.length<550){
    const a=hash.split('/')
    if(a[4]!=='v3' || !a.slice(1,4).every(v=>/^\d{1,3}$/.test(v) && +v<=100))return null
    const s=decode('#'+a.slice(4).join('/'))
    if(!s || !isGlacier(s))return null
    const [melt,frost,fractures]=a.slice(1,4).map(Number)
    return {...s,ice:{melt,frost,fractures}}
  }
  if(hash.startsWith('#v6/') && hash.length<550){
    const a=hash.split('/')
    if(a[5]!=='v3' || !a.slice(1,5).every(v=>/^\d{1,3}$/.test(v)))return null
    const s=decode('#'+a.slice(5).join('/'))
    const [shape,height,bubbles,density]=a.slice(1,5).map(Number)
    if(!s || !isJelly(s) || shape>1 || height<65 || height>130 || bubbles>100 || density>100)return null
    return {...s,jelly:{shape,height,bubbles,density}}
  }
  if(hash.startsWith('#v5/') && hash.length<2700){
    const a=hash.split('/')
    if(!['v3','v4'].includes(a[9]) || !a.slice(1,5).every(v=>/^\d{1,4}$/.test(v)))return null
    const state=decode('#'+a.slice(9).join('/'))
    if(!state || state.name || !(isFold(state)||personalForm(state.form)))return null
    const [pattern,gold,gem,setting]=a.slice(1,5).map(Number)
    if(gold>100 || !gemstones[gem] || !settings[setting])return null
    const signature=a[5]
    if(signature && (signature.length>1100 || !/^[A-Za-z0-9_-]+(\.[A-Za-z0-9_-]+)*$/.test(signature) ||
      signature.split('.').some(line=>line.length%3)))return null
    try{
      const [back,label,date]=a.slice(6,9).map(decodeURIComponent)
      if(!validLine(back)||!validName(label)||!validLine(date))return null
      if(!isFold(state) && (pattern||gold||gem||setting||back||signature))return null
      if((isFold(state) && label) || (forms[state.form]!=='Coin' && date))return null
      Object.assign(state.fold,{pattern,gold,gem,setting,signature,back})
      return {...state,label,date}
    }catch{return null}
  }
  if(hash.startsWith('#v4/') && hash.length<900){
    const a=hash.split('/')
    if(a.length!==29+foldKeys.length)return null
    const state=decode('#v3/'+a.slice(1,24).join('/'))
    if(!state || !isFold(state) || !a.slice(26,29).every(x=>/^[a-f0-9]{6}$/i.test(x)))return null
    const f=state.fold
    try{
      f.inscription=decodeURIComponent(a[24])
      f.caption=decodeURIComponent(a[25])
    }catch{return null}
    if(!validLine(f.inscription)||!validLine(f.caption))return null
    f.stone='#'+a[26];f.vein='#'+a[27];f.enamel='#'+a[28]
    for(const [i,key] of foldKeys.entries()){
      const v=a[29+i], [min,max]=foldRanges[key]
      if(!/^-?\d{1,3}$/.test(v)||+v<min||+v>max)return null
      f[key]=+v
    }
    return state
  }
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
  if (hash === '#ice' || hash === '#melting-ice')return decode('#glacier')
  if (hash === '#daily') return daily()
  if (hash === '#jelly-drop') {
    const drop=decode('#jelly')!
    drop.jelly.shape=0
    return drop
  }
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

// Wrappers describe the viewing experience and never change the sculpture.
export type Delivery='design'|'gift'|'live'
export function shareHash(s:State,mode:Delivery,to='',from=''){
  const core=encode(s)
  if(mode==='live')return '#live/'+core.slice(1)
  if(mode==='gift')return '#gift/'+[encodeURIComponent(to.trim()),encodeURIComponent(from.trim()),core.slice(1)].join('/')
  return core
}
export function readShare(hash:string){
  const a=hash.split('/')
  const mode:Delivery=a[0]==='#gift'?'gift':a[0]==='#live'?'live':'design'
  if(mode==='design')return {mode,state:decode(hash),to:'',from:''}
  const bad={mode:'design' as const,state:null,to:'',from:''}
  if(hash.length>3300)return bad
  try{
    const [to,from]=mode==='gift'?a.slice(1,3).map(decodeURIComponent):['','']
    if(!validLine(to)||!validLine(from))return bad
    const state=decode('#'+a.slice(mode==='gift'?3:1).join('/'))
    return state?{mode,state,to,from}:bad
  }catch{return bad}
}
