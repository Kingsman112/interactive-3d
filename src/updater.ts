import {Capacitor, registerPlugin} from '@capacitor/core'

type UpdateInfo={currentVersion:string;latestVersion:string;updateAvailable:boolean;releaseNotes:string;size:number;apkUrl:string;sha256Url?:string}
type FormaUpdater={check:()=>Promise<UpdateInfo>;download:(options:{url:string;sha256?:string})=>Promise<{path:string;sha256:string}>;install:(options:{path:string})=>Promise<void>;addListener?:(event:string,callback:(value:any)=>void)=>Promise<{remove:()=>Promise<void>}>}
type WallpaperOptions={top:string;bottom:string;material:string;yaw:number;pitch:number}
const plugin=registerPlugin<FormaUpdater>('FormaUpdater')
const byId=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T
const formatSize=(bytes:number)=>bytes?`${(bytes/1024/1024).toFixed(bytes>10*1024*1024?0:1)} MB`:'size unavailable'
export async function setLiveWallpaper(options:WallpaperOptions){
  if(Capacitor.isNativePlatform()) await (plugin as FormaUpdater & {setLiveWallpaper:(options:WallpaperOptions)=>Promise<void>}).setLiveWallpaper(options)
}

async function checksum(url:string){
  const response=await fetch(url,{headers:{Accept:'text/plain'}})
  if(!response.ok)throw new Error('Checksum unavailable')
  const text=await response.text()
  return text.trim().split(/\s+/)[0]
}

export function connectUpdater(){
  if(!Capacitor.isNativePlatform()) return
  const dialog=byId<HTMLDialogElement>('update-dialog'), current=byId('update-current'), latest=byId('update-latest'), size=byId('update-size'), notes=byId('update-notes'), progress=byId<HTMLProgressElement>('update-progress'), status=byId('update-status'), now=byId<HTMLButtonElement>('update-now'), later=byId<HTMLButtonElement>('update-later'), manual=byId<HTMLButtonElement>('check-updates')
  let info:UpdateInfo|undefined
  let listener:Promise<{remove:()=>Promise<void>}>|undefined
  const show=()=>{if(!info)return; current.textContent=info.currentVersion; latest.textContent=info.latestVersion; size.textContent=formatSize(info.size); notes.textContent=info.releaseNotes||'A refined Forma build is ready.'; progress.hidden=true; status.textContent='Ready to download.'; now.disabled=false; dialog.showModal()}
  const check=async(showWhenCurrent=false)=>{
    manual.disabled=true; manual.textContent='Checking…'
    try{const result=await plugin.check(); info=result; if(result.updateAvailable && (showWhenCurrent || Date.now()-Number(localStorage.getItem('forma.update.reminded')||0)>86400000))show()}catch{if(showWhenCurrent){status.textContent='No signed release is available yet, or GitHub is unreachable.'; dialog.showModal()}}finally{manual.disabled=false; manual.textContent='Check for updates'}
  }
  listener=plugin.addListener?.('downloadProgress',(event:{progress:number})=>{progress.hidden=false; progress.value=event.progress; status.textContent=`Downloading… ${Math.round(event.progress*100)}%`})
  now.onclick=async()=>{if(!info)return; now.disabled=true; progress.hidden=false; progress.value=0; status.textContent='Preparing secure download…'; try{const sha=info.sha256Url?await checksum(info.sha256Url):undefined; const file=await plugin.download({url:info.apkUrl,sha256:sha}); status.textContent='Opening Android installer…'; await plugin.install({path:file.path})}catch(error){status.textContent=error instanceof Error?error.message:'Update failed'; now.disabled=false}}
  later.onclick=()=>{localStorage.setItem('forma.update.reminded',String(Date.now())); dialog.close()}
  manual.onclick=()=>void check(true)
  void check(false)
}
