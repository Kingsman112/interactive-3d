// No analytics requests unless a self-hosted counter is explicitly configured.
export const events=['studio','gallery','daily','shared','exports'] as const
type Activity=typeof events[number]
export const key='forma.activity.v1'
export const endpoint:string=import.meta.env.VITE_FORMA_COUNTER || ''
type History=Record<string,Partial<Record<Activity,number>>>
const day=(time=Date.now())=>new Date(time).toISOString().slice(0,10)
export function read():History{
  try{
    const data=JSON.parse(localStorage.getItem(key)||'{}')
    return data && typeof data==='object' ? data : {}
  }catch{return {}}
}
export function count(event:Activity){
  if(navigator.doNotTrack==='1'||(navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl)return
  try{
    if(localStorage.getItem(key+'.off'))return
    const data=read()
    const today=day()
    for(const id of Object.keys(data))if(id<day(Date.now()-29*86400000))delete data[id]
    const stats=data[today]??={}
    stats[event]=(stats[event]||0)+1
    localStorage.setItem(key,JSON.stringify(data))
  }catch{return}
  if(endpoint.startsWith('https://')){
    void fetch(endpoint,{method:'POST',body:event,credentials:'omit',keepalive:true,
      referrerPolicy:'no-referrer',redirect:'error'}).catch(()=>{})
  }
}
