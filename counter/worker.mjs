// Optional Cloudflare Worker. Only a day, event type and total reach D1.
export default {
  async fetch(request,env){
    const origin='https://kingsman112.github.io'
    if (request.method!=='POST'||request.headers.get('Origin')!==origin||
      !request.headers.get('Content-Type')?.startsWith('text/plain')||
      Number(request.headers.get('Content-Length')??100)>12) return new Response(null,{status:403})
    const event=await request.text()
    if(!['studio','gallery','shared','daily','exports'].includes(event))return new Response(null,{status:400})
    await env.DB.prepare("INSERT INTO totals(day,event,hits) VALUES(date('now'),?,1) ON CONFLICT(day,event) DO UPDATE SET hits=hits+1").bind(event).run()
    return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':origin}})
  }
}
