import {gallerySort} from './gallery'
import {count} from './activity'
import {decode,defaults,forms,today,type State} from './design'

count('gallery')
gallerySort()
const repo='Kingsman112/interactive-3d'
const el=(id:string)=>document.getElementById(id)!
el('brief').textContent=today()
type Entry={ state:State, hash:string, author:string, votes:number, number:number, created:number }
type Issue={number:number, title:string, body:string|null, user:{login:string}, reactions:{'+1':number}, created_at:string, pull_request?:unknown}
let entries:Entry[]=[]
let version=0
const sort=el('order') as HTMLSelectElement

// Only accept same-project versioned designs. No user HTML, remote images or links.
function parse(issue:Issue):Entry[] {
  if(issue.pull_request || !issue.title.startsWith('[Forma]') || !Number.isSafeInteger(issue.number))return []
  const hash=issue.body?.match(/^https:\/\/kingsman112\.github\.io\/interactive-3d\/(#v[1234567]\/\S+)\s*$/mi)?.[1]
  const state=hash&&decode(hash)
  if(!state||!hash)return []
  return [{state,hash,author:issue.user.login,votes:issue.reactions?.['+1']??0,
    number:issue.number,created:Date.parse(issue.created_at)}]
}

async function display(){
  const serial=++version
  const weekStart=new Date()
  weekStart.setUTCHours(0,0,0,0)
  weekStart.setUTCDate(weekStart.getUTCDate()-(weekStart.getUTCDay()+6)%7)
  const show=entries.filter(e=>sort.value!=='week'||e.created>=weekStart.getTime())
  if(sort.value!=='new')show.sort((a,b)=>b.votes-a.votes || b.created-a.created)
  const grid=el('submissions')
  grid.replaceChildren()
  const imgs:HTMLImageElement[]=[]
  for(const entry of show.slice(0,24)){
    const item=document.createElement('article')
    const open=document.createElement('a')
    open.href='./'+entry.hash
    const img=document.createElement('img')
    img.alt='Remix '+(entry.state.name?'3D type':forms[entry.state.form])+' by '+entry.author
    imgs.push(img)
    const title=document.createElement('h2')
    title.textContent='@'+entry.author
    open.append(img,title)
    const vote=document.createElement('a')
    vote.href='https://github.com/'+repo+'/issues/'+entry.number
    vote.target='_blank'
    vote.rel='noopener noreferrer'
    vote.textContent=entry.votes+' votes · Vote on GitHub'
    item.append(open,vote)
    grid.append(item)
  }
  el('notice').textContent=imgs.length?'Showing '+imgs.length+' designs. Open one to remix it.':'No entries here yet. Share a design from the studio to enter.'
  if(!imgs.length)return
  const canvas=document.createElement('canvas')
  canvas.style.cssText='position:fixed;width:320px;height:320px;left:-2000px'
  try{
    const {studio}=await import('./scene')
    const {supportsName}=await import('./objects')
    if(serial!==version)return
    document.body.append(canvas)
    const state=defaults()
    const view=studio(canvas,state)
    try{
      for(const [i,img] of imgs.entries()){
        if(serial!==version)break
        if(!supportsName(show[i].state.name)) continue
        Object.assign(state,show[i].state,{playing:false})
        view.reset()
        const url=URL.createObjectURL(await view.capture(420,420))
        img.src=url
        await img.decode().catch(()=>{})
        URL.revokeObjectURL(url)
      }
    }finally{view.dispose()}
  }catch{el('notice').textContent='Previews need WebGL 2. You can still open a design or vote.'}
  finally{canvas.remove()}
}

const button=el('fetch') as HTMLButtonElement
button.onclick=async()=>{
  button.disabled=true
  el('notice').textContent='Checking for new entries…'
  try{
    const response=await fetch('https://api.github.com/repos/'+repo+'/issues?state=open&per_page=100',{
      credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache',signal:AbortSignal.timeout(12000)
    })
    if(!response.ok)throw Error()
    entries=(await response.json() as Issue[]).flatMap(parse)
    button.textContent='Refresh entries'
    sort.hidden=false
    await display()
  }catch{el('notice').textContent='Unable to load entries. Try again later or browse on GitHub.'}
  finally{button.disabled=false}
}
sort.onchange=()=>void display()
if(location.hash==='#community')button.click()
window.addEventListener('hashchange',()=>{
  if(location.hash==='#community' && sort.hidden)button.click()
})
