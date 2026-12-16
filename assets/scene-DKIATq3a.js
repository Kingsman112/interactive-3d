import{t as e}from"./renderer-BdK-5AWi.js";import{An as t,H as n,J as r,L as i,Nn as a,P as o,Q as s,Qt as c,S as l,Tn as u,U as d,V as f,X as p,Z as m,_ as h,_n as g,a as _,ct as v,dt as y,en as b,g as x,gn as S,h as C,hn as w,i as T,jn as E,k as D,kn as O,ln as ee,lt as te,nn as k,ot as ne,pn as A,r as j,s as M,st as re,u as N,un as P,ut as ie,w as ae,y as F,z as oe}from"./webgl-Db-EWAVY.js";import{a as se,i as ce,r as le,t as ue}from"./objects-CdteYfow.js";import{A as de,C as fe,F as pe,P as me,T as he,h as ge,k as _e,u as ve,v as I,w as ye,x as be}from"./preload-helper-C8F3lkyf.js";var L=new t;function R(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;L.copy(t),L[r]=0,L.normalize();let l=.5*o/(o+s),u=1-L.angleTo(e)/c;return Math.sign(L[n])===1?u*l:s/(o+s)+l+l*(1-u)}var xe=class e extends j{constructor(e=1,n=1,r=1,i=2,a=.1){let o=i*2+1;if(a=Math.min(e/2,n/2,r/2,a),super(1,1,1,o,o,o),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:n,depth:r,segments:i,radius:a},o===1)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let c=new t,l=new t,u=new t(e,n,r).divideScalar(2).subScalar(a),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,h=new t,g=.5/o;for(let t=0,i=0;t<d.length;t+=3,i+=2)switch(c.fromArray(d,t),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[t+0]=u.x*Math.sign(c.x)+l.x*a,d[t+1]=u.y*Math.sign(c.y)+l.y*a,d[t+2]=u.z*Math.sign(c.z)+l.z*a,f[t+0]=l.x,f[t+1]=l.y,f[t+2]=l.z,Math.floor(t/m)){case 0:h.set(1,0,0),p[i+0]=R(h,l,`z`,`y`,a,r),p[i+1]=1-R(h,l,`y`,`z`,a,n);break;case 1:h.set(-1,0,0),p[i+0]=1-R(h,l,`z`,`y`,a,r),p[i+1]=1-R(h,l,`y`,`z`,a,n);break;case 2:h.set(0,1,0),p[i+0]=1-R(h,l,`x`,`z`,a,e),p[i+1]=R(h,l,`z`,`x`,a,r);break;case 3:h.set(0,-1,0),p[i+0]=1-R(h,l,`x`,`z`,a,e),p[i+1]=1-R(h,l,`z`,`x`,a,r);break;case 4:h.set(0,0,1),p[i+0]=1-R(h,l,`x`,`y`,a,e),p[i+1]=1-R(h,l,`y`,`x`,a,n);break;case 5:h.set(0,0,-1),p[i+0]=R(h,l,`x`,`y`,a,e),p[i+1]=1-R(h,l,`y`,`x`,a,n)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},z=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`;function B(e){return e?e.split(`.`).map(e=>{let t=[];for(let n=0;n<e.length;n+=3){let r=z.indexOf(e[n])*4096+z.indexOf(e[n+1])*64+z.indexOf(e[n+2]);t.push([r>>9,r&511])}return t}):[]}function V(e){return e.map(e=>e.map(([e,t])=>{let n=(e<<9)+t;return z[n>>12]+z[n>>6&63]+z[n&63]}).join(``)).join(`.`)}function H(e,t,n,r,i,a,o=!0){let s=t.flat();if(!s.length)return;let c=s.map(e=>e[0]),l=s.map(e=>e[1]),u=o?Math.min(...c):0,d=o?Math.max(...c):511,f=o?Math.min(...l):0,p=o?Math.max(...l):255,m=Math.min(i/Math.max(55,d-u),a/Math.max(42,p-f));e.save(),e.translate(n+i/2,r+a/2),e.scale(m,m),e.translate(-(u+d)/2,-(f+p)/2),e.lineWidth=o?Math.max(4,11/m):4,e.lineCap=`round`,e.lineJoin=`round`;for(let n of t){e.beginPath(),e.moveTo(...n[0]);for(let t=1;t<n.length-1;t++){let[r,i]=n[t],[a,o]=n[t+1];e.quadraticCurveTo(r,i,(r+a)/2,(i+o)/2)}let[t,r]=n[n.length-1];e.lineTo(t+.01,r),e.stroke()}e.restore()}function U(e){let t=document.querySelector(`#sign-dialog`),n=t.querySelector(`canvas`),r=n.getContext(`2d`),i=t.querySelector(`#undo-stroke`),a=t.querySelector(`output`),o=[],s=-1;function c(){r.clearRect(0,0,n.width,n.height),r.strokeStyle=`#412d1b`,H(r,o,0,0,n.width,n.height,!1),i.disabled=!o.length,a.textContent=V(o).length>1095?`Drawing full. Undo a stroke to make room.`:``}function l(e){let t=n.getBoundingClientRect();return[Math.max(0,Math.min(511,Math.round((e.clientX-t.left)/t.width*511))),Math.max(0,Math.min(255,Math.round((e.clientY-t.top)/t.height*255)))]}return n.onpointerdown=e=>{s!==-1||V(o).length>1096||(n.setPointerCapture(e.pointerId),s=e.pointerId,o.push([l(e)]),c())},n.onpointermove=e=>{if(e.pointerId!==s||V(o).length>1097)return;let t=l(e),n=o.at(-1),r=n.at(-1);Math.hypot(t[0]-r[0],t[1]-r[1])<2.7||(n.push(t),c())},n.onlostpointercapture=()=>{s=-1},i.onclick=()=>{o.pop(),c()},t.querySelector(`#clear-sign`).onclick=()=>{o=[],c()},t.querySelector(`#save-sign`).onclick=()=>{e(V(o)),t.close()},e=>{o=B(e),s=-1,c(),t.showModal()}}var W=[`700 200px "Cormorant Garamond",serif`,`750 200px "Manrope Variable",sans-serif`,`700 200px "Dancing Script",cursive`,`italic 700 200px "Cormorant Garamond",serif`];function G(e,t){let{width:n,height:r}=e.canvas;e.fillStyle=`#000`,e.fillRect(0,0,n,r),e.fillStyle=e.strokeStyle=`#f00`,e.lineJoin=`round`;function i(t,r,i,a,o,s){e.save(),e.font=r,e.letterSpacing=s+`px`;let c=e.measureText(t),l=c.actualBoundingBoxLeft+c.actualBoundingBoxRight,u=c.actualBoundingBoxAscent+c.actualBoundingBoxDescent,d=Math.min(a/Math.max(1,l),o/Math.max(1,u),5);e.translate(n/2,i),e.scale(d,d);let f=(c.actualBoundingBoxLeft-c.actualBoundingBoxRight)/2,p=(c.actualBoundingBoxAscent-c.actualBoundingBoxDescent)/2;e.lineWidth=2.4,e.strokeText(t,f,p),e.fillText(t,f,p),e.restore()}let a=!!(t.inscription&&t.caption),o=!!t.ornament;t.back&&(e.fillStyle=e.strokeStyle=`#0f0`,i(t.back,W[t.font],384,n-70,490,3),e.globalCompositeOperation=`lighter`,e.fillStyle=e.strokeStyle=`#f00`);let s=t.inscription||t.caption,c=!!t.signature;if(s&&i(s,W[t.font],c?a?193:242:a?275:384,n-84,c?a?208:260:a?320:t.gem?360:o?426:612,t.tracking*2),a&&i(t.caption,W[1],c?369:548,n*.76,c?72:101,23),c&&H(e,B(t.signature),55,s?430:174,n-110,s?172:420),e.globalCompositeOperation=`source-over`,!s&&!c||!o)return;function l(t,n,r){e.beginPath(),e.moveTo(t-r,n),e.lineTo(t,n-r*1.14),e.lineTo(t+r,n),e.lineTo(t,n+r*1.14),e.closePath(),e.fill()}if(t.ornament===1&&!t.gem)for(let t of[65,703]){l(n/2,t,23);for(let r of[-1,1])e.fillRect(n/2+r*49,t-4,r*332,8),l(n/2+r*411,t,10)}else if(t.ornament===2){e.lineWidth=10,e.beginPath(),e.roundRect(27,26,n-54,r-52,54),e.stroke();for(let t of[60,r-60])e.fillRect(106,t-3,n-212,6)}}function Se(){let e={writing:{value:null},layoutInfo:{value:new E},ink:{value:new N},cut:{value:new O},stone:{value:new N},veinColor:{value:new N},jewels:{value:new E},pattern:{value:new t},blockShape:{value:new t(1,5,1)}},n,r=``,i=Promise.resolve();function a(t,a){let o=e;if(t&&(o.jewels.value.set(t.gem,t.setting,Number(!!t.back),t.gold/100),o.pattern.value.set(Math.sin(t.pattern*71)*12,Math.sin(t.pattern*19)*12,Math.sin(t.pattern*33)*12),o.stone.value.set(t.stone),o.veinColor.value.set(t.vein),o.blockShape.value.set(t.curl/100,t.edge,t.veins/100)),!t||!(t.inscription||t.caption||t.signature||t.gem||t.back)){o.layoutInfo.value.x=0;return}o.layoutInfo.value.set(t.size*.0092,t.elevation/100,t.relief,t.repeat),o.ink.value.set(t.metal===5?t.enamel:I[t.metal][1]),o.cut.value.set(t.depth/100,t.metal);let s=JSON.stringify([t.inscription,t.caption,t.font,t.tracking,t.ornament,t.signature,t.gem,t.back]);if(s===r)return;if(r=s,!n){let e=document.createElement(`canvas`);e.width=1536,e.height=768,n=e.getContext(`2d`,{alpha:!1}),o.writing.value=new M(e),o.writing.value.anisotropy=4}let c={...t};function l(){s===r&&n&&(G(n,c),o.writing.value.needsUpdate=!0)}l();let u=[[W[t.font],(t.inscription||t.caption)+t.back],[W[1],t.caption]].filter(([e,t])=>t&&!document.fonts.check(e,t));i=u.length?Promise.allSettled(u.map(([e,t])=>document.fonts.load(e,t))).then(()=>{s===r&&(l(),a())}):Promise.resolve()}return{uniforms:e,update:a,ready:()=>i,dispose(){r=``,e.writing.value?.dispose(),n=void 0}}}var Ce=`
uniform sampler2D writing;
uniform vec4 layoutInfo,jewels;
uniform vec3 pattern;
uniform vec2 cut;
uniform vec3 ink,stone,veinColor,blockShape;
varying vec3 blockCoord;
// Small brilliant cuts in a polished gold bezel. The local tangent frame
// keeps each stone attached to the curved engraving as the block twists.
void inlay(inout vec3 col,inout float alpha,vec2 uv,vec3 U,vec3 W,vec3 N,vec3 V,vec2 footprint){
  vec2 p=vec2(2.,1.)*(uv-.5);
  if(jewels.y<.5)p.y-=.382;
  else if(jewels.y<1.5)p.y-=sign(p.y)*.382;
  else p-=sign(p)*vec2(.872,.383);
  float size=jewels.y<1.5?.1:.083;
  p/=size;
  float r=length(p);
  if(r>1.42)return;
  float aa=clamp(length(footprint)/size,.012,.34);
  float angle=atan(p.y,p.x+.00001);
  float slice=.78539816;
  float sector=floor(angle/slice+.5)*slice;
  float radial=r*cos(angle-sector);
  float facets=step(.48,radial)+step(.72,radial);
  float az=sector+step(.72,radial)*.393;
  vec3 axis=cos(az)*U+sin(az)*W;
  vec3 facet=normalize(N+axis*facets*.42);
  vec3 reflected=studio(reflect(-V,facet),.074);
  vec3 back=normalize(N-.83*axis+.23*W);
  vec3 sky=studio(reflect(refract(-V,facet,.56),back),.078);
  vec3 hue=jewels.x<1.5?vec3(.78,.91,1.):jewels.x<2.5?vec3(.82,.003,.034):
    jewels.x<3.5?vec3(.003,.55,.23):vec3(.01,.113,.98);
  vec3 gem=hue*(.28+sky*1.92)+.16*reflected;
  gem+=pow(max(0.,dot(reflect(-V,facet),light)),55.)*3.;
  vec3 bevel=normalize(N+(p.x*U+p.y*W)*(r-1.)*5.);
  vec3 gold=vec3(1.,.58,.17)*(.36+studio(reflect(-V,bevel),.17));
  float coverage=1.-smoothstep(1.10-aa,1.12+aa,r);
  col*=.55+.45*smoothstep(1.02,1.37,r);
  col=mix(col,mix(gem,gold,smoothstep(.82-aa,.86+aa,radial)),coverage);
  alpha=mix(alpha,1.,coverage);
}
void engrave(inout vec3 col,inout float alpha,vec3 N,vec3 V,vec3 substrate){
  vec3 p=blockCoord;
  vec2 face=p.xy;
  bool back=jewels.z>.5 && -p.z>abs(p.x);
  if(back)face.x*=-1.;
  else if(layoutInfo.w>.5){
    if(abs(p.x)>abs(p.z))face.x=-p.z*sign(p.x);
    else face.x*=sign(p.z);
  }
  // Narrow the design near round corners to avoid the seam between faces.
  float width=pow(max(.001,.5*(1.-pow(min(1.,abs(p.y)),blockShape.y))),1./blockShape.y);
  face.x*=max(1.,.92/width);
  vec2 uv=(face-vec2(0.,layoutInfo.y))*vec2(.5,1.)/layoutInfo.x+.5;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  vec3 px=dFdx(point),py=dFdy(point);
  if((!back && layoutInfo.w<.5 && p.z<abs(p.x)) || any(greaterThan(abs(uv-.5),vec2(.5))))return;
  vec3 U=normalize(px*dy.y-py*dx.y);
  vec3 W=normalize(py*dx.x-px*dy.x);
  if(!back && jewels.x>.5)inlay(col,alpha,uv,U,W,N,V,abs(dx)+abs(dy));
  vec2 channel=back?vec2(0.,1.):vec2(1.,0.);
  float a=dot(textureGrad(writing,uv,dx,dy).rg,channel);
  vec2 unit=vec2(1./1536.,1./768.);
  float radius=mix(2.,8.,cut.x);
  float lod=max(log2(radius),log2(max(length(dx/unit),length(dy/unit))));
  vec2 d=unit*radius;
  float l=dot(textureLod(writing,uv-vec2(d.x,0.),lod).rg,channel);
  float r=dot(textureLod(writing,uv+vec2(d.x,0.),lod).rg,channel);
  float b=dot(textureLod(writing,uv-vec2(0.,d.y),lod).rg,channel);
  float t=dot(textureLod(writing,uv+vec2(0.,d.y),lod).rg,channel);
  float halo=(l+r+b+t)*.25;
  if(max(halo,a)<.001)return;
  float raised=step(1.5,layoutInfo.z);
  vec3 slope=(r-l)*U+(t-b)*W;
  vec3 B=normalize(N+(1.-2.*raised)*slope*(.13+cut.x*.86));
  float bevel=clamp(length(slope),0.,1.);
  float facing=max(0.,dot(B,V));
  vec3 R=reflect(-V,B);
  vec3 env=studio(R,.22)+stripLight(R,.22)*.61;
  vec3 base=ink;
  float metal=1.;
  if(cut.y==4.){base=substrate;metal=0.;}
  if(cut.y==5.)metal=.12;
  if(layoutInfo.z==1.){base=substrate*.22;metal=0.;}
  vec3 result=base*(.21+.12*B.y)+env*fresnel(mix(vec3(.035),base,metal),facing);
  result+=lamp(V,B,light,power,base,metal,.26);
  result+=lamp(V,B,normalize(vec3(.88,-.4,.52)),tint,base,metal,.28);
  result*=mix(.53,.94,raised)+bevel*.32;
  result=min(result,base*3.5+.38);
  // Recess shadow, a polished rim and contact shading on the stone.
  float depth=.28+.72*cut.x;
  float edge=clamp(1.75*halo,0.,1.)*depth;
  col*=1.-edge*mix(.84,.68,raised);
  result*=1.-depth*(1.-raised)*.64*(1.-halo);
  result+=bevel*depth*pow(max(dot(B,light),0.),4.)*mix(vec3(.6),base,metal);
  col=mix(col,result,a);
  alpha=mix(alpha,1.,a);
}
`,we=-1.32;function Te(e,t,n,r,i,a,o){let s=Math.min(1.1,Math.max(-.55,r)),c=1+n*(Math.cos(t*4)*.034+Math.sin(t*7)*.014-.245*s-.13*i),l=(e.shape?1.51:1.91)/Math.sqrt(c),u=(e.shape?2.55:2.84)*e.height/100*c,d=-.19*s*Math.max(-1,Math.min(1,o));return{radius:l,height:u,leanX:n*(.086*Math.sin(3*t)+d*Math.cos(a)),leanZ:n*(.061*Math.cos(2*t)+d*Math.sin(a))}}var Ee=`
uniform vec4 gelBody; // radius, height, shape, spring response
uniform vec2 gelLean,gelDetails; // lateral displacement, bubble level and density
`,De=Ee+`
vec3 gelPosition(vec3 p){
  vec3 d=normalize(p);
  vec2 xz;
  float h;
  if(gelBody.z>.5){
    // A rounded mould with a gently bulging wall and flattened underside.
    vec3 v=d/pow(dot(pow(abs(d),vec3(8.)),vec3(1.)),.125);
    h=max(0.,(v.y+.964)/1.964);
    xz=v.xz*(1.05-.075*h);
  }else{
    // A sessile drop. The broad foot rounds into the floor, with a soft
    // taper above the shoulder and a small raised crown.
    float t=max(0.,(d.y+.61)/1.61);
    h=t*smoothstep(0.,.095,t)*(.899+.101*pow(t,8.));
    xz=d.xz*(1.096-.31*t-.11*t*t);
  }
  float jiggle=gelBody.w;
  float swell=sin(5.*h+phase*4.)+.47*cos(9.*h-phase*3.);
  xz*=1.+.023*jiggle*swell*sin(h*3.141593);
  vec2 q=xz*gelBody.x+gelLean*h*h;
  // Small imperfections in the mould create an uneven specular reflection.
  float ripple=sin(3.4*q.x+.63)*cos(2.9*q.y+.7)+.43*cos(5.1*q.y+1.7*q.x);
  q+=.009*xz*sin(7.*h+q.yx*2.1);
  float y=h*(gelBody.y+.019*ripple+.035*jiggle*cos(3.*q.x+phase*4.)*sin(q.y*2.+phase));
  return vec3(q.x,y,q.y);
}
`,K=Ee+`
float panel(vec3 r,vec3 axis,vec2 size,float blur){
  vec3 z=normalize(axis), x=normalize(cross(vec3(0.,1.,0.),z)), y=cross(z,x);
  float depth=dot(r,z);
  vec2 uv=abs(vec2(dot(r,x),dot(r,y)))/max(depth,.01);
  vec2 d=uv-size+.045;
  float dist=length(max(d,0.))+min(max(d.x,d.y),0.)-.045;
  return 1.-smoothstep(-blur,blur,dist);
}
vec3 gelLights(vec3 R,float rough){
  float blur=.012+rough*rough*2.;
  float cards=panel(R,vec3(-.82,.92,.62),vec2(.52,.17),blur)*6.5
    +panel(R,vec3(.93,.44,-.31),vec2(.065,.48),blur)*4.
    +panel(R,vec3(.32,.89,-.6),vec2(.62,.049),blur)*4.5;
  return studio(R,rough)*.55+tint*cards*1.35;
}
// Intersect the internal ray with the lower plane and an enclosing
// ellipsoid or box in local space. The shape and path change under load.
float gelPath(vec3 p,vec3 ray,out vec3 rear){
  float r=gelBody.x,h=gelBody.y;
  float travel;
  if(gelBody.z>.5){
    vec3 ext=vec3(r,h*.5,r);
    vec3 origin=p-vec3(0.,ext.y,0.);
    vec3 inv=1./(max(abs(ray),vec3(.00001)));
    vec3 far=(ext-sign(ray)*origin)*inv;
    travel=min(far.x,min(far.y,far.z));
    vec3 q=(origin+ray*travel)/ext;
    rear=normalize(pow(abs(q),vec3(7.))*sign(q)/ext);
  }else{
    vec3 scale=vec3(r,h*.56,r);
    vec3 origin=(p-vec3(0.,h*.34,0.))/scale;
    vec3 v=ray/scale;
    float a=dot(v,v),b=dot(origin,v);
    travel=(-b+sqrt(max(0.,b*b+a*(1.-dot(origin,origin)))))/a;
    rear=normalize((origin+travel*v)/scale);
  }
  // Round the transition into the underside rather than snapping the exit
  // normal at the contact line (a source of shimmering while rotating).
  if(gelBody.z<.5 && ray.y<-.001){
    float floorDist=-p.y/ray.y;
    float bevel=smoothstep(-.63,.62,travel-floorDist);
    rear=normalize(mix(rear,vec3(0.,-1.,0.),bevel));
    travel=min(travel,floorDist);
  }
  return clamp(travel,.015,5.5);
}
// Advance along the refracted ray in a fixed cell grid. Each cell contains
// at most one spherical air inclusion, with an inner rim and a tiny glint.
vec3 inclusions(vec3 p,vec3 ray,float travel,float amount,vec3 color){
  vec3 dir=normalize(ray);
  vec3 start=p*2.85+vec3(4.31,7.2,2.03);
  vec3 cell=floor(start);
  vec3 stepDir=sign(dir);
  vec3 inv=1./max(abs(dir),vec3(.00001));
  vec3 next=(.5+stepDir*(cell+.5-start))*inv;
  float end=travel*2.85;
  vec3 up=normalize(vec3(0.,1.,0.)-dir*dir.y+vec3(.00001));
  vec3 side=cross(dir,up);
  for(int i=0;i<24;i++){
    vec3 hash=rockHash(cell);
    float seed=fract(hash.z*43.21);
    if(seed<amount*.64){
      vec3 delta=cell+.19+.62*hash-start;
      float along=dot(delta,dir);
      vec3 offset=dir*along-delta;
      float radius=.024+.097*pow(fract(hash.x*11.74),4.);
      float d=length(offset)/radius;
      if(along>radius && along<end-radius && d<1.25){
        vec2 uv=vec2(dot(offset,side),dot(offset,up))/radius;
        float rim=smoothstep(.48,.93,d);
        float glint=exp(-13.*dot(uv-vec2(-.24,.47),uv-vec2(-.24,.47)));
        float mask=(1.-smoothstep(.8,1.25,d))*exp(-.18*along);
        color=mix(color,color*(.69-.48*rim)+(.55*rim*max(0.,-uv.y)+1.4*glint)*tint,mask);
      }
    }
    float t=min(next.x,min(next.y,next.z));
    if(t>end)break;
    vec3 axis=step(next,vec3(t));
    cell+=axis*stepDir;
    next+=axis*inv;
  }
  return color;
}
vec3 gelatin(vec3 N,vec3 V,vec3 dye,float rough,bool onFloor){
  float nv=clamp(dot(N,V),0.,1.);
  vec3 R=reflect(-V,N);
  vec3 ray=refract(-V,N,1./1.365);
  float distanceInGel=.46+1.15*nv;
  float density=.58;
  vec3 rear=-N, origin=local, direction=ray;
  mat3 basis=mat3(normalize(modelMatrix[0].xyz),normalize(modelMatrix[1].xyz),normalize(modelMatrix[2].xyz));
  if(onFloor){
    origin=(point-modelMatrix[3].xyz)*basis/length(modelMatrix[0].xyz);
    origin.xz-=gelLean*pow(max(0.,origin.y/gelBody.y),2.);
    direction=ray*basis;
    distanceInGel=gelPath(origin,direction,rear);
    rear=basis*rear;
    density=gelDetails.y;
  }
  vec3 tangent=1.365*(ray-dot(ray,rear)*rear);
  vec3 through=normalize(tangent+rear*sqrt(max(.001,1.-dot(tangent,tangent))));
  float incidence=abs(dot(ray,rear));
  float bounce=1.-smoothstep(.68,.88,incidence);
  vec3 inner=reflect(ray,rear);
  // Beer-Lambert absorption with a diffuse scattering term in the gel.
  vec3 absorb=-log(.095+.87*sqrt(clamp(dye,0.,1.)))*(.14+1.29*density)+.06;
  vec3 transmittance=exp(-absorb*distanceInGel);
  float key=dot(N,light);
  float back=pow(max(.0,dot(-V,light)),3.);
  // The underside sees the floor. Above the critical angle the back
  // interface returns a tinted reflection into the volume instead.
  vec3 environment=gelLights(through,.16+rough*.52);
  vec3 reflected=gelLights(inner,.22+rough*.44)*transmittance;
  float floorLight=mix(.31,.113,dark);
  vec3 incoming=mix(vec3(floorLight),.14+.67*environment,smoothstep(-.42,.31,through.y));
  incoming=mix(incoming,.038+.57*reflected,bounce);
  if(onFloor && gelBody.z<.5)incoming=mix(incoming,vec3(floorLight),.58);
  vec3 transmitted=incoming*transmittance;
  vec3 scatter=dye*(.093+.165*max(key,0.)+.21*back+.066*N.y)*(.18+density);
  vec3 color=transmitted+scatter*tint;
  if(onFloor){
    float bottom=origin.y/gelBody.y;
    float contact=1.-smoothstep(.0,.13,bottom);
    float caustic=exp(-14.*abs(bottom-.126));
    float spread=pow(max(0.,dot(normalize(-light.xz),normalize(N.xz+vec2(.001)))),2.);
    float lens=smoothstep(.34,.94,1.-abs(incidence-.7)*3.3);
    color+=pow(dye,vec3(.76))*(caustic*(.34+.67*spread)+mix(.052,.16,gelBody.z)*lens+.13*spread);
    color+=transmittance*(.15+.51*spread)*pow(max(.0,1.-bottom),2.)*smoothstep(-.9,-.15,-N.y);
    color*=1.-.82*contact;
    if(gelDetails.x>0.){
      vec3 scale=vec3(1.8/gelBody.x,2.72/gelBody.y,1.8/gelBody.x);
      color=inclusions(origin*scale,direction*scale,distanceInGel*length(direction*scale),gelDetails.x,color);
    }
  }
  vec3 F=fresnel(vec3(.024),nv);
  vec3 reflection=gelLights(R,rough)*F;
  if(onFloor){
    // The studio lights are occluded below the horizon.
    float floorView=1.-smoothstep(-.34,.0,R.y);
    reflection=mix(reflection,F*(vec3(floorLight*.3)+dye*.064),floorView);
  }
  vec3 lampSpec=lamp(V,N,light,power,vec3(0.),0.,rough);
  return color*(1.-F)+reflection+lampSpec*.41;
}
`,q=`
varying vec2 pos;
varying vec2 sun,eye;
uniform vec3 light;
void main(){
  pos=position.xy*vec2(1.,-1.);
  vec3 toCamera=normalize(cameraPosition-modelMatrix[3].xyz);
  eye=vec2(dot(modelMatrix[0].xyz,toCamera),-dot(modelMatrix[1].xyz,toCamera));
  sun=vec2(dot(modelMatrix[0].xyz,light),-dot(modelMatrix[1].xyz,light));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Oe=Ee+`
uniform vec3 paint,base,tint;
uniform float dark,style,exposure;
varying vec2 pos;
varying vec2 sun,eye;
float footprint(vec2 p){
  if(gelBody.z<.5)return length(p)-.89;
  vec2 q=abs(p);
  return pow(pow(q.x,8.)+pow(q.y,8.),.125)-.91;
}
void main(){
  vec2 p=pos/gelBody.x;
  float edge=footprint(p);
  vec2 l=normalize(sun+vec2(.0001));
  float facing=dot(l,normalize(p+vec2(.0001)));
  float shadow=1.-smoothstep(-.55,.55,footprint(p+.59*sun));
  float contact=1.-smoothstep(-.085,.21,edge);
  float fade=1.-smoothstep(1.08,2.75,length(p));
  vec3 floorColor=mix(vec3(.90,.89,.865),vec3(.154,.16,.185),dark);
  floorColor+=tint*(.052+.049*dark)*exp(-dot(p-sun,p-sun)*.58);
  floorColor*=1.-.67*shadow;
  floorColor*=1.-.78*contact;
  if(style==17.){
    float glow=exp(-3.2*max(0.,edge))*(1.-smoothstep(-.1,.76,facing));
    float warp=.032*cos(6.*p.x+3.*p.y)+.023*cos(p.x*4.5-7.*p.y);
    float pool=exp(-9.*abs(edge-.36+warp))*max(-facing,0.);
    pool+=.41*exp(-22.*abs(edge-.29+warp*.5))*pow(max(-facing,0.),3.);
    floorColor+=sqrt(base)*(.52*glow+.49*pool)*smoothstep(-.015,.154,edge)*exposure;
    floorColor+=sqrt(paint)*.11*exp(-5.*abs(edge-.15))*smoothstep(.0,.16,edge);
    // A soft, foreshortened reflection on the satin floor.
    float smear=footprint(p-.37*eye);
    float reflection=(1.-smoothstep(-.32,.32,smear))*smoothstep(-.1,.24,edge);
    floorColor=mix(floorColor,sqrt(base)*.81,reflection*.36);
  }
  gl_FragColor=vec4(floorColor,fade);
}`,J=0,Y=1,ke=new t,Ae=new f,je=new ie,X=new t,Me=new S,Ne=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Ie,this.unassigned=new Ie,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new Fe(e[t]));this._compute()}return this}setFromObject(e){let n=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let r=e.geometry;if(r!==void 0){let i=r.attributes.position;if(i!==void 0)for(let r=0,a=i.count;r<a;r++){let a=new t;a.fromBufferAttribute(i,r).applyMatrix4(e.matrixWorld),n.push(a)}}}),this.setFromPoints(n)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,ke)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===J){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new t,n=new t,r=[],i=[];for(let e=0;e<3;e++)r[e]=i[e]=this.vertices[0];e.copy(this.vertices[0].point),n.copy(this.vertices[0].point);for(let t=0,a=this.vertices.length;t<a;t++){let a=this.vertices[t],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),r[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>n.getComponent(e)&&(n.setComponent(e,o.getComponent(e)),i[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(n.x))+Math.max(Math.abs(e.y),Math.abs(n.y))+Math.max(Math.abs(e.z),Math.abs(n.z))),{min:r,max:i}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,Ae.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){Ae.closestPointToPoint(n.point,!0,X);let e=X.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,je.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(je.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(je.distanceToPoint(l.point)<0){u.push(Z.create(o,s,c),Z.create(l,s,o),Z.create(l,c,s),Z.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(Z.create(o,c,s),Z.create(l,o,s),Z.create(l,s,c),Z.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===J&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=Y;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===J&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=Z.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},Z=class e{constructor(){this.normal=new t,this.midpoint=new t,this.area=0,this.constant=0,this.outside=null,this.mark=J,this.edge=null}static create(t,n,r){let i=new e,a=new Pe(t,i),o=new Pe(n,i),s=new Pe(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return Me.set(e.point,t.point,n.point),Me.getNormal(this.normal),Me.getMidpoint(this.midpoint),this.area=Me.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},Pe=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},Fe=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},Ie=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},Le=class extends _{constructor(e=[]){super();let t=[],n=[],r=new Ne().setFromPoints(e).faces;for(let e=0;e<r.length;e++){let i=r[e],a=i.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(i.normal.x,i.normal.y,i.normal.z),a=a.next}while(a!==i.edge)}this.setAttribute(`position`,new D(t,3)),this.setAttribute(`normal`,new D(n,3))}};function Re(e){let n=[new t(0,-1.55,0)];function r(e,r,i,a=0){for(let o=0;o<e;o++){let s=(o+a)*2*Math.PI/e;n.push(new t(r*Math.cos(s),i,r*Math.sin(s)))}}r(8,1.04,.98),r(8,1.61,.755,.5),r(16,2.04,.29),r(16,2.04,.18),r(8,1.25,-.57,.5);let i=new Le(n),{position:a,normal:o}=i.attributes,s=new t,c=new t,l=0;for(let t=0;t<a.count;t+=3){s.fromBufferAttribute(o,t);let n=s.dot(c.fromBufferAttribute(a,t)),r=new E(s.x,s.y,s.z,n);if(!e.some(e=>Math.abs(e.x-s.x)+Math.abs(e.y-s.y)+Math.abs(e.z-s.z)<1e-4)){if(l>=e.length)throw Error(`Too many planes in the brilliant cut`);e[l++].copy(r)}}return{geo:i,count:l}}function ze(){let e=[],t=[],n=[],r=[3,4,5,5,6,7,8];for(let[i,a]of r.entries()){let o=i/(r.length-1);for(let r=0;r<a;r++){let s=e.length/3,c=r*2*Math.PI/a+i*2.39996,l=c*7.3+i,u=.17+o*1.84+.065*o*Math.sin(l);for(let r=0;r<=22;r++)for(let i=0;i<=30;i++){let d=Math.PI*(i/30-.5),f=Math.sin(d),p=1-Math.cos(d),m=r/22*(1-.32*p),h=m**7,g=c+f*((1.98-.44*o)*Math.PI/a)*(.58+.42*Math.sin(m*1.76))+(.33+.64*(1-o))*(1-m),_=.09*Math.sin(3*f+l)+.032*Math.sin(7*f+2*l),v=u*(.03+.63*m+.34*m*m*m)+(.095+.14*o)*m*f+(.025+.157*o)*h*(.6+.4*Math.cos(4*f+l))+.026*m*m*Math.sin(5*f+l),y=1.12-.86*o*o-.23*f*f+_-.12*f,b=-1.09+.16*o+Math.sin(m*(1.33+.42*o))*(y+1.09-.16*o)-h*(.03+.14*o)*(1+.32*Math.sin(5*f+l))+.08*m*Math.cos(l);if(e.push(v*Math.cos(g),v*Math.sin(g),b),t.push(i/30,m),r>0&&i>0){let e=s+r*31+i;n.push(e-30-2,e-1,e,e-30-2,e,e-30-1)}}}}let i=new _;return i.setAttribute(`position`,new D(e,3)),i.setAttribute(`uv`,new D(t,2)),i.setIndex(n),i.computeVertexNormals(),i}var Q=e=>ye.findIndex(t=>t.name===e)+1,Be=class extends C{constructor(){super()}getPoint(e,n=new t){let r=e*2*Math.PI;return n.set(Math.sin(r)+2*Math.sin(2*r),Math.cos(r)-2*Math.cos(2*r),-1.04*Math.sin(3*r)).multiplyScalar(.55)}},Ve=[.39,.14,.24,.46,.18,.31,.12,.42,.2],He=new p;function Ue(e,t,n){e.setMatrixAt(0,He.makeScale(1.08,1.08,1.08)),Ve.forEach((r,i)=>{let a=2*Math.PI*i/Ve.length+t,o=1.72+.055*Math.sin(t*2+i*3),s=.4*Math.sin(a*2+t)+.12*Math.sin(i+t),c=n?r:r*(1+.06*Math.cos(t*2+i));e.setMatrixAt(i+1,He.makeScale(c,c,c).setPosition(o*Math.cos(a),o*Math.sin(a),s))}),e.instanceMatrix.needsUpdate=!0}function We(e){let t=new o;t.position.set(0,.13,-10);let n=new A(1.74,144,96),r,a,s,c,l,u=new m(n,e);u.layers.enable(1);let d=new m(new y(16,16),new P({uniforms:e.uniforms,vertexShader:q,fragmentShader:Oe,transparent:!0,depthWrite:!1}));return d.rotation.x=-Math.PI/2,d.renderOrder=-1,t.add(u,d),{root:t,floor:d,pose(o,d,f,p,m,h,_,v){let y=o.name;if(u.visible=y!==`Drift`,y===`Drift`)s||(s=new i(new A(1,56,36),e,Ve.length+1),s.instanceMatrix.setUsage(ae),s.layers.enable(1),s.frustumCulled=!1,t.add(s)),Ue(s,f,v);else if(y===`Halo`)u.geometry=r??=new w(1.34,.53,72,208);else if(y===`Knot`)u.geometry=a??=new g(new Be,336,.355,48,!0);else if(y===`Crown`){if(!c){let t=Re(e.uniforms.planes.value);c=t.geo,e.uniforms.planeCount.value=t.count}u.geometry=c}else y===`Rose`?u.geometry=l??=ze():u.geometry=n;if(s&&(s.visible=!u.visible),y===`Jelly`)return t.position.y=we,t.rotation.set(0,p,0),t.scale.setScalar(1),Q(y);t.position.y=.13;let b=_&&pe(d);return t.rotation.set(m+(b?.14*Math.sin(f):0),p+(b?.31*Math.sin(f):0),b?.27*Math.cos(f):0),t.scale.setScalar(h),Q(y)},dispose(){d.geometry.dispose(),d.material.dispose(),n.dispose(),r?.dispose(),a?.dispose(),c?.dispose(),l?.dispose(),s?.geometry.dispose(),s?.dispose()}}}var Ge=`
vec2 dewSection(float h){
  return vec2(.21*h*h*sin(phase),1.44*(1.-.43*h+.035*sin(phase*2.+5.*h)));
}
vec3 dewPosition(vec3 d){
  vec2 section=dewSection(d.y);
  return vec3(d.x*section.y+section.x,1.94*d.y,d.z*section.y);
}`,Ke=`
${Ge}
const float FOLD=${Q(`Fold`)}.;
uniform vec3 blockShape;
uniform vec4 layoutInfo;
vec3 unroll(vec3 p){
  vec3 d=normalize(p);
  vec3 v=pow(abs(d),vec3(blockShape.y));
  return d/pow(v.x+v.y+v.z,1./blockShape.y);
}
const float CROWN=${Q(`Crown`)}.;
const float MERCURY=${Q(`Mercury`)}.;
const float HALO=${Q(`Halo`)}.;
const float LOTUS=${Q(`Lotus`)}.;
const float DRIFT=${Q(`Drift`)}.;
const float KNOT=${Q(`Knot`)}.;
const float FERRO=${Q(`Ferro`)}.;
vec3 sculpt(vec3 p){
  if(orb==${Q(`Rose`)}.){
    float r=length(p.xy);
    float open=.5+.5*sin(phase);
    float tip=smoothstep(-.85,.6,p.z);
    float flare=clamp(r*.45,0.,1.);
    p.xy*=.81+.16*open+.022*cos(phase*2.+p.z*2.5);
    p.z+=(.5-open)*flare*.77+tip*.035*cos(phase*2.+p.x*2.);
    return p;
  }
  if(orb==${Q(`Ember`)}.){
    vec3 d=normalize(p);
    float r=1.71+.096*sin(4.*d.x+phase)*cos(4.2*d.z-phase)*cos(d.y*3.);
    r+=.14*sin(2.5*d.y+.8)*cos(3.3*d.x)+.07*sin(d.x*7.+d.z*3.)*cos(d.y*7.);
    r+=.031*cos(d.x*19.+d.y*13.)*sin(d.z*18.-d.x*7.);
    return d*(r+.035*sin(phase*2.));
  }
  if(orb==MERCURY){
    vec3 d=normalize(p);
    float waves=sin(d.x*3.8+phase)*cos(d.y*4.1-phase)*cos(d.z*3.+phase);
    return d*(1.74+.27*waves+.12*sin(d.z*5.+phase*2.)+.08*cos(d.x*4.+phase));
  }
  if(orb==HALO){
    float a=atan(p.y,p.x);
    vec2 spoke=normalize(p.xy);
    vec3 tube=p-vec3(1.34*spoke,0.);
    float swell=.19*sin(3.*a-phase)+.11*cos(5.*a+phase*2.);
    float radius=1.34+.09*cos(3.*a-phase);
    return vec3(radius*spoke,.31*sin(2.*a+phase))+(1.+swell)*tube;
  }
  if(orb==LOTUS){
    vec3 d=normalize(p);
    float r=length(d.xy);
    float a=atan(d.y,d.x+.00001);
    float open=.5+.5*sin(phase);
    float petals=cos(6.*a+1.25*d.z+.45*cos(phase));
    float lobe=r*r*petals;
    float radius=1.45+.12*open+(.35+.18*open)*lobe;
    float fold=.18*lobe+.37*r*r*(1.-open);
    return vec3(d.xy*radius,d.z*(1.01+.28*lobe-.35*exp(-7.*r*r))+fold);
  }
  if(orb==DRIFT){
    float wave=sin(3.1*p.x+phase)*cos(2.8*p.y-phase)*cos(2.2*p.z+phase);
    return p*(1.+.125*wave*exp(-.55*dot(p,p)))+vec3(0.,.07*cos(phase+p.x*3.),0.);
  }
  if(orb==KNOT){
    float a=atan(p.y,p.x);
    float twist=.21*p.z+.15*sin(a*3.+phase);
    float c=cos(twist),s=sin(twist);
    p.xy=mat2(c,s,-s,c)*p.xy*(1.+.07*sin(4.*a+phase));
    p.z+=.13*cos(a*2.-phase);
    return p;
  }
  if(orb==${Q(`Dew`)}.)return dewPosition(normalize(p));
  if(orb==${Q(`Shell`)}.) {
    vec3 d=normalize(p);
    float r=length(d.xy);
    float a=atan(d.y,d.x+.00001);
    float flute=cos(11.*a+4.*d.z+.85*sin(phase));
    return d*vec3(1.82,1.82,1.36)*(1.+r*r*.083*flute+.035*sin(phase*2.+d.z*4.));
  }
  if(orb==FOLD) {
    vec3 block=1.37*unroll(p);
    float angle=block.y*(.38+.24*sin(phase))*blockShape.x;
    // Leave a broad writing surface while keeping the twist at the ends.
    if(layoutInfo.x>0.)angle*=.23+.77*pow(abs(block.y/1.37),1.65);
    float c=cos(angle),s=sin(angle);
    block.xz=mat2(c,s,-s,c)*block.xz;
    return block;
  }
  // Ferrofluid peaks follow the 12 icosahedral and 20 dodecahedral axes.
  // Folding into the first octant avoids a long loop over the vertices.
  vec3 d=normalize(p),v=abs(d);
  vec3 ico=vec3(0.,.525731,.850651);
  vec3 dod=vec3(0.,.934172,.356822);
  vec3 spike=pow(vec3(dot(v,ico),dot(v,ico.yzx),dot(v,ico.zxy)),vec3(42.));
  vec3 bud=pow(vec3(dot(v,dod),dot(v,dod.yzx),dot(v,dod.zxy)),vec3(42.));
  float a=dot(spike,vec3(1.)),b=dot(bud,vec3(1.))+pow(dot(v,vec3(.577350)),42.);
  float tide=sin(phase*2.+3.*d.y+1.6*d.x);
  return d*(1.24+(.62+.23*tide)*a+(.53-.19*tide)*b);
}
`,qe=`
uniform mat4 modelMatrix;
uniform vec4 planes[96];
uniform int planeCount;
vec3 rockHash(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
// Two offset sets of folded mineral layers in the unrolled block. Each
// layer has a broad cloudy edge, fine calcite threads and a narrow core.
float marble(vec3 p){
  vec3 q=p*vec3(1.2,1.7,1.35)+vec3(11.7,8.2,31.2);
  float warp=noise3(q)+.46*noise3(q*2.27)+.24*noise3(q*5.4);
  float fleck=noise3(q*32.)+.42*noise3(q*76.);
  warp+=.105*noise3(q*12.8)+.047*fleck;
  float band=dot(p,vec3(-.54,.91,.41))+.84*warp+.22;
  float fault=abs(fract(band)-.5);
  float split=abs(fract(band+.26*noise3(q*1.4)+.15*warp)-.5);
  float width=clamp(.5*fwidth(band),.004,.055);
  float mist=exp(-fault*10.)*(.26+.31*noise3(q*4.));
  float thread=exp(-split*33.)*(.45+.47*noise3(q*2.));
  float core=.85*(1.-smoothstep(.0,.016+width,fault))*.018/(.018+width);
  float cloud=.07+.1*noise3(q*.8)+.07*noise3(q*3.)+.04*fleck;
  return max(0.,cloud)+(core+thread+mist)*(.85+.52*noise3(q*.67));
}
// Resolve small changes in surface height in the same tangent frame as
// the animated shape. No UV unwrap is required for the stone or metal.
vec3 bump(vec3 N,float height){
  vec3 x=dFdx(point),y=dFdy(point);
  vec3 a=cross(y,N),b=cross(N,x);
  float det=dot(x,a);
  vec3 slope=dFdx(height)*a+dFdy(height)*b;
  return normalize(N-sign(det)*slope/max(abs(det),1e-9));
}

vec3 dispersed(vec3 ray,vec3 axis,float rough,float spread){
  vec3 energy=studio(ray,rough);
  if(detail>.5){
    energy.r=studio(normalize(ray-axis*spread),rough).r;
    energy.b=studio(normalize(ray+axis*spread*1.32),rough).b;
  }
  return energy;
}
// Lettering and arbitrary meshes have no closed set of cut planes.
// Approximate the pavilion under the surface with a second set of facets.
vec3 jewelFinish(vec3 V,vec3 N,float rough,bool diamond){
  mat3 basis=mat3(modelMatrix);
  vec2 grid=vec2(local.x+.53*local.z,local.y-.39*local.z)*5.;
  grid.x+=.5*grid.y;
  vec2 cell=floor(grid);
  vec2 uv=fract(grid);
  vec3 cut=rockHash(vec3(cell,step(uv.x,uv.y)))-.5;
  vec3 facet=normalize(N+basis*cut*.55);
  vec3 ray=refract(-V,facet,diamond?1./2.417:1./1.77);
  vec2 pavilion=mat2(.81,.59,-.59,.81)*(grid+(ray*basis).xy*1.4)*1.21;
  vec2 f=fract(pavilion);
  vec3 backCut=rockHash(vec3(floor(pavilion),step(f.x,1.-f.y)))-.5;
  vec3 back=normalize(N+basis*(backCut*2.45+cut.yzx*.44));
  vec3 through=reflect(ray,back);
  vec3 reflection=studio(reflect(-V,facet),rough);
  vec3 inner=dispersed(through,back,rough,diamond?.055:.012);
  vec3 body=diamond?vec3(.88,.96,1.12):vec3(.008,.069,.69);
  inner+=studio(reflect(through,facet),rough)*.17;
  float edge=min(min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)),abs(uv.y-uv.x));
  return reflection*fresnel(vec3(diamond?.172:.077),dot(facet,V))
    +body*(.042+inner*.85)+.16*exp(-110.*edge);
}

// Trace the actual brilliant cut. The table, girdle and pavilion provide
// the same boundary for both refractive indices and all lighting rigs.
vec3 brilliantCut(vec3 N,vec3 V,float rough,bool diamond){
  mat3 basis=mat3(modelMatrix);
  float ior=diamond?2.417:1.77;
  float f0=pow((ior-1.)/(ior+1.),2.);
  vec3 absorption=diamond?vec3(.058,.035,.019):vec3(1.51,.78,.22);
  vec3 reflected=reflect(-V,N);
  vec3 reflection=studio(reflected,rough);
  vec3 F=fresnel(vec3(f0),dot(N,V));
  // A dark flag below the stone keeps the pavilion reflection from
  // washing out the colored light returned through the crown.
  float flag=smoothstep(-.85,.14,reflected.y);
  vec3 result=reflection*F*mix(diamond?.43:.16,1.,flag);
  vec3 ray=normalize(refract(-V,N,1./ior)*basis);
  vec3 origin=local,energy=1.-F;
  float edge=1.;
  for(int bounce=0;bounce<6;bounce++){
    float dist=100.;
    vec3 normalHit=vec3(0.);
    for(int i=0;i<planeCount;i++){
      vec4 face=planes[i];
      float rate=dot(face.xyz,ray);
      float gap=face.w-dot(face.xyz,origin);
      if(bounce==0 && gap>.00008)edge=min(edge,gap);
      float travel=gap/max(.00001,rate);
      if(rate>.0001 && travel>.0001 && travel<dist){
        normalHit=face.xyz;
        dist=travel;
      }
    }
    if(dist>99.)break;
    origin+=ray*dist;
    energy*=exp(-absorption*dist);
    vec3 through=refract(ray,-normalHit,ior);
    if(dot(through,through)>.01){
      vec3 outside=normalize(basis*through);
      vec3 axis=normalize(basis*normalHit);
      float cosine=max(0.,dot(normalHit,through));
      vec3 loss=fresnel(vec3(f0),cosine);
      // Sample the spectral spread at the exit without tripling ray cost.
      float spread=(diamond?.046:.011)/max(.25,cosine);
      vec3 exitLight=dispersed(outside,axis,rough,spread);
      float caustic=pow(max(dot(outside,light),0.),48.);
      result+=energy*(1.-loss)*(exitLight+power*caustic);
      energy*=loss;
      if(detail<.5 || max(max(energy.r,energy.g),energy.b)<.035)break;
    }
    ray=reflect(ray,normalHit);
    result+=energy*((diamond?.018:.066)*studio(normalize(basis*ray),rough)+.008);
    if(bounce==(detail<.5?2:detail<1.5?4:5))break;
  }
  // Unresolved internal paths get a low intensity return from the studio.
  result+=energy*studio(normalize(basis*ray),max(.21,rough))*.43;
  float shine=pow(max(0.,dot(reflected,light)),68.);
  return result+(.058+reflection*.19+shine*.52)*exp(-520.*edge)+shine*.78;
}

${Ge}
// Dew's cross section is circular at each height. Solve the second
// intersection inside the animated profile, in object space.
float dropletDistance(vec3 p){
  float h=p.y/1.94;
  vec2 section=dewSection(h);
  vec2 offset=p.xz-vec2(section.x,0.);
  return dot(offset,offset)-section.y*section.y*(1.-h*h);
}
float dropletExit(vec3 ray,out vec3 normalExit){
  mat3 basis=mat3(modelMatrix);
  vec3 d=normalize(ray*basis);
  vec3 p=dewPosition(normalize(local));
  float lo=0.,hi=4.5;
  int steps=detail>1.5?11:8;
  for(int i=0;i<steps;i++){
    float mid=.5*(lo+hi);
    if(dropletDistance(p+mid*d)>0.)hi=mid;
    else lo=mid;
  }
  vec3 q=p+d*(.5*(lo+hi));
  float h=dropletDistance(q+vec3(0.,.001,0.))-dropletDistance(q-vec3(0.,.001,0.));
  vec3 gradient=vec3(q.x-dewSection(q.y/1.94).x,h*250.,q.z);
  normalExit=normalize(basis*gradient);
  return .5*(lo+hi);
}

// Approximate the far interface of curved glass by the sphere matching the
// entry normal. Use both interfaces and an internal return for thick resin.
vec3 transmit(vec3 N,vec3 V,vec3 color,float rough,bool amber,inout float alpha){
  float ior=amber?1.54:1.5;
  float nv=clamp(dot(N,V),0.,1.);
  vec3 F=fresnel(vec3(amber?.045:.04),nv);
  vec3 R=reflect(-V,N);
  vec3 spec=studio(R,rough)*F;
  vec3 ray=refract(-V,N,1./ior);
  vec3 normalExit=normalize(N-2.*dot(N,ray)*ray);
  float depth=.37+2.18*nv;
  if(orb==${Q(`Dew`)}. && detail>.5)depth=dropletExit(ray,normalExit);
  vec3 outRay=refract(ray,-normalExit,ior);
  vec3 bounce=reflect(ray,normalExit);
  float escape=smoothstep(0.,.42,dot(outRay,normalExit));
  vec3 transmitted=escape*studio(outRay,rough*1.28);
  vec3 returning=studio(bounce,rough*1.65);
  if(amber){
    float cloud=noise3(local*3.)+.36*noise3(local*8.)+.22*noise3(local*17.);
    depth*=1.+.47*cloud;
    float inclusion=smoothstep(.31,.435,noise3(local*37.));
    vec3 beer=exp(-vec3(.58,1.36,3.7)*depth);
    vec3 warmth=vec3(.31,.14,.018)*(.67+cloud+inclusion);
    vec3 lightPath=1.44*transmitted+mix(1.25,.43,escape)*returning+warmth;
    spec+=stripLight(R,rough)*F*.49;
    return spec+(1.-F)*beer*lightPath+vec3(.019,.002,.00014)*depth;
  }
  vec3 beer=exp(-(1.-color)*depth*1.26);
  vec3 glass=spec+beer*(1.-F)*(.45*transmitted+.23*returning+.035);
  alpha=clamp(.27+.56*F.r+.21*length(spec)+.19*length(glass)+rough*.26,.3,.98);
  return glass;
}

vec3 velvet(vec3 N,vec3 V,vec3 dye,float rough,float shade,float tip,bool petal){
  float facing=clamp(dot(N,V),0.,1.);
  float nl=dot(light,N);
  float nap=noise3(local*106.)+.46*noise3(local*49.);
  float fiber=noise3(vec3(photoUV.x*87.,tip*5.,local.z*3.));
  float scatter=pow(1.-facing,1.35+rough*2.2);
  float open=petal?smoothstep(.26,.99,tip):1.;
  float root=petal?smoothstep(.0,.57,length(local.xy)):1.;
  float occlusion=(.12+.88*open)*(.6+.4*root);
  vec3 diffuse=dye*(.15+.68*max(0.,nl)*shade*power*.27+tint*.21);
  vec3 backlight=vec3(.56,.014,.023)*max(0.,-nl)*(.07+.28*shade);
  vec3 fuzz=vec3(.69,.126,.148)*scatter*(.25+.75*shade)*(.38+.62*open);
  float lip=petal?smoothstep(.96,1.,tip):0.;
  return (diffuse+backlight+fuzz+lip*vec3(.17,.022,.029))*
    occlusion*(1.+.32*nap+.13*fiber);
}

// Difference of the nearest two cell distances traces continuous fissures
// across all sides of a shape, without a UV seam.
float cracks(vec3 p){
  vec3 root=floor(p),f=fract(p);
  vec2 nearPair=vec2(9.);
  for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec3 offset=vec3(float(x),float(y),float(z));
    vec3 d=offset+.1+.8*rockHash(root+offset)-f;
    float d2=dot(d,d);
    nearPair=vec2(min(nearPair.x,d2),min(nearPair.y,max(nearPair.x,d2)));
  }
  return sqrt(nearPair.y)-sqrt(nearPair.x);
}
vec3 magma(vec3 p,vec3 N,vec3 V,float shade,float rough){
  vec3 q=p*1.58;
  vec3 warp=sin(q.yzx*2.1+cos(q.zxy*1.7))*.1;
  warp+=sin(q.zxy*6.2+2.*warp.yzx)*.042+sin(q.yzx*15.7+warp.zxy*8.)*.015;
  warp+=.008*sin(q.yzx*47.+warp.zxy*17.)+.004*sin(q.xyz*93.);
  float gap=cracks(q+warp);
  float pulse=.5+.5*sin(phase*2.+dot(q,vec3(.52,.74,-.39)));
  float rock=grain(q*3.8)+.65*noise3(q*6.)+.35*noise3(q*15.)+.18*noise3(q*50.);
  float heat=clamp(.37+.58*rock+.45*pulse,.04,1.2);
  float width=.004+.031*heat;
  float aa=min(.035,fwidth(gap)*.57);
  float fissure=1.-smoothstep(width*.38,width+aa,gap);
  float fine=abs(grain(q*6.+warp*1.8)+.29*grain(q*17.));
  float hairline=exp(-fine*27.)*max(.0,rock+.09)*(1.-smoothstep(.02,.5,gap));
  float fire=heat*(fissure*2.9+exp(-gap*14.)*.69+hairline*1.51);
  vec3 molten=vec3(fire*2.1,fire*fire*.094,fire*fire*fire*.003);
  vec3 grit=vec3(grain(q*19.),grain(q.zyx*22.),grain(q.yzx*18.));
  float pores=noise3(q*21.)+.58*noise3(q*50.)+.37*noise3(q*112.);
  vec3 basalt=bump(N,.012*rock+.009*pores-.024*exp(-gap*19.));
  basalt=normalize(basalt+.27*grit);
  float e=max(0.,dot(basalt,light))*shade;
  vec3 sky=studio(reflect(-V,basalt),rough);
  vec3 crust=vec3(.023,.025,.029)*(.51+.32*rock+.31*pores)*(.45+e*2.7);
  crust+=sky*(.018+.085*pow(1.-max(0.,dot(V,basalt)),3.))*(.83+.36*rock);
  return crust+molten;
}
`;function Je(e){let t=[],r=0;for(let n=0;n<=8;n++){let i=384>>n,a=Math.max(1,192>>n),o=r+i*a;t.push({width:i,height:a,data:e.subarray(r,o)}),r=o}if(r!==e.length)throw Error(`Invalid studio lighting data`);let i=t[0],a=new F(i.data,i.width,i.height,c);return a.mipmaps=t,a.wrapS=b,a.minFilter=d,a.magFilter=n,a.needsUpdate=!0,a}function Ye(){let e=new Uint8Array(64**3),t=87437;for(let n=0;n<e.length;n++)t=Math.imul(1664525,t)+0x3c6ef35f>>>0,e[n]=t>>>24;let r=new h(e,64,64,64);return r.format=c,r.wrapS=r.wrapT=r.wrapR=b,r.minFilter=d,r.magFilter=n,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Xe=new URL(`studio-C5lxxb24.bin`,import.meta.url).href,Ze=[{key:[-.68,1,.64],color:[3.9,3.7,3.45],tint:[.92,.97,1.12]},{key:[.94,.65,.35],color:[5.6,3.3,1.8],tint:[1.24,.87,.68]},{key:[-.9,.51,.22],color:[2.25,3.7,6.2],tint:[.73,.95,1.42]},{key:[.25,.86,-.55],color:[5.2,5.8,6],tint:[.87,.9,1.25]}];function Qe(){let e=new v(-4,4,4,-4,.1,44);e.layers.set(1);let n=new t(0,0,-10),r,i={light:{value:new t},power:{value:new t},tint:{value:new t},sunMatrix:{value:new p},shadowMapDepth:{value:null},probe:{value:null},hasProbe:{value:!1},noiseMap:{value:Ye()},detail:{value:0},shadowStep:{value:0},exposure:{value:1}},o=!1;return{uniforms:i,ready:fetch(Xe).then(async e=>{if(!e.ok)throw Error(e.statusText);let t=new Uint8Array(await e.arrayBuffer());o||(i.probe.value=Je(t),i.hasProbe.value=!0)}).catch(e=>console.warn(`Using fallback studio lighting`,e)),update(t,o,s,c=0,d=0){let{key:f,color:p,tint:m}=Ze[t],h=i.light.value.fromArray(f);h.x+=c,h.z+=d,h.normalize(),i.power.value.fromArray(p),i.tint.value.fromArray(m),i.detail.value=o;let g=o>=2?2048:1024;if(o===0){i.shadowMapDepth.value=null,r?.dispose(),r=void 0;return}r&&r.width===g||(r?.dispose(),r=new a(g,g,{depthTexture:new l(g,g,u)}));let _=Math.max(3.45,s*.59);e.left=e.bottom=-_,e.top=e.right=_,e.position.copy(h).multiplyScalar(20).add(n),e.lookAt(n),e.updateMatrixWorld(),e.updateProjectionMatrix(),i.sunMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.shadowMapDepth.value=r.depthTexture,i.shadowStep.value=1/g},shadows(t,n,i){if(!r)return;let a=t.getRenderTarget();n.overrideMaterial=i;try{t.setRenderTarget(r),t.render(n,e)}finally{n.overrideMaterial=null,t.setRenderTarget(a)}},dispose(){o=!0,r?.dispose(),i.probe.value?.dispose(),i.noiseMap.value.dispose()}}}var $e=`
uniform vec3 light,power,tint;
uniform mat4 sunMatrix;
uniform sampler2D shadowMapDepth,probe;
uniform bool hasProbe;
uniform highp sampler3D noiseMap;
float noise3(vec3 p){return texture(noiseMap,p/64.).r-.5;}
uniform float detail,shadowStep,exposure;
float visibility(vec3 world,vec3 N){
  if(detail<.5)return 1.;
  vec3 q=(sunMatrix*vec4(world+N*.005,1.)).xyz*.5+.5;
  // Compare each tap at the receiver plane's depth for that texel.
  // A constant bias leaves stripes on the sloping sides of Fold.
  vec3 x=dFdx(q),y=dFdy(q);
  float det=x.x*y.y-x.y*y.x;
  vec2 slope=vec2(x.z*y.y-y.z*x.y,y.z*x.x-x.z*y.x)*sign(det)/max(abs(det),1e-12);
  slope=clamp(slope,vec2(-1.),vec2(1.));
  if(any(greaterThan(abs(q.xy-.5),vec2(.5))))return 1.;
  vec2 cell=floor(q.xy/shadowStep)+.5;
  float shade=0.,total=0.;
  int k=detail>1.5?2:1;
  for(int i=-k;i<=k;i++)for(int j=-k;j<=k;j++){
    vec2 tap=(cell+vec2(i,j))*shadowStep;
    vec2 offset=tap-q.xy;
    float z=texture2D(shadowMapDepth,tap).r-dot(slope,offset);
    vec2 weights=max(vec2(0.),float(k)+.5-abs(offset)/shadowStep);
    float weight=weights.x*weights.y;
    shade+=weight*smoothstep(-.00032,.00004,z-q.z);
    total+=weight;
  }
  return shade/total;
}
vec3 fresnel(vec3 f0,float x){return f0+(1.-f0)*pow(1.-clamp(x,0.,1.),5.);}
vec3 lamp(vec3 v,vec3 n,vec3 l,vec3 energy,vec3 color,float metal,float rough){
  vec3 h=normalize(v+l);
  float nv=max(.0001,dot(n,v)),nl=max(.0001,dot(n,l)),nh=max(0.,dot(n,h));
  // The studio lamps have finite area, even on mirror finishes.
  float a=rough*rough, a2=a*a+.0025;
  float f=nh*nh*(a2-1.)+1.;
  float D=a2/(3.14159*f*f);
  float k=(rough+1.)*(rough+1.)*.125;
  float G=1./(4.*mix(nv,1.,k)*mix(nl,1.,k));
  vec3 F=fresnel(mix(vec3(.04),color,metal),dot(h,v));
  return nl*energy*(D*F*G+(1.-F)*(1.-metal)*color/3.14159);
}
// Equirectangular studio radiance, prefiltered for alpha = roughness².
// A warm bounce from below and a cool overhead fill separate the contours.
vec3 studio(vec3 r,float rough){
  float up=clamp(r.y,-1.,1.);
  float angle=atan(r.x,r.z+.000001);
  float lod=clamp(log2(max(1.,rough*rough*400.))/1.1,0.,8.);
  vec2 uv=vec2(angle*.15915494+.725,acos(up)*.31830989);
  float radiance=.03+.42*abs(up);
  if(hasProbe)radiance=(exp2(11.*textureLod(probe,uv,lod).r)-1.)/64.;
  vec3 balance=mix(vec3(1.04,.96,.87),vec3(.83,.92,1.09),smoothstep(-.75,.52,up));
  float key=max(0.,dot(r,light));
  float width=.032+rough*rough*.55;
  vec3 softbox=power*exp((key-1.)/width)*(.038/width);
  return radiance*balance*tint*.83+softbox;
}
// A narrow strip reflector makes the bevels of polished lettering legible.
vec3 stripLight(vec3 r,float rough){
  float width=.067+rough*rough;
  float along=(r.y+.27*r.x+.287)/width;
  return tint*max(0.,r.z)*exp(-along*along)*(.095/width);
}
vec3 film(vec3 c){
  c=max(vec3(0.),c*exposure);
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
`,et=`
varying vec3 n,point,local,blockCoord;
varying vec2 photoUV;
varying float cap,layer;
uniform float last,height,phase,beat,bend,orb,style,elastic;
uniform vec2 cursor;
uniform float springs[32];
float pressure(vec3 q){
  float band=clamp((q.y/5.+.5)*31.,0.,30.999);
  int i=int(band);
  return mix(springs[i],springs[i+1],fract(band))*elastic;
}
${Ke}
${De}
const float JELLY=${Q(`Jelly`)}.;
vec3 surface(vec3 p){
  if(orb==JELLY)return (modelMatrix*vec4(gelPosition(p),1.)).xyz;
  // Preserve the facet planes used for refraction, even with liquid chrome.
  if(orb==CROWN)return (modelMatrix*vec4(p,1.)).xyz;
  if(orb>.5)p=sculpt(p);
  vec3 q=(modelMatrix*vec4(p,1.)).xyz;
  vec2 delta=q.xy-cursor;
  float force=pressure(q);
  float radial=exp(-2.*delta.x*delta.x);
  #ifdef USE_INSTANCING
    // Let satellite beads move as a whole in addition to their local dent.
    if(orb==DRIFT && gl_InstanceID>0){
      vec3 center=(modelMatrix*instanceMatrix[3]).xyz;
      vec2 offset=center.xy-cursor;
      q.xy+=.55*offset*pressure(center)*exp(-dot(offset,offset)*1.25);
    }
  #endif
  if(orb==FERRO){
    q.xy-=force*.3*delta*radial;
    q.z+=force*.56*radial;
  }else{
    float spread=orb==DRIFT?.43:.19;
    q.xy+=force*(.06*cursor+spread*delta*radial);
    q.z-=force*.52*radial;
  }
  if(style==6.)q.z+=.11*sin(q.x*2.1+q.y*1.5+phase)*cos(q.y*3.-phase);
  return q;
}
void main(){
  vec3 p=position;
  local=position;
  blockCoord=orb==FOLD?unroll(position):vec3(0.);
  photoUV=uv;
  #ifdef USE_INSTANCING
    mat3 m=mat3(instanceMatrix);
    n=mat3(modelMatrix)*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
    layer=float(gl_InstanceID)/max(last,1.);
    cap=orb>.5?1.:float(float(gl_InstanceID)==last);
    p=(instanceMatrix*vec4(p,1.)).xyz;
  #else
    n=mat3(modelMatrix)*normal;
    layer=clamp(.5+p.y/height,0.,1.);
    cap=1.;
    #ifdef RELIEF
      p.xy*=1.-p.z*length(modelMatrix[2].xyz)/13.;
    #else
      if(orb<.5)p.z+=bend*.045*sin(phase+p.x*2.5);
    #endif
  #endif
  #ifdef RELIEF
    point=(modelMatrix*vec4(p,1.)).xyz;
    if(style==6.)point.z+=.11*sin(point.x*2.1+point.y*1.5+phase)*cos(point.y*3.-phase);
  #else
  point=surface(p);
  if(orb>.5){
    vec3 d=normalize(normal);
    vec3 u=normalize(cross(d,abs(d.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));
    vec3 v=cross(d,u);
    if(orb==JELLY)layer=clamp(gelPosition(p).y/gelBody.y,0.,1.);
    else if(orb!=MERCURY)layer=clamp(.5+p.y/4.,0.,1.);
    // Differentiate the deformed surface along its two tangents, including touch.
    n=normalize(cross(surface(p+u*.003)-point,surface(p+v*.003)-point));
  }else{
    vec2 delta=point.xy-cursor;
    n.xy-=pressure(point)*exp(-2.*delta.x*delta.x)*delta*1.6;
    if(style==6.)n.xy+=.16*vec2(sin(point.x*2.1+point.y*1.5+phase),cos(point.x*2.-phase+point.y*2.));
  }
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`,tt=`
varying vec3 n,point,local;
varying float cap,layer;
varying vec2 photoUV;
uniform vec3 paint,base;
uniform float style,phase,beat,dark,orb,gloss;
uniform sampler2D photoMap;
`+$e+Ce+`
const float FOLD=${Q(`Fold`)}.;
// Continuous stone grain anchored in object space.
float grain(vec3 p){
  return sin(p.x+sin(p.y))*cos(p.y+sin(p.z))*sin(p.z+cos(p.x));
}
${qe}
${K}
void main(){
  vec3 N=normalize(n), V=normalize(cameraPosition-point);
  if(orb==${Q(`Rose`)}. && !gl_FrontFacing)N=-N;
  if(orb==${Q(`Crown`)}.)N=normalize(cross(dFdx(point),dFdy(point)));
  if(orb<.5 && style==6.){
    vec3 face=normalize(cross(dFdx(point),dFdy(point)));
    N=normalize(mix(N,face,.38));
  }
  #if !defined(USE_INSTANCING) && !defined(RELIEF)
    if(orb<.5 && (style==4. || style==7. || style==8.)){
      N=normalize(N+vec3(.035*sin(local.x*3.),.35*(layer-.5)+.04*local.x,0.));
    }
  #endif
  vec3 dye=mix(base,paint,layer);
  #ifdef RELIEF
    vec3 texel=texture2D(photoMap,photoUV).rgb;
    if(style==0.){
      float shading=.9+.11*max(0.,dot(N,light))+.05*N.z;
      gl_FragColor=vec4(texel*shading*exposure*mix(vec3(1.),tint,.26),1.);
      #include <colorspace_fragment>
      return;
    }
    dye=mix(texel,dye,.2);
  #endif
  vec3 accent=dye;
  float metal=0.;
  float rough=.43;
  float alpha=1.;
  if(style==0.){
    float weave=noise3(local*87.);
    N=bump(N,.00065*weave);
    rough+=weave*.11;
  }
  if(style==1. || style==11.)rough=style==1.?.073:.107;
  if(style==2. || style==6.){
    metal=1.;
    rough=style==2.?.16:.079;
    dye=mix(vec3(.76,.79,.84),dye,.15);
  }
  if(style==4.){metal=1.;rough=.18;dye=vec3(1.,.635,.185);}
  if(style==7.){metal=1.;rough=.22;dye=vec3(.97,.46,.33);}
  if(style==8.){metal=1.;rough=.31;dye=vec3(.48,.51,.56);}
  if(style==2. || style==4. || style==7. || style==8.){
    float brush=noise3(local*vec3(2.7,135.,3.6))+.4*noise3(local*43.);
    float strength=style==8.?1.:.21;
    rough+=.13*strength*brush;
    N=bump(N,.0012*strength*brush);
  }
  if(style==9.){
    rough=.15;
    dye=mix(vec3(.75,.71,.64),dye,.14);
    N=bump(N,.00054*noise3(local*17.));
  }
  if(style==10.){
    metal=.78;
    rough=.195;
    float thickness=390.+79.*layer+24.*noise3(local*1.6);
    float cosine=sqrt(.52+.48*pow(max(dot(N,V),0.),2.));
    dye=.54+.39*cos((17.8*thickness*cosine)/vec3(650.,530.,450.));
  }
  if(style==12.){
    rough=.225;
    dye=vec3(.62,.55,.48);
    N=bump(N,.0024*noise3(local*4.)+.0005*noise3(local*43.));
  }
  if(style==13.){
    vec3 p=orb==FOLD?blockCoord*1.37+pattern:local;
    float mineral=marble(p);
    float amount=orb==FOLD?blockShape.z:1.;
    if(orb==FOLD && layoutInfo.x>0. && (layoutInfo.w>.5 || blockCoord.z>abs(blockCoord.x) || (jewels.z>.5 && -blockCoord.z>abs(blockCoord.x)))){
      float band=abs(blockCoord.y-layoutInfo.y)/layoutInfo.x;
      amount*=mix(.32,1.,smoothstep(.24,.67,band));
    }
    vec3 slab=orb==FOLD?stone:vec3(.8,.79,.75);
    vec3 vein=orb==FOLD?veinColor:vec3(.055,.062,.08);
    float streak=clamp(mineral*amount,0.,1.);
    float grit=noise3(p*78.);
    // Pale veins on a dark stone should retain a dark background.
    float bright=step(dot(slab,vec3(1.)),dot(vein,vec3(1.)));
    dye=mix(slab,vein,mix(1.-pow(1.-streak,1.82),streak*streak,bright));
    dye*=.9+.14*noise3(p*2.4)+.09*grit;
    rough=.205+.13*streak+.075*grit;
    if(orb==FOLD && jewels.w>0.){
      float line=mineral+.08*noise3(p*12.);
      float seam=smoothstep(.67-.39*jewels.w,.78-.39*jewels.w,line);
      seam*=smoothstep(.02,.24,blockShape.z)*smoothstep(.36,.97,amount/max(.01,blockShape.z));
      float lip=smoothstep(.04,.22,seam)*(1.-smoothstep(.22,.88,seam));
      dye=mix(dye,vec3(1.,.57,.115),seam)*(1.-lip*.55);
      metal=seam;
      rough=mix(rough,.163+.074*grit,seam);
      N=bump(N,.004*seam);
    }
    N=bump(N,.00028*grit+.00055*streak+.0016*noise3(p*5.));
  }
  if(style==14. || style==5.)rough=style==5.?.058:.079;
  if(style==15.){
    float rim=orb==${Q(`Rose`)}.?photoUV.y:layer;
    dye=mix(vec3(.056,.0003,.003),vec3(.53,.006,.022),pow(rim,2.));
    dye*=mix(vec3(1.),accent+.35,.28);
    rough=.72;
  }
  if(style==16.)rough=.52;
  if(style==17.){
    rough=.107;
    N=bump(N,.0013*noise3(local*5.)+.00011*noise3(local*26.));
  }
  rough=clamp(rough*gloss,.045,.9);
  float nv=clamp(dot(N,V),0.,1.);
  vec3 R=reflect(-V,N);
  float occlusion=mix(1.-.61*smoothstep(.4,.95,N.y),1.,cap);
  float shade=visibility(point,N);
  vec3 col;
  if(style==17.){
    col=gelatin(N,V,accent,rough,orb==${Q(`Jelly`)}.);
  }else if(style==1. || style==11.){
    col=transmit(N,V,accent,rough,style==11.,alpha);
  }else if(style==14. || style==5.){
    bool diamond=style==5.;
    col=orb==${Q(`Crown`)}.?brilliantCut(N,V,rough,diamond):jewelFinish(V,N,rough,diamond);
    col*=.78+.22*shade;
  }else if(style==15.){
    bool petal=orb==${Q(`Rose`)}.;
    col=velvet(N,V,dye,rough,shade,petal?photoUV.y:layer,petal);
  }else if(style==16.){
    col=magma(local,N,V,shade,rough);
  }else{
    vec3 F=fresnel(mix(vec3(.04),dye,metal),nv);
    vec3 reflected=studio(R,rough)*F*(1.-rough*rough*.44);
    if(style==13.)reflected+=metal*dye*(.21+stripLight(R,rough));
    if(style==4. || style==7. || style==8.)reflected+=F*stripLight(R,rough);
    vec3 direct=lamp(V,N,light,power,dye,metal,rough)*(.15+.85*shade);
    vec3 fill=lamp(V,N,normalize(vec3(.92,.2,.4)),tint*.78,dye,metal,rough);
    vec3 rim=lamp(V,N,normalize(vec3(.35,.66,-.78)),vec3(1.75,1.8,2.05),dye,metal,rough);
    vec3 ambient=dye*(1.-metal)*(.145+.065*N.y+tint*.044);
    col=(direct+fill+rim+ambient+reflected*(.76+.24*shade))*occlusion;
    if(style==3.)col=dye*(.48+1.83*pow(1.-nv,2.)+.28*sin(layer*13.-phase*2.))+reflected;
    if(style==0.)col=col*(.75+.34*dye)+.135*dye*pow(1.-nv,2.);
    if(style==9. || style==13.)col+=dye*(1.-nv)*.065;
    if(style==12.){
      float lamina=noise3(local*3.2)+.31*noise3(local*12.);
      vec3 nacre=.84+.16*cos(vec3(.0,2.1,4.2)+nv*7.+lamina*.93);
      col=col*nacre+studio(R,.41)*nacre*.16+pow(1.-nv,2.)*.115;
    }
  }
  if(style>=11. && style!=17.)col*=mix(vec3(1.),accent+.45,.16);
  if(style==4. || style==5. || style==7. || style==8. || style==10.)
    col*=mix(vec3(1.),.45+accent,style==5.?.29:.19);
  if(orb==FOLD && layoutInfo.x>0.)engrave(col,alpha,N,V,dye);
  gl_FragColor=vec4(film(col*(1.+beat*.4)),alpha);
  #include <colorspace_fragment>
}`;function nt(e,t,n){let r={uniforms:{...n.uniforms,...e.uniforms,paint:{value:new N},base:{value:new N},last:{value:1},gelBody:{value:new E},gelLean:{value:new O},gelDetails:{value:new O},style:{value:0},phase:{value:0},beat:{value:0},dark:{value:0},height:{value:1},bend:{value:0},elastic:{value:1},orb:{value:0},gloss:{value:1},cursor:{value:new O},planes:{value:Array.from({length:96},()=>new E(0,0,0,0))},planeCount:{value:0},springs:{value:t.positions},photoMap:{value:null}},vertexShader:et};return{standard:new P({...r,fragmentShader:tt}),photo:new P({...r,fragmentShader:tt,side:2,defines:{RELIEF:1}}),depth:new P({...r,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`,colorWrite:!1})}}var rt=class{positions=new Float32Array(32);velocity=new Float32Array(32);x=0;y=0;pressure=0;target=0;age=1;remainder=0;active=!1;push(e,t,n){this.active||(this.pressure=.7*n),this.x=e,this.y=t,this.target=n,this.age=0,this.active=!0}release(){this.target=0}reset(){this.positions.fill(0),this.velocity.fill(0),this.active=!1,this.pressure=this.target=this.remainder=0}advance(e,t){if(!this.active)return;let n=1/120,r=this.positions,i=this.velocity;for(this.remainder+=Math.min(.05,Math.max(0,e));this.remainder>=n;){this.remainder-=n,this.age+=n,!t&&this.age>.11&&this.release(),this.pressure+=(this.target-this.pressure)*.18;let e=0;for(let t=0;t<32;t++){let a=(t/31-.5)*5,o=r[Math.max(0,t-1)]+r[Math.min(31,t+1)]-2*r[t],s=this.pressure*Math.exp(-4*(a-this.y)**2);i[t]+=n*(400*o+165*(s-r[t])-7.5*i[t]),e+=Math.abs(i[t])+Math.abs(r[t])}for(let e=0;e<32;e++)r[e]+=n*i[e];if(!this.target&&e<.002&&this.pressure<.001){this.reset();break}}}};function it(e,t,n){let r=n/100,i=t,a=Math.sin(i),o=Math.cos(i);switch(e){case 1:return[a*.56*r,Math.sin(i*2)*.13*r,1+.065*r*o];case 2:return[a*.12*r,.08*o*r,1+.19*r*o];case 3:return[a*.34*r,o*.32*r,1+.09*r*Math.sin(2*i)];case 4:return[.43*r*a,.17*r*Math.cos(i*2),1+.18*r*Math.sin(i-.48)];case 5:return[.89*r*a,.21*r*Math.sin(i*2+.3),1+.28*r*Math.cos(2*i)];case 6:return[.27*r*Math.sin(i*2),.43*r*o,1+.15*r*a];default:return[0,0,1]}}function at(e,t,n,r){return e||(t||n<=4||r<=4?1:n>=12&&r>=8?3:2)}async function ot(e,t,n,r,i,a,c,l=1.9){let u=e.xr,d=new o,f=new m(new k(.068,.075,56).rotateX(-Math.PI/2),new s({color:0xffd279,side:2})),h=i.querySelector(`output`),g,_=!1,v=!1,y=0,b=i.querySelector(`#reposition`),x=i.querySelector(`#room-size`),S=i.querySelector(`#room-turn`);function C(){_=!1,d.visible=!1,f.visible=!1,h.textContent=`Move slowly over a desk to find a flat surface.`,b.hidden=!0}function w(){if(!v){if(v=!0,r.removeEventListener(`select`,T),r.removeEventListener(`end`,w),r.visibilityState!==`hidden`)try{g?.cancel()}catch{}e.setAnimationLoop(null),u.enabled=!1,b.onclick=null,t.remove(d,f),t.add(n),n.position.set(0,0,0),f.geometry.dispose(),f.material.dispose(),c()}}function T(){if(_||!f.visible)return;d.position.copy(f.position);let e=u.getCamera().position;y=Math.atan2(e.x-f.position.x,e.z-f.position.z),_=!0,d.visible=!0,f.visible=!1,b.hidden=!1,h.textContent=`Placed on your desk`}try{u.enabled=!0,u.setReferenceSpaceType(`local`),await u.setSession(r),r.addEventListener(`end`,w);let i=await r.requestReferenceSpace(`viewer`);if(g=await r.requestHitTestSource?.({space:i}),!g||v)throw Error(`Surface tracking unavailable`);d.add(n),t.add(d,f),n.position.set(0,l,10),C(),b.onclick=C,r.addEventListener(`select`,T),e.setAnimationLoop((e,t)=>{let n=u.getReferenceSpace();if(!_&&n&&g&&t){let e=t.getHitTestResults(g)[0]?.getPose(n),r=!!e&&e.transform.matrix[5]>.9;f.visible!==r&&(h.textContent=r?`Tap to place the sculpture.`:`Point at a clear, flat surface.`),f.visible=r,e&&r&&f.position.setFromMatrixPosition(new p().fromArray(e.transform.matrix))}d.scale.setScalar(.044*x.valueAsNumber/100),d.rotation.y=y+S.valueAsNumber*Math.PI/180,a(e)})}catch(e){throw await r.end().catch(()=>{}),w(),e}}var $=e=>document.getElementById(e);function st(e){let t=$(`room-dialog`),n=$(`room`),r=$(`stage`),i=$(`room-video`),a=$(`room-info`),o=$(`room-status`),s=$(`room-size`),c=$(`room-turn`),l=$(`xr-start`),u=$(`camera-start`),d,f,p=0,m=-1,h=0,g=0,_=new AbortController;function v(){p++,d=void 0,f?.getTracks().forEach(e=>e.stop()),f=void 0,i.srcObject=null,e.cameraOverlay(!1),n.hidden=!0,i.hidden=!0,document.body.classList.remove(`placing`),r.style.removeProperty(`transform`),u.disabled=l.disabled=!1,m=-1,h=g=0}function y(){d?d.end().catch(v):(f||!n.hidden)&&v()}function b(e){t.close(),n.hidden=!1,i.hidden=!e,$(`reposition`).hidden=!0,document.body.classList.add(`placing`),s.value=e?`70`:`100`,c.value=`0`,o.textContent=e?`Camera preview · Drag to position`:`Looking for your desk…`}$(`place`).onclick=async()=>{$(`effects-dialog`).close(),a.textContent=``,t.showModal(),l.hidden=!0;let e=await navigator.xr?.isSessionSupported(`immersive-ar`).catch(()=>!1);l.hidden=!e,$(`room-help`).textContent=e?`Scan a flat surface, then tap to place your design. You can also position it manually in the camera preview.`:`This browser has no tracked AR. Use the camera preview to drag your design into position, or try a WebXR phone for desk tracking.`};function x(e){v(),t.open||t.showModal(),a.textContent=e}l.onclick=async()=>{l.disabled=u.disabled=!0;try{if(d=await navigator.xr.requestSession(`immersive-ar`,{requiredFeatures:[`hit-test`],optionalFeatures:[`dom-overlay`],domOverlay:{root:n}}),!t.open){y(),v();return}b(!1),await e.place(d,n,v)}catch{x(`Could not start surface tracking. Allow AR access or use the camera preview.`)}},u.onclick=async()=>{let n=++p;u.disabled=l.disabled=!0,a.textContent=`Waiting for camera access…`;try{let r=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:`environment`}},audio:!1});if(n!==p||!t.open){r.getTracks().forEach(e=>e.stop());return}if(f=r,i.srcObject=r,await i.play(),n!==p||!t.open){v();return}f.getVideoTracks()[0].onended=v,b(!0),e.cameraOverlay(!0),S()}catch{n===p&&x(`Camera unavailable. Allow camera access and retry on a supported device.`)}},t.onclose=()=>{n.hidden&&v()};function S(){f&&(r.style.transform=`translate(`+h+`px,`+g+`px) scale(`+s.valueAsNumber/100+`)`,e.cameraOverlay(!0,c.valueAsNumber*Math.PI/180))}return s.oninput=c.oninput=S,n.onpointerdown=e=>{f&&e.target===n&&(m=e.pointerId,n.setPointerCapture(m),h=e.clientX-innerWidth/2,g=e.clientY-innerHeight/2,S())},n.onpointermove=e=>{e.pointerId===m&&(h=e.clientX-innerWidth/2,g=e.clientY-innerHeight/2,S())},n.onlostpointercapture=()=>{m=-1},n.addEventListener(`beforexrselect`,e=>{e.target!==n&&e.preventDefault()}),$(`room-exit`).onclick=y,window.addEventListener(`pagehide`,y,{signal:_.signal}),{exit:y,dispose(){_.abort(),y()}}}var ct=`
varying vec3 pos,N,local;
varying vec2 st;
uniform float phase,beat;
#ifdef INK
uniform float elastic,springs[32];
uniform vec2 cursor;
#endif
void main(){
  st=uv;local=position;
  vec3 p=position;
  #ifdef INK
    vec3 dest=instanceMatrix[3].xyz;
    vec3 seed=instanceMatrix[0].xyz;
    float drift=smoothstep(.04,.91,.5-.5*cos(phase+seed.x*.65));
    float turn=seed.y*6.283+phase*2.;
    vec3 swirl=vec3(sin(turn)*2.38,cos(turn+seed.x)*1.86,seed.z*2.-1.);
    float size=.016+seed.x*.031;
    p=p*size*(1.+.38*beat)+mix(dest,swirl,drift);
    p.z+=.065*sin(phase*3.+dest.x*3.);
    vec3 at=(modelMatrix*vec4(p,1.)).xyz;
    vec2 delta=at.xy-cursor;
    float band=clamp((at.y/5.+.5)*31.,0.,30.99);
    int k=int(band);
    float force=mix(springs[k],springs[k+1],fract(band))*elastic;
    p+=vec3(delta*1.25+seed.xy-.5,seed.z)*mat3(modelMatrix)*force*exp(-dot(delta,delta));
    local=p;
  #endif
  #ifdef STREAM
    float t=fract(instanceMatrix[3].x+phase*4.);
    p=p*.016+vec3(instanceMatrix[3].y*(.2+t),-t*t*1.36,instanceMatrix[3].z*t);
  #endif
  pos=(modelMatrix*vec4(p,1.)).xyz;
  N=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,lt=`
varying vec3 pos,N,local;
varying vec2 st;
uniform sampler2D legend;
uniform vec3 base,paint;
uniform float gloss,style,phase,beat;
`+$e+`
void main(){
  vec3 n=normalize(N),V=normalize(cameraPosition-pos);
  vec3 pigment=mix(base,paint,clamp(.46+local.y*.32,0.,1.));
  float nv=clamp(dot(n,V),0.,1.);
  vec3 ray=reflect(-V,n);
  float opacity=1.;
  vec3 color;
  #ifdef GLASS
    vec3 bent=refract(-V,n,1./1.52);
    vec3 farSide=normalize(n-2.*dot(n,bent)*bent);
    vec3 through=refract(bent,-farSide,1.52);
    float edge=pow(1.-nv,2.6);
    vec3 lights=studio(ray,.084*gloss);
    vec3 inner=studio(through,.13*gloss);
    #ifdef ORB
      lights=studio(normalize(ray-vec3(.0,.42,.0)),.094*gloss);
      lights*=.2+.8*smoothstep(.15,.42,abs(local.y)/1.82);
    #endif
    vec3 scatter=vec3(.18,.31,.51)*edge;
    #ifdef ORB
      float band=pow(max(0.,dot(reflect(bent,farSide),normalize(vec3(.37,-.89,.2)))),12.);
      scatter+=vec3(.38,.67,1.3)*band;
      scatter+=.22*pow(1.-abs(2.*nv-1.),9.)*vec3(.18,.37,.65);
    #endif
    color=lights*(.22+edge)+inner*.13*(.48+pigment)+scatter+.08*pigment;
    opacity=clamp(.095+.66*edge+.19*length(scatter)+.23*length(lights),.09,.97);
  #else
    float rough=.21;
    vec3 metal=vec3(1.,.608,.19);
    if(style==0.||style==3.||style>=9.)metal=.07+pigment;
    if(style==7.)metal=vec3(.99,.45,.27);
    if(style==2. || style==8. || style==6.)metal=vec3(.76,.82,.93);
    metal*=mix(vec3(1.),pigment+.4,.19);
    #ifdef ORB
      metal=mix(vec3(.91,.67,.31),pigment,.25);
    #endif
    float ao=1.;
    #ifdef ORB
      n=normalize(n+vec3(.065*sin(local.x*2.),.18*local.y,0.));
    #endif
    #if defined(COIN) || defined(BAND)
      vec2 uv=st;
      float strength=1.;
      float relief=0.;
      #ifdef COIN
        float radius=length(local.xy)/1.83;
        float theta=atan(local.y,local.x+.00001);
        uv=local.xy/3.66+.5;
        if(local.z<0.)uv.x=1.-uv.x;
        strength=smoothstep(.11,.14,abs(local.z));
        float dotRing=length(vec2(radius-.876,fract(theta*14.0056+.5)*.064-.032));
        relief+=1.-smoothstep(.008,.016,dotRing);
        relief+=1.-smoothstep(.003,.011,abs(radius-.817));
        relief+=1.-smoothstep(.004,.013,abs(radius-.928));
        float weave=cos(91.*radius+2.4*sin(theta*14.))*.5+.5;
        relief+=.16*weave*smoothstep(.51,.8,radius)*(1.-smoothstep(.79,.84,radius));
        float ridges=sin(theta*168.);
        n=normalize(n+vec3(-sin(theta),cos(theta),0.)*ridges*.41*(1.-strength));
        ao*=mix(.61+.2*ridges,1.,strength);
      #else
        uv=vec2((st.x-.5)*3.25+.5,st.y);
      #endif
      float mark=texture2D(legend,clamp(uv,vec2(.0),vec2(1.))).r;
      // Differentiate the text in texture space for subpixel bevels.
      vec2 dx=vec2(.006,0.),dy=dx.yx;
      float mx=textureLod(legend,uv+dx,2.).r-textureLod(legend,uv-dx,2.).r;
      float my=textureLod(legend,uv+dy,2.).r-textureLod(legend,uv-dy,2.).r;
      relief*=strength;
      vec3 a=dFdx(pos),b=dFdy(pos);
      vec3 x=cross(b,n),y=cross(n,a);
      float det=dot(a,x);
      float reliefScale=.016;
      vec2 bevel=vec2(mx,my)*.011*strength;
      #ifdef COIN
        ao*=1.-.66*mark*strength;
        n=normalize(n+vec3(.032*local.x,.075*local.y,0.));
      #endif
      #ifdef BAND
        bevel*=.23;
        ao*=1.-.974*mark;
      #endif
      n=normalize(n-sign(det)*((dFdx(relief)*reliefScale+dot(bevel,dFdx(uv))/.012)*x+(dFdy(relief)*reliefScale+dot(bevel,dFdy(uv))/.012)*y)/max(1.e-9,abs(det)));
      ao*=.97;
      rough=.245-.125*mark+.055*noise3(local*94.);
    #endif
    #ifdef SAND
      float grain=noise3(local*114.);
      metal=vec3(1.,.5,.095)*(.95+grain);
      rough=.47+grain*.28;
      ao=.88+grain*.45;
    #endif
    #ifdef INK
      metal=.02+pigment*.76;
      rough=.14;
    #endif
    rough=clamp(rough*gloss,.05,.82);
    ray=reflect(-V,n);
    vec3 shine=studio(ray,rough)+stripLight(ray,rough);
    color=metal*(shine+.094)+lamp(V,n,light,power,metal,1.,rough);
    color+=lamp(V,n,normalize(vec3(.8,.1,.42)),tint*.62,metal,1.,rough);
    #ifdef SAND
      color+=metal*(.44+.24*dot(n,light));
    #endif
    #ifdef INK
      color=color*.66+pigment*(.29+.49*pow(1.-nv,2.));
    #endif
    color*=ao;
    #ifdef BAND
      color=mix(color,vec3(.026,.009,.003),mark*.97);
    #endif
  #endif
  gl_FragColor=vec4(film(color*(1.+beat*.4)),opacity);
  #include <colorspace_fragment>
}`;function ut(e,t,n=!1){let r=document.createElement(`canvas`);r.width=1024,r.height=n?160:1024;let i=r.getContext(`2d`);if(i.fillStyle=`black`,i.fillRect(0,0,1024,r.height),i.fillStyle=`white`,i.textAlign=`center`,i.textBaseline=`middle`,n)i.font=`bold 117px Georgia,serif`,i.fillText(e,512,89,944);else{i.font=`bold 389px Georgia,serif`,i.fillText(e,512,t?464:537,652),t&&(i.font=`bold 75px Georgia,serif`,i.fillText(t,512,726,495));for(let e of[233,791])i.beginPath(),i.moveTo(e,680),i.lineTo(e+14,712),i.lineTo(e,744),i.lineTo(e-14,712),i.fill();i.fillRect(358,245,308,4),i.fillRect(498,233,28,28)}let a=new M(r);return a.anisotropy=4,a}function dt(e,t){let n=document.createElement(`canvas`);n.width=720,n.height=260;let r=n.getContext(`2d`);r.font=`900 212px Arial,sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,360,142,683);let a=r.getImageData(0,0,n.width,n.height).data,o=[],s=720,c=0,l=260,u=0;for(let e=0;e<a.length;e+=4)if(a[e+3]>100){let t=e/4%720,n=Math.floor(e/2880);s=Math.min(s,t),c=Math.max(c,t),l=Math.min(l,n),u=Math.max(u,n),o.push(e/4)}let d=Math.min(4.1/Math.max(1,c-s),2.07/Math.max(1,u-l)),f=new i(new A(1,8,6),t,3400);f.frustumCulled=!1;let m=new p,h=23987,g=()=>((h=Math.imul(h,1664525)+0x3c6ef35f|0)>>>0)/4294967296;for(let e=0;e<f.count;e++){let t=o[Math.floor(g()*o.length)]??93600;m.setPosition((t%720-(s+c)/2)*d,((u+l)/2-Math.floor(t/720))*d,(g()-.5)*.139),m.elements[0]=g(),m.elements[1]=g(),m.elements[2]=g(),f.setMatrixAt(e,m)}return f}function ft(e){let t=new o;t.position.set(0,.13,-10);let n=``,a,s,c=new Map;function l(t=``){let n=c.get(t);if(n)return n;let r=t.includes(`GLASS`),i=Object.fromEntries(t.split(` `).filter(Boolean).map(e=>[e,1]));return n=new P({uniforms:{...e,legend:{value:s}},defines:i,vertexShader:ct,fragmentShader:lt,transparent:r,depthWrite:!r}),c.set(t,n),n}function u(){t.traverse(e=>{e instanceof m&&e.geometry.dispose(),e instanceof i&&e.dispose()}),t.clear(),c.forEach(e=>e.dispose()),c.clear(),s?.dispose(),s=void 0,a=void 0}function d(e,n=``,r=t){let i=new m(e,l(n));return r.add(i),i}function f(e){s=ut(e,``,!0);let n=new o;t.add(n);for(let e of[-1,1]){d(new x(1.23,1.23,.17,96)).position.y=1.68*e,d(new x(1.17,1.17,.25,128,1,!0).rotateY(Math.PI),e<0?`BAND`:``).position.y=1.87*e,d(new x(1.17,1.17,.04,96)).position.y=1.977*e;for(let t of[1.55,1.77,2]){let n=d(new w(1.18,.04,12,112));n.rotation.x=Math.PI/2,n.position.y=t*e}}for(let e=0;e<3;e++){let t=e*Math.PI*2/3+Math.PI,n=1.09*Math.sin(t),r=1.09*Math.cos(t);d(new x(.042,.042,3.22,18)).position.set(n,0,r);for(let e of[-1.41,-1.31,1.31,1.41])d(new A(.085,18,10)).position.set(n,e,r)}let c=e=>.038+.93*(Math.abs(e)/1.51)**1.46,u=Array.from({length:97},(e,t)=>{let n=1.51*(t/48-1);return new O(c(n),n)});d(new oe(u,96),`GLASS`,n);let f=e=>.038**2*e+.07068*e**2.46/2.46+.93**2*e**3.92/3.92;function m(e){let t=0,n=1;for(let r=0;r<13;r++){let r=(t+n)*.5;f(r)<e*f(1)?t=r:n=r}return .755*(t+n)}function h(e){let t=new oe(Array.from({length:27},(e,t)=>new O(.5,t/26)),64),r=d(t,`SAND`,n);t.attributes.position instanceof T&&t.attributes.position.setUsage(ae);let i=t.attributes.position;return n=>{r.visible=n>.001;let a=e?m(n):-m(1-n),o=e?0:-1.51;for(let e=0;e<=64;e++)for(let t=0;t<27;t++){let n=o+(a-o)*Math.max(0,Math.min(1,(t-1)/24)),r=t===0||t===26?0:c(n)*.952,s=Math.PI*e/32;i.setXYZ(e*27+t,r*Math.sin(s),n,r*Math.cos(s))}i.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere()}}let g=h(!0),_=h(!1),v=new i(new re(1),l(`SAND STREAM`),126);for(let e=0;e<v.count;e++)v.setMatrixAt(e,new p().makeTranslation(e/v.count,.023*Math.cos(e*7),.024*Math.sin(e*2)));v.frustumCulled=!1,n.add(v),a=e=>{let t=r.euclideanModulo(e/(Math.PI*2),1),i=Math.min(1,t/.87);g(.82*(1-i)),_(.82*i),v.visible=i>.002&&i<.998,n.rotation.z=Math.PI*r.smootherstep(t,.87,1)}}return{root:t,dispose:u,pose(e,r,i,o,c){let p=ge[e.form],m=JSON.stringify([p,e.label,e.date]);if(n!==m){if(u(),n=m,p===`Crystal`)d(new A(1.82,112,80),`GLASS ORB`),d(ue(e.label&&ce(e.label)?e.label:`Aura`),`ORB`).scale.setScalar(.57);else if(p===`Coin`){s=ut(e.label||`A`,e.date||`MMXXVI`),d(new x(1.83,1.83,.31,256).rotateX(Math.PI/2),`COIN`);for(let e of[-.144,.144])d(new w(1.783,.049,14,160)).position.z=e}else p===`Ink`?t.add(dt(e.label||`Ink`,l(`INK`))):f(e.label||`Tempus`)}let h=e.auto?Math.sin(r):0;t.rotation.set(o+h*.033,i+h*(p===`Coin`?.37:.14),0),t.scale.setScalar(c),a?.(r)}}}var pt=se({studio:()=>ht}),mt=r.clamp;function ht(n,r){let a=n.getContext(`webgl2`,{antialias:!0,alpha:!0});if(!a)throw Error(`WebGL 2 is unavailable. Enable graphics acceleration and reload.`);let s=new e({canvas:n,context:a,antialias:!0,alpha:!0}),c=new ee,l=new o,u=new te(52,1,.015,100),d=!1,f=!1,p=0;c.add(l);let h=new N,g=new m(new y(2,2),new P({uniforms:{tint:{value:new N},power:{value:0}},depthWrite:!1,transparent:!0,vertexShader:`varying vec2 v; void main(){v=position.xy; gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float power;
      void main(){
        float spot=pow(max(0.,1.-dot(v,v)),2.);
        gl_FragColor=vec4(tint,power*spot);
      }`}));g.frustumCulled=!1,g.renderOrder=-3;let v=le();v.renderOrder=-2,c.add(g,v);let b=new te(34,1,.1,100),x=Qe(),S=new rt,C=Se(),w=nt(x,S,C),T=We(w.standard),E=ft(w.standard.uniforms);l.add(T.root,E.root);let D=0,O=1,k=!1,A=at(0,matchMedia(`(pointer:coarse)`).matches,navigator.hardwareConcurrency||4,navigator.deviceMemory??6),j=A,M=0,re=new t(0,0,-10),ie=6,ae=new xe(3.25,.083,1.75,3,.041),{position:F,normal:oe}=ae.attributes;for(let e=0;e<F.count;e++){let t=F.getX(e),n=F.getZ(e),r=oe.getX(e),i=oe.getZ(e),a=Math.hypot(r,i),o=a?r/a:Math.sign(t)*.707,s=a?i/a:Math.sign(n)*.707;F.setX(e,t+.19*(o-Math.sign(t))),F.setZ(e,n+.19*(s-Math.sign(n)))}let se=w.standard,ge=w.photo;ge.side=2;let I=new m(new _,se),ye=``,L=!1,R=1;function z(e,t=!1){I.geometry.userData.texture?.dispose(),I.geometry.dispose(),I.geometry=e,I.material=t?ge:se,R=Math.max(.01,e.boundingBox.max.y-e.boundingBox.min.y),L=t,ye=t?``:r.name}I.layers.enable(1),l.add(I);let B=new i(ae,se,60);B.frustumCulled=!1,B.layers.enable(1),l.add(B);let V=new ne,H=new m(new y(1,1),new P({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.13,.1,.075,.22*exp(-dot(v,v)*19.)+.16*exp(-dot(v,v)*56.));}`}));c.add(H);let U=!1,W=r.yaw,G=r.pitch,Ce=r.zoom,Ee=0,De=0,K=!0;x.ready.then(()=>{K=!0});let q=!1,Oe=!1,J=()=>0;function Y(){if(q||d)return;O=D||j;let e=Math.sqrt((O===1?95e4:O===2?23e5:5e6)/Math.max(1,n.clientWidth*n.clientHeight));s.setPixelRatio(Math.min(devicePixelRatio,O===1?1:2,e)),s.setSize(n.clientWidth,n.clientHeight,!1),K=!0}let ke=new ResizeObserver(Y);ke.observe(n),Y();function Ae(e){Ee=requestAnimationFrame(Ae);let t=mt((e-De)/1e3,0,.05);if(De=e,d||q||U&&!K)return;if(!U&&S.active&&(S.advance(t,k),K=!0),r.playing&&!U)!D&&j>1&&!document.hidden&&(M=t>.028?M+1:Math.max(0,M-2),M>=24&&(j--,M=0,Y())),r.phase+=t*r.speed,!r.auto||Oe&&!r.fold.repeat||r.name||L||pe(r.form)||ve(r)||(r.yaw+=t*.23*r.speed);else if(!K&&Math.abs(W-r.yaw)+Math.abs(G-r.pitch)+Math.abs(Ce-r.zoom)<1e-4)return;if(U){X(n.clientWidth,n.clientHeight,!1),K=!1;return}K=!1;let i=1-Math.exp(-14*t);W+=(r.yaw-W)*i,G+=(r.pitch-G)*i,Ce+=(r.zoom-Ce)*i,X(n.clientWidth,n.clientHeight,!1)}function je(){C.update(!L&&!r.name&&fe(r.form)?.name===`Fold`?r.fold:void 0,()=>{K=!0})}function X(e,t,i,a=r.phase,o=W,l=J(),m=!1,_=0,y=0){if(!e||!t)return;(d||f)&&(m=!0,o+=p),r.name&&r.name!==ye&&ce(r.name)&&z(ue(r.name));let C=L||!!(r.name&&ye===r.name);I.visible=C,je();let D=C?void 0:fe(r.form),ee=D?.name===`Jelly`;T.floor.visible=ee&&!m,E.root.visible=!!D&&de(r.form),T.root.visible=!!D&&!E.root.visible,B.visible=!C&&!D;let[te,k]=_e(r,L),ne=L?ge:se,A=ne.uniforms;A.paint.value.set(te),A.base.value.set(k),A.style.value=r.material,A.orb.value=0,A.gloss.value=r.gloss/100;let j=!L&&me(r);A.elastic.value=j?0:r.elastic/100,A.cursor.value.set(S.x,S.y),A.exposure.value=r.exposure/100,A.photoMap.value=L?I.geometry.userData.texture:null,A.phase.value=j&&D?.name!==`Crown`?0:a,A.height.value=R,A.bend.value=j?0:r.twist/115,A.beat.value=l,A.dark.value=Number(r.dark);let M=D?.name===`Rose`?2:0;if(!L&&ne.side!==M&&(ne.side=w.depth.side=M,ne.needsUpdate=w.depth.needsUpdate=!0),ne.transparent=r.material===1,ne.depthWrite=r.material!==1,c.background=m?null:h.set(r.dark?`#101117`:`#f4f3ef`),H.visible=!m&&!r.dark&&!ee,g.visible=r.dark&&!m,g.material.uniforms.tint.value.set(k).convertLinearToSRGB(),g.material.uniforms.power.value=(r.material===3?.35:.16)+.1*l,v.visible=!!r.sky&&!m,v.visible){let e=v.material.uniforms;e.phase.value=a,e.beat.value=l,e.color.value.set(te).convertLinearToSRGB(),e.sky.value=r.sky,e.scale.value=Math.max(.7,n.height/670),v.rotation.set(r.sky===2?1.06:.1,.15,a)}let N=j?1:1+l*.14,P=D?3.75:(r.layers-1)*r.spacing/100,ae=C?5.9:Math.max(5.8,P+2.25),F=e/t,[oe,le,pe]=it(r.camera,a,r.travel);ie=Math.max(ae/.9,(C?i?5.25:6:!i&&e>780?5.8:4.5)/F)*100/Ce,b.aspect=F,D&&F<.91&&r.camera&&(ie*=1.09),b.fov=2*Math.atan(ie/26)*180/Math.PI;let he=L?.19:1,be=ee?Math.tan(mt(G+le*.42,.1,1.24)):le*he;if(b.position.set(oe*he,be,1).normalize().multiplyScalar(13/pe).add(re),b.lookAt(re),_||y?b.setViewOffset(e,t,_,y,e,t):b.clearViewOffset(),b.updateProjectionMatrix(),E.root.visible)E.pose(r,a,o,G,N);else if(D){if(ee){let e=S.positions[mt(Math.round((S.y/5+.5)*31),0,31)],{radius:t,height:n,leanX:i,leanZ:s}=Te(r.jelly,a,A.elastic.value,e,l,o,S.x);A.gelBody.value.set(t,n,r.jelly.shape,A.elastic.value),A.gelLean.value.set(i,s),A.gelDetails.value.set(r.jelly.bubbles/100,r.jelly.density/100)}let e=ve(r)&&r.auto?Math.sin(a)*.16:0;A.orb.value=T.pose(D,r.form,a,o+e,G,N,r.auto,j)}if(C){I.position.set(0,.1,-10);let e=L?r.twist/2400:.35,t=L?r.auto?e*.1:0:.045;I.rotation.set(G+t*Math.cos(a),o+(r.auto?e*Math.sin(a):0),0),I.scale.set(N,N,L?r.layers/32:r.spacing/12*(.5+r.layers/64))}else if(!D){B.scale.setScalar(N),B.rotation.x=G,B.position.set(0,.12,-10),B.count=r.layers,se.uniforms.last.value=r.layers-1;for(let e=0;e<r.layers;e++){let t=e/(r.layers-1)-.5,n=Math.sin(a+t*6.28),i=1,s=1,c=0,u=0;switch(r.form){case 1:i=s=.78+.23*Math.sin(t*15-a);break;case 2:i=s=.61,c=.87*Math.cos(t*8+a),u=.87*Math.sin(t*8+a);break;case 3:i=s=.15+.91*Math.cos(t*Math.PI);break;case 4:c=.72*n,i=.78,s=.55}V.position.set(c*Math.cos(o)+u*Math.sin(o),t*P,u*Math.cos(o)-c*Math.sin(o)),V.scale.set(i,1,s),V.rotation.y=o+t*r.twist*Math.PI/180+(.14+.34*l)*n,V.updateMatrix(),B.setMatrixAt(e,V.matrix)}B.instanceMatrix.needsUpdate=!0}let xe=C?-R/2-.46:D?-2.04:-P/2*Math.cos(G)-1.45*Math.abs(Math.sin(G))-.22;H.scale.set(r.name?7:5,.83,1),H.position.set(-.16*x.uniforms.light.value.x,xe,-10.25);let U=d?0:Math.min(O-1,2),Se=ee&&r.material===17;x.update(r.rig,L||Se?0:U,C?6:ae,_*.37,y*.37),!L&&!Se&&!E.root.visible?x.shadows(s,c,w.depth):x.uniforms.detail.value=0,s.render(c,d?u:b)}return Ae(performance.now()),{cameraOverlay(e,t=0){f=e,p=t,K=!0},place(e,t,i){d=!0;let a=0;return ot(s,c,l,e,t,e=>{a&&r.playing&&(r.phase+=mt((e-a)/1e3,0,.05)*r.speed),a=e,X(n.width,n.height,!1)},()=>{d=!1,Y(),i()},!L&&be(r)?-we:void 0)},editFold(e){Oe=e,K=!0},quality(){return{choice:D,auto:j}},setQuality(e){e||(j=A,M=0),D=e,Y()},interact(e,t,i,a){if(!r.elastic||d||f||L||U||q||me(r))return;let o=n.clientWidth,s=n.clientHeight,c=(e-.5)*ie*o/s,l=(.5-t)*ie;Math.abs(c)>2.8||Math.abs(l)>2.9?(k=!1,S.release()):(k=a,S.push(c,l,i))},release(){k=!1,S.release()},setAudio(e){J=e},usePhoto(e){z(e,!0),K=!0},clearPhoto(){L&&(I.geometry.userData.texture?.dispose(),I.geometry.dispose(),I.geometry=new _,L=!1,K=!0)},hasPhoto(){return L},refresh(){S.active&&(!r.elastic||me(r))&&(S.reset(),k=!1),K=!0},reset(){S.reset(),k=!1,W=r.yaw,G=r.pitch,Ce=r.zoom,K=!0},suspend(e){U=e,K=!0},snapshot(){return{...r,yaw:W,pitch:G}},async capture(e,t,i=!1){je(),await Promise.all([C.ready(),x.ready]);let a=n.clientWidth,o=n.clientHeight,c=s.getPixelRatio(),l=!!(e&&t);try{return e&&t?(s.setDrawingBufferSize(e,t,1),X(e,t,!0,r.phase,W,J(),i)):X(a,o,!1,r.phase,W,J(),i),new Promise((e,t)=>{n.toBlob(n=>n?e(n):t(Error(`PNG unavailable`)))})}finally{(l||i)&&(s.setDrawingBufferSize(a,o,c),X(a,o,!1))}},async progressive(e,t,i,a,o){je(),await Promise.all([C.ready(),x.ready]);let c=e||n.width,l=t||n.height,u=document.createElement(`canvas`);u.width=c,u.height=l;let d=u.getContext(`2d`),f=J();q=!0;let p=O;try{O=4,s.setDrawingBufferSize(c,l,1);for(let t=0;t<12;t++){a.throwIfAborted();let s=.55*Math.sqrt((t+.5)/12),u=t*2.39996323;X(c,l,!!e,r.phase,W,f,i,s*Math.cos(u),s*Math.sin(u)),i?(d.globalCompositeOperation=`lighter`,d.globalAlpha=(t===11?24:21)/255):d.globalAlpha=1/(t+1),d.drawImage(n,0,0),o(t+1),await new Promise(e=>setTimeout(e,0))}return await new Promise((e,t)=>u.toBlob(n=>n?e(n):t(Error(`PNG unavailable`))))}finally{u.width=1,O=p,q=!1,Y(),X(n.clientWidth,n.clientHeight,!1)}},async movie(e,t,i){je(),await Promise.all([C.ready(),x.ready]);let a={...r,yaw:W};q=!0;try{return s.setDrawingBufferSize(e,t,1),await i((r,i)=>{let o=he(a,r,L);return X(e,t,!0,o.phase,o.yaw,i),n})}finally{q=!1,Y(),X(n.clientWidth,n.clientHeight,!1)}},dispose(){cancelAnimationFrame(Ee),ke.disconnect(),C.dispose(),x.dispose(),w.depth.dispose(),T.dispose(),E.dispose(),B.dispose(),ae.dispose(),se.dispose();for(let e of[H,v,g])e.geometry.dispose(),e.material.dispose();I.geometry.userData.texture?.dispose(),I.geometry.dispose(),ge.dispose(),s.dispose()}}}export{U as a,st as i,pt as n,xe as o,ht as r,mt as t};