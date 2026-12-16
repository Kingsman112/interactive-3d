import { Capacitor } from '@capacitor/core'
import { Haptics, ImpactStyle } from '@capacitor/haptics'
import { Share } from '@capacitor/share'
import { Filesystem, Directory } from '@capacitor/filesystem'
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import { App } from '@capacitor/app'

const native = Capacitor.isNativePlatform()
let haptics = true
export function isNative(){ return native }
export function setHaptics(enabled:boolean){ haptics=enabled }
export async function impact(style:ImpactStyle=ImpactStyle.Light){ if(native && haptics) await Haptics.impact({style}).catch(()=>{}) }
export async function shareFile(uri:string,title='Forma export'){
  if(native) return Share.share({title,url:uri,dialogTitle:'Share from Forma'})
  return navigator.share?.({title,url:uri})
}
export async function saveBlob(blob:Blob,name:string){
  if(!native){ const href=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=href; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(href),1000); return }
  const bytes=new Uint8Array(await blob.arrayBuffer())
  let binary=''; for(let i=0;i<bytes.length;i+=0x8000) binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000))
  const result=await Filesystem.writeFile({path:`Forma/${name}`,data:btoa(binary),directory:Directory.Documents,recursive:true})
  return result.uri
}
export async function pickPhoto(){
  if(!native)return null
  const photo=await Camera.getPhoto({source:CameraSource.Prompt,resultType:CameraResultType.Uri,quality:95,width:2400,correctOrientation:true,allowEditing:false})
  const src=photo.webPath??photo.path
  if(!src)return null
  const blob=await (await fetch(src)).blob()
  return new File([blob],'Forma-photo.jpg',{type:blob.type||'image/jpeg'})
}
export function installLifecycle(onPause:()=>void,onResume:()=>void){
  if(!native)return ()=>{}
  const listener=App.addListener('appStateChange',({isActive})=>isActive?onResume():onPause())
  return ()=>{void listener.then(l=>l.remove())}
}
