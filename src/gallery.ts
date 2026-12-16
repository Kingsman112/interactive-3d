// Keep the original order available after each sort. New designs from the
// same release retain their featured order when sorted by release.
type Design = {name:string,material:string,release:number}
export function orderDesigns<T extends Design>(featured:readonly T[],sort:string){
  const designs=featured.slice()
  const alphabetical=(a:T,b:T)=>a.name.localeCompare(b.name,'en')
  switch(sort){
    case 'newest':return designs.sort((a,b)=>b.release-a.release)
    case 'az':return designs.sort(alphabetical)
    case 'za':return designs.sort((a,b)=>alphabetical(b,a))
    case 'material':return designs.sort((a,b)=>a.material.localeCompare(b.material,'en')||alphabetical(a,b))
    default:return designs
  }
}

export function gallerySort(){
  const grid=document.getElementById('designs')!
  const sort=document.getElementById('gallery-sort') as HTMLSelectElement
  const featured=Array.from(grid.querySelectorAll('a'),card=>({
    card,name:card.querySelector('h2')!.textContent.trim(),
    material:card.querySelector('p span')!.textContent.trim(),
    release:Number(card.dataset.release)
  }))
  document.getElementById('design-count')!.textContent=featured.length+' designs'

  let displayed='featured'
  function apply(){
    if(displayed===sort.value)return
    displayed=sort.value
    const designs=orderDesigns(featured,sort.value)
    grid.replaceChildren(...designs.map(d=>d.card))
  }
  function restore(){
    sort.value=new URL(location.href).searchParams.get('sort')??'featured'
    if(sort.selectedIndex<0)sort.value='featured'
    apply()
  }
  sort.onchange=()=>{
    const url=new URL(location.href)
    if(sort.value==='featured')url.searchParams.delete('sort')
    else url.searchParams.set('sort',sort.value)
    history.replaceState(history.state,'',url)
    apply()
  }
  restore()
  window.addEventListener('popstate',restore)
}
