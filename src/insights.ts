import {endpoint,events,key,read} from './activity'
const node=(id:string)=>document.getElementById(id)!
function show(){
  const data=read()
  const now=Date.now()
  const recent=Array.from({length:30},(_,i)=>new Date(now-i*86400000).toISOString().slice(0,10))
  const count=(day:string,index:number)=>Number(data[day]?.[events[index]])||0
  const visits=(day:string)=>count(day,0)+count(day,1)
  const max=Math.max(...recent.map(visits),1)
  node('bars').replaceChildren(...recent.slice(0,7).map(day=>{
    const item=document.createElement('div')
    const bar=document.createElement('span')
    bar.style.width=100*visits(day)/max+'%'
    item.append(day,bar,String(visits(day)))
    return item
  }))
  events.forEach((key,i)=>{
    node(key).textContent=String(recent.reduce((sum,day)=>sum+count(day,i),0))
  })
  node('scope').textContent=endpoint?'The configured counter also receives aggregate event types.':'Counts stay in this browser. No analytics requests leave this device.'
  try{node('opt').textContent=localStorage.getItem(key+'.off')?'Resume counting':'Pause counting'}
  catch{node('status').textContent='Storage is unavailable.'}
}
node('opt').onclick=()=>{
  try{
    if(localStorage.getItem(key+'.off'))localStorage.removeItem(key+'.off')
    else localStorage.setItem(key+'.off','1')
    show()
  }catch{node('status').textContent='Storage is unavailable.'}
}
node('clear').onclick=()=>{
  try{localStorage.removeItem(key);show();node('status').textContent='Local counters cleared.'}
  catch{node('status').textContent='Storage is unavailable.'}
}
show()
