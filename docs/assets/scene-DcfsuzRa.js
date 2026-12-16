import{n as e}from"./rolldown-runtime-DRW34idl.js";import{t}from"./renderer-BdK-5AWi.js";import{An as n,H as r,J as i,L as a,Nn as o,P as s,Q as c,Qt as l,S as u,Tn as d,U as f,V as p,X as m,Z as h,_ as g,_n as _,a as v,ct as y,dt as b,en as x,g as S,gn as C,h as w,hn as T,i as E,jn as D,k as O,kn as k,ln as ee,lt as A,nn as j,ot as te,pn as M,r as N,s as ne,st as re,u as P,un as F,ut as ie,w as I,y as ae,z as L}from"./webgl-Db-EWAVY.js";import{i as oe,r as se,t as ce}from"./objects-v9xi--JO.js";import{C as le,N as ue,O as de,P as fe,S as pe,h as R,k as me,u as he,v as ge,w as _e}from"./preload-helper-CFMm-XO7.js";var z=new n;function B(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;z.copy(t),z[r]=0,z.normalize();let l=.5*o/(o+s),u=1-z.angleTo(e)/c;return Math.sign(z[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ve=class e extends N{constructor(e=1,t=1,r=1,i=2,a=.1){let o=i*2+1;if(a=Math.min(e/2,t/2,r/2,a),super(1,1,1,o,o,o),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:r,segments:i,radius:a},o===1)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let c=new n,l=new n,u=new n(e,t,r).divideScalar(2).subScalar(a),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,h=new n,g=.5/o;for(let n=0,i=0;n<d.length;n+=3,i+=2)switch(c.fromArray(d,n),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[n+0]=u.x*Math.sign(c.x)+l.x*a,d[n+1]=u.y*Math.sign(c.y)+l.y*a,d[n+2]=u.z*Math.sign(c.z)+l.z*a,f[n+0]=l.x,f[n+1]=l.y,f[n+2]=l.z,Math.floor(n/m)){case 0:h.set(1,0,0),p[i+0]=B(h,l,`z`,`y`,a,r),p[i+1]=1-B(h,l,`y`,`z`,a,t);break;case 1:h.set(-1,0,0),p[i+0]=1-B(h,l,`z`,`y`,a,r),p[i+1]=1-B(h,l,`y`,`z`,a,t);break;case 2:h.set(0,1,0),p[i+0]=1-B(h,l,`x`,`z`,a,e),p[i+1]=B(h,l,`z`,`x`,a,r);break;case 3:h.set(0,-1,0),p[i+0]=1-B(h,l,`x`,`z`,a,e),p[i+1]=1-B(h,l,`z`,`x`,a,r);break;case 4:h.set(0,0,1),p[i+0]=1-B(h,l,`x`,`y`,a,e),p[i+1]=1-B(h,l,`y`,`x`,a,t);break;case 5:h.set(0,0,-1),p[i+0]=B(h,l,`x`,`y`,a,e),p[i+1]=1-B(h,l,`y`,`x`,a,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},V=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`;function H(e){return e?e.split(`.`).map(e=>{let t=[];for(let n=0;n<e.length;n+=3){let r=V.indexOf(e[n])*4096+V.indexOf(e[n+1])*64+V.indexOf(e[n+2]);t.push([r>>9,r&511])}return t}):[]}function U(e){return e.map(e=>e.map(([e,t])=>{let n=(e<<9)+t;return V[n>>12]+V[n>>6&63]+V[n&63]}).join(``)).join(`.`)}function W(e,t,n,r,i,a,o=!0){let s=t.flat();if(!s.length)return;let c=s.map(e=>e[0]),l=s.map(e=>e[1]),u=o?Math.min(...c):0,d=o?Math.max(...c):511,f=o?Math.min(...l):0,p=o?Math.max(...l):255,m=Math.min(i/Math.max(55,d-u),a/Math.max(42,p-f));e.save(),e.translate(n+i/2,r+a/2),e.scale(m,m),e.translate(-(u+d)/2,-(f+p)/2),e.lineWidth=o?Math.max(4,11/m):4,e.lineCap=`round`,e.lineJoin=`round`;for(let n of t){e.beginPath(),e.moveTo(...n[0]);for(let t=1;t<n.length-1;t++){let[r,i]=n[t],[a,o]=n[t+1];e.quadraticCurveTo(r,i,(r+a)/2,(i+o)/2)}let[t,r]=n[n.length-1];e.lineTo(t+.01,r),e.stroke()}e.restore()}function ye(e){let t=document.querySelector(`#sign-dialog`),n=t.querySelector(`canvas`),r=n.getContext(`2d`),i=t.querySelector(`#undo-stroke`),a=t.querySelector(`output`),o=[],s=-1;function c(){r.clearRect(0,0,n.width,n.height),r.strokeStyle=`#412d1b`,W(r,o,0,0,n.width,n.height,!1),i.disabled=!o.length,a.textContent=U(o).length>1095?`Drawing full. Undo a stroke to make room.`:``}function l(e){let t=n.getBoundingClientRect();return[Math.max(0,Math.min(511,Math.round((e.clientX-t.left)/t.width*511))),Math.max(0,Math.min(255,Math.round((e.clientY-t.top)/t.height*255)))]}return n.onpointerdown=e=>{s!==-1||U(o).length>1096||(n.setPointerCapture(e.pointerId),s=e.pointerId,o.push([l(e)]),c())},n.onpointermove=e=>{if(e.pointerId!==s||U(o).length>1097)return;let t=l(e),n=o.at(-1),r=n.at(-1);Math.hypot(t[0]-r[0],t[1]-r[1])<2.7||(n.push(t),c())},n.onlostpointercapture=()=>{s=-1},i.onclick=()=>{o.pop(),c()},t.querySelector(`#clear-sign`).onclick=()=>{o=[],c()},t.querySelector(`#save-sign`).onclick=()=>{e(U(o)),t.close()},e=>{o=H(e),s=-1,c(),t.showModal()}}var G=[`700 200px "Cormorant Garamond",serif`,`750 200px "Manrope Variable",sans-serif`,`700 200px "Dancing Script",cursive`,`italic 700 200px "Cormorant Garamond",serif`];function K(e,t){let{width:n,height:r}=e.canvas;e.fillStyle=`#000`,e.fillRect(0,0,n,r),e.fillStyle=e.strokeStyle=`#f00`,e.lineJoin=`round`;function i(t,r,i,a,o,s){e.save(),e.font=r,e.letterSpacing=s+`px`;let c=e.measureText(t),l=c.actualBoundingBoxLeft+c.actualBoundingBoxRight,u=c.actualBoundingBoxAscent+c.actualBoundingBoxDescent,d=Math.min(a/Math.max(1,l),o/Math.max(1,u),5);e.translate(n/2,i),e.scale(d,d);let f=(c.actualBoundingBoxLeft-c.actualBoundingBoxRight)/2,p=(c.actualBoundingBoxAscent-c.actualBoundingBoxDescent)/2;e.lineWidth=2.4,e.strokeText(t,f,p),e.fillText(t,f,p),e.restore()}let a=!!(t.inscription&&t.caption),o=!!t.ornament;t.back&&(e.fillStyle=e.strokeStyle=`#0f0`,i(t.back,G[t.font],384,n-70,490,3),e.globalCompositeOperation=`lighter`,e.fillStyle=e.strokeStyle=`#f00`);let s=t.inscription||t.caption,c=!!t.signature;if(s&&i(s,G[t.font],c?a?193:242:a?275:384,n-84,c?a?208:260:a?320:t.gem?360:o?426:612,t.tracking*2),a&&i(t.caption,G[1],c?369:548,n*.76,c?72:101,23),c&&W(e,H(t.signature),55,s?430:174,n-110,s?172:420),e.globalCompositeOperation=`source-over`,!s&&!c||!o)return;function l(t,n,r){e.beginPath(),e.moveTo(t-r,n),e.lineTo(t,n-r*1.14),e.lineTo(t+r,n),e.lineTo(t,n+r*1.14),e.closePath(),e.fill()}if(t.ornament===1&&!t.gem)for(let t of[65,703]){l(n/2,t,23);for(let r of[-1,1])e.fillRect(n/2+r*49,t-4,r*332,8),l(n/2+r*411,t,10)}else if(t.ornament===2){e.lineWidth=10,e.beginPath(),e.roundRect(27,26,n-54,r-52,54),e.stroke();for(let t of[60,r-60])e.fillRect(106,t-3,n-212,6)}}function be(){let e={writing:{value:null},layoutInfo:{value:new D},ink:{value:new P},cut:{value:new k},stone:{value:new P},veinColor:{value:new P},jewels:{value:new D},pattern:{value:new n},blockShape:{value:new n(1,5,1)}},t,r=``,i=Promise.resolve();function a(n,a){let o=e;if(n&&(o.jewels.value.set(n.gem,n.setting,Number(!!n.back),n.gold/100),o.pattern.value.set(Math.sin(n.pattern*71)*12,Math.sin(n.pattern*19)*12,Math.sin(n.pattern*33)*12),o.stone.value.set(n.stone),o.veinColor.value.set(n.vein),o.blockShape.value.set(n.curl/100,n.edge,n.veins/100)),!n||!(n.inscription||n.caption||n.signature||n.gem||n.back)){o.layoutInfo.value.x=0;return}o.layoutInfo.value.set(n.size*.0092,n.elevation/100,n.relief,n.repeat),o.ink.value.set(n.metal===5?n.enamel:ge[n.metal][1]),o.cut.value.set(n.depth/100,n.metal);let s=JSON.stringify([n.inscription,n.caption,n.font,n.tracking,n.ornament,n.signature,n.gem,n.back]);if(s===r)return;if(r=s,!t){let e=document.createElement(`canvas`);e.width=1536,e.height=768,t=e.getContext(`2d`,{alpha:!1}),o.writing.value=new ne(e),o.writing.value.anisotropy=4}let c={...n};function l(){s===r&&t&&(K(t,c),o.writing.value.needsUpdate=!0)}l();let u=[[G[n.font],(n.inscription||n.caption)+n.back],[G[1],n.caption]].filter(([e,t])=>t&&!document.fonts.check(e,t));i=u.length?Promise.allSettled(u.map(([e,t])=>document.fonts.load(e,t))).then(()=>{s===r&&(l(),a())}):Promise.resolve()}return{uniforms:e,update:a,ready:()=>i,dispose(){r=``,e.writing.value?.dispose(),t=void 0}}}var xe=`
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
`,Se=0,Ce=1,q=new n,J=new p,we=new ie,Te=new n,Y=new C,Ee=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Oe,this.unassigned=new Oe,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new Z(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let r=e.geometry;if(r!==void 0){let i=r.attributes.position;if(i!==void 0)for(let r=0,a=i.count;r<a;r++){let a=new n;a.fromBufferAttribute(i,r).applyMatrix4(e.matrixWorld),t.push(a)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,q)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===Se){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new n,t=new n,r=[],i=[];for(let e=0;e<3;e++)r[e]=i[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let n=0,a=this.vertices.length;n<a;n++){let a=this.vertices[n],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),r[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),i[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:r,max:i}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,J.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){J.closestPointToPoint(n.point,!0,Te);let e=Te.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,we.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(we.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(we.distanceToPoint(l.point)<0){u.push(X.create(o,s,c),X.create(l,s,o),X.create(l,c,s),X.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(X.create(o,c,s),X.create(l,o,s),X.create(l,s,c),X.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===Se&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=Ce;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===Se&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=X.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},X=class e{constructor(){this.normal=new n,this.midpoint=new n,this.area=0,this.constant=0,this.outside=null,this.mark=Se,this.edge=null}static create(t,n,r){let i=new e,a=new De(t,i),o=new De(n,i),s=new De(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return Y.set(e.point,t.point,n.point),Y.getNormal(this.normal),Y.getMidpoint(this.midpoint),this.area=Y.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},De=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},Z=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},Oe=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},ke=class extends v{constructor(e=[]){super();let t=[],n=[],r=new Ee().setFromPoints(e).faces;for(let e=0;e<r.length;e++){let i=r[e],a=i.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(i.normal.x,i.normal.y,i.normal.z),a=a.next}while(a!==i.edge)}this.setAttribute(`position`,new O(t,3)),this.setAttribute(`normal`,new O(n,3))}};function Ae(e){let t=[new n(0,-1.55,0)];function r(e,r,i,a=0){for(let o=0;o<e;o++){let s=(o+a)*2*Math.PI/e;t.push(new n(r*Math.cos(s),i,r*Math.sin(s)))}}r(8,1.04,.98),r(8,1.61,.755,.5),r(16,2.04,.29),r(16,2.04,.18),r(8,1.25,-.57,.5);let i=new ke(t),{position:a,normal:o}=i.attributes,s=new n,c=new n,l=0;for(let t=0;t<a.count;t+=3){s.fromBufferAttribute(o,t);let n=s.dot(c.fromBufferAttribute(a,t)),r=new D(s.x,s.y,s.z,n);if(!e.some(e=>Math.abs(e.x-s.x)+Math.abs(e.y-s.y)+Math.abs(e.z-s.z)<1e-4)){if(l>=e.length)throw Error(`Too many planes in the brilliant cut`);e[l++].copy(r)}}return{geo:i,count:l}}function je(){let e=[],t=[],n=[],r=[3,4,5,5,6,7,8];for(let[i,a]of r.entries()){let o=i/(r.length-1);for(let r=0;r<a;r++){let s=e.length/3,c=r*2*Math.PI/a+i*2.39996,l=c*7.3+i,u=.17+o*1.84+.065*o*Math.sin(l);for(let r=0;r<=22;r++)for(let i=0;i<=30;i++){let d=Math.PI*(i/30-.5),f=Math.sin(d),p=1-Math.cos(d),m=r/22*(1-.32*p),h=m**7,g=c+f*((1.98-.44*o)*Math.PI/a)*(.58+.42*Math.sin(m*1.76))+(.33+.64*(1-o))*(1-m),_=.09*Math.sin(3*f+l)+.032*Math.sin(7*f+2*l),v=u*(.03+.63*m+.34*m*m*m)+(.095+.14*o)*m*f+(.025+.157*o)*h*(.6+.4*Math.cos(4*f+l))+.026*m*m*Math.sin(5*f+l),y=1.12-.86*o*o-.23*f*f+_-.12*f,b=-1.09+.16*o+Math.sin(m*(1.33+.42*o))*(y+1.09-.16*o)-h*(.03+.14*o)*(1+.32*Math.sin(5*f+l))+.08*m*Math.cos(l);if(e.push(v*Math.cos(g),v*Math.sin(g),b),t.push(i/30,m),r>0&&i>0){let e=s+r*31+i;n.push(e-30-2,e-1,e,e-30-2,e,e-30-1)}}}}let i=new v;return i.setAttribute(`position`,new O(e,3)),i.setAttribute(`uv`,new O(t,2)),i.setIndex(n),i.computeVertexNormals(),i}var Q=e=>le.findIndex(t=>t.name===e)+1,Me=class extends w{constructor(){super()}getPoint(e,t=new n){let r=e*2*Math.PI;return t.set(Math.sin(r)+2*Math.sin(2*r),Math.cos(r)-2*Math.cos(2*r),-1.04*Math.sin(3*r)).multiplyScalar(.55)}},Ne=[.39,.14,.24,.46,.18,.31,.12,.42,.2],Pe=new m;function Fe(e,t,n){e.setMatrixAt(0,Pe.makeScale(1.08,1.08,1.08)),Ne.forEach((r,i)=>{let a=2*Math.PI*i/Ne.length+t,o=1.72+.055*Math.sin(t*2+i*3),s=.4*Math.sin(a*2+t)+.12*Math.sin(i+t),c=n?r:r*(1+.06*Math.cos(t*2+i));e.setMatrixAt(i+1,Pe.makeScale(c,c,c).setPosition(o*Math.cos(a),o*Math.sin(a),s))}),e.instanceMatrix.needsUpdate=!0}function Ie(e){let t=new s;t.position.set(0,.13,-10);let n=new M(1.74,144,96),r,i,o,c,l,u=new h(n,e);return u.layers.enable(1),t.add(u),{root:t,pose(s,d,f,p,m,h,g,v){let y=s.name;if(u.visible=y!==`Drift`,y===`Drift`)o||(o=new a(new M(1,56,36),e,Ne.length+1),o.instanceMatrix.setUsage(I),o.layers.enable(1),o.frustumCulled=!1,t.add(o)),Fe(o,f,v);else if(y===`Halo`)u.geometry=r??=new T(1.34,.53,72,208);else if(y===`Knot`)u.geometry=i??=new _(new Me,336,.355,48,!0);else if(y===`Crown`){if(!c){let t=Ae(e.uniforms.planes.value);c=t.geo,e.uniforms.planeCount.value=t.count}u.geometry=c}else y===`Rose`?u.geometry=l??=je():u.geometry=n;o&&(o.visible=!u.visible);let b=g&&fe(d);return t.rotation.set(m+(b?.14*Math.sin(f):0),p+(b?.31*Math.sin(f):0),b?.27*Math.cos(f):0),t.scale.setScalar(h),Q(y)},dispose(){n.dispose(),r?.dispose(),i?.dispose(),c?.dispose(),l?.dispose(),o?.geometry.dispose(),o?.dispose()}}}var Le=`
vec2 dewSection(float h){
  return vec2(.21*h*h*sin(phase),1.44*(1.-.43*h+.035*sin(phase*2.+5.*h)));
}
vec3 dewPosition(vec3 d){
  vec2 section=dewSection(d.y);
  return vec3(d.x*section.y+section.x,1.94*d.y,d.z*section.y);
}`,Re=`
${Le}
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
`,ze=`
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

${Le}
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
`;function Be(e){let t=[],n=0;for(let r=0;r<=8;r++){let i=384>>r,a=Math.max(1,192>>r),o=n+i*a;t.push({width:i,height:a,data:e.subarray(n,o)}),n=o}if(n!==e.length)throw Error(`Invalid studio lighting data`);let i=t[0],a=new ae(i.data,i.width,i.height,l);return a.mipmaps=t,a.wrapS=x,a.minFilter=f,a.magFilter=r,a.needsUpdate=!0,a}function Ve(){let e=new Uint8Array(64**3),t=87437;for(let n=0;n<e.length;n++)t=Math.imul(1664525,t)+0x3c6ef35f>>>0,e[n]=t>>>24;let n=new g(e,64,64,64);return n.format=l,n.wrapS=n.wrapT=n.wrapR=x,n.minFilter=f,n.magFilter=r,n.generateMipmaps=!0,n.needsUpdate=!0,n}var He=new URL(`studio-C5lxxb24.bin`,import.meta.url).href,Ue=[{key:[-.68,1,.64],color:[3.9,3.7,3.45],tint:[.92,.97,1.12]},{key:[.94,.65,.35],color:[5.6,3.3,1.8],tint:[1.24,.87,.68]},{key:[-.9,.51,.22],color:[2.25,3.7,6.2],tint:[.73,.95,1.42]},{key:[.25,.86,-.55],color:[5.2,5.8,6],tint:[.87,.9,1.25]}];function We(){let e=new y(-4,4,4,-4,.1,44);e.layers.set(1);let t=new n(0,0,-10),r,i={light:{value:new n},power:{value:new n},tint:{value:new n},sunMatrix:{value:new m},shadowMapDepth:{value:null},probe:{value:null},hasProbe:{value:!1},noiseMap:{value:Ve()},detail:{value:0},shadowStep:{value:0},exposure:{value:1}},a=!1;return{uniforms:i,ready:fetch(He).then(async e=>{if(!e.ok)throw Error(e.statusText);let t=new Uint8Array(await e.arrayBuffer());a||(i.probe.value=Be(t),i.hasProbe.value=!0)}).catch(e=>console.warn(`Using fallback studio lighting`,e)),update(n,a,s,c=0,l=0){let{key:f,color:p,tint:m}=Ue[n],h=i.light.value.fromArray(f);h.x+=c,h.z+=l,h.normalize(),i.power.value.fromArray(p),i.tint.value.fromArray(m),i.detail.value=a;let g=a>=2?2048:1024;if(a===0){i.shadowMapDepth.value=null,r?.dispose(),r=void 0;return}r&&r.width===g||(r?.dispose(),r=new o(g,g,{depthTexture:new u(g,g,d)}));let _=Math.max(3.45,s*.59);e.left=e.bottom=-_,e.top=e.right=_,e.position.copy(h).multiplyScalar(20).add(t),e.lookAt(t),e.updateMatrixWorld(),e.updateProjectionMatrix(),i.sunMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.shadowMapDepth.value=r.depthTexture,i.shadowStep.value=1/g},shadows(t,n,i){if(!r)return;let a=t.getRenderTarget();n.overrideMaterial=i;try{t.setRenderTarget(r),t.render(n,e)}finally{n.overrideMaterial=null,t.setRenderTarget(a)}},dispose(){a=!0,r?.dispose(),i.probe.value?.dispose(),i.noiseMap.value.dispose()}}}var Ge=`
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
`,Ke=`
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
${Re}
vec3 surface(vec3 p){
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
    if(orb!=MERCURY)layer=clamp(.5+p.y/4.,0.,1.);
    // Differentiate the deformed surface along its two tangents, including touch.
    n=normalize(cross(surface(p+u*.003)-point,surface(p+v*.003)-point));
  }else{
    vec2 delta=point.xy-cursor;
    n.xy-=pressure(point)*exp(-2.*delta.x*delta.x)*delta*1.6;
    if(style==6.)n.xy+=.16*vec2(sin(point.x*2.1+point.y*1.5+phase),cos(point.x*2.-phase+point.y*2.));
  }
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`,qe=`
varying vec3 n,point,local;
varying float cap,layer;
varying vec2 photoUV;
uniform vec3 paint,base;
uniform float style,phase,beat,dark,orb,gloss;
uniform sampler2D photoMap;
`+Ge+xe+`
const float FOLD=${Q(`Fold`)}.;
// Continuous stone grain anchored in object space.
float grain(vec3 p){
  return sin(p.x+sin(p.y))*cos(p.y+sin(p.z))*sin(p.z+cos(p.x));
}
${ze}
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
  rough=clamp(rough*gloss,.045,.9);
  float nv=clamp(dot(N,V),0.,1.);
  vec3 R=reflect(-V,N);
  float occlusion=mix(1.-.61*smoothstep(.4,.95,N.y),1.,cap);
  float shade=visibility(point,N);
  vec3 col;
  if(style==1. || style==11.){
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
  if(style>=11.)col*=mix(vec3(1.),accent+.45,.16);
  if(style==4. || style==5. || style==7. || style==8. || style==10.)
    col*=mix(vec3(1.),.45+accent,style==5.?.29:.19);
  if(orb==FOLD && layoutInfo.x>0.)engrave(col,alpha,N,V,dye);
  gl_FragColor=vec4(film(col*(1.+beat*.4)),alpha);
  #include <colorspace_fragment>
}`;function Je(e,t,n){let r={uniforms:{...n.uniforms,...e.uniforms,paint:{value:new P},base:{value:new P},last:{value:1},style:{value:0},phase:{value:0},beat:{value:0},dark:{value:0},height:{value:1},bend:{value:0},elastic:{value:1},orb:{value:0},gloss:{value:1},cursor:{value:new k},planes:{value:Array.from({length:96},()=>new D(0,0,0,0))},planeCount:{value:0},springs:{value:t.positions},photoMap:{value:null}},vertexShader:Ke};return{standard:new F({...r,fragmentShader:qe}),photo:new F({...r,fragmentShader:qe,side:2,defines:{RELIEF:1}}),depth:new F({...r,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`,colorWrite:!1})}}var Ye=class{positions=new Float32Array(32);velocity=new Float32Array(32);x=0;y=0;pressure=0;target=0;age=1;remainder=0;active=!1;push(e,t,n){this.active||(this.pressure=.7*n),this.x=e,this.y=t,this.target=n,this.age=0,this.active=!0}release(){this.target=0}reset(){this.positions.fill(0),this.velocity.fill(0),this.active=!1,this.pressure=this.target=this.remainder=0}advance(e,t){if(!this.active)return;let n=1/120,r=this.positions,i=this.velocity;for(this.remainder+=Math.min(.05,Math.max(0,e));this.remainder>=n;){this.remainder-=n,this.age+=n,!t&&this.age>.11&&this.release(),this.pressure+=(this.target-this.pressure)*.18;let e=0;for(let t=0;t<32;t++){let a=(t/31-.5)*5,o=r[Math.max(0,t-1)]+r[Math.min(31,t+1)]-2*r[t],s=this.pressure*Math.exp(-4*(a-this.y)**2);i[t]+=n*(400*o+165*(s-r[t])-7.5*i[t]),e+=Math.abs(i[t])+Math.abs(r[t])}for(let e=0;e<32;e++)r[e]+=n*i[e];if(!this.target&&e<.002&&this.pressure<.001){this.reset();break}}}};function Xe(e,t,n){let r=n/100,i=t,a=Math.sin(i),o=Math.cos(i);switch(e){case 1:return[a*.56*r,Math.sin(i*2)*.13*r,1+.065*r*o];case 2:return[a*.12*r,.08*o*r,1+.19*r*o];case 3:return[a*.34*r,o*.32*r,1+.09*r*Math.sin(2*i)];case 4:return[.43*r*a,.17*r*Math.cos(i*2),1+.18*r*Math.sin(i-.48)];case 5:return[.89*r*a,.21*r*Math.sin(i*2+.3),1+.28*r*Math.cos(2*i)];case 6:return[.27*r*Math.sin(i*2),.43*r*o,1+.15*r*a];default:return[0,0,1]}}function Ze(e,t,n,r){return e||(t||n<=4||r<=4?1:n>=12&&r>=8?3:2)}async function Qe(e,t,n,r,i,a,o){let l=e.xr,u=new s,d=new h(new j(.068,.075,56).rotateX(-Math.PI/2),new c({color:0xffd279,side:2})),f=i.querySelector(`output`),p,g=!1,_=!1,v=0,y=i.querySelector(`#reposition`),b=i.querySelector(`#room-size`),x=i.querySelector(`#room-turn`);function S(){g=!1,u.visible=!1,d.visible=!1,f.textContent=`Move slowly over a desk to find a flat surface.`,y.hidden=!0}function C(){if(!_){if(_=!0,r.removeEventListener(`select`,w),r.removeEventListener(`end`,C),r.visibilityState!==`hidden`)try{p?.cancel()}catch{}e.setAnimationLoop(null),l.enabled=!1,y.onclick=null,t.remove(u,d),t.add(n),n.position.set(0,0,0),d.geometry.dispose(),d.material.dispose(),o()}}function w(){if(g||!d.visible)return;u.position.copy(d.position);let e=l.getCamera().position;v=Math.atan2(e.x-d.position.x,e.z-d.position.z),g=!0,u.visible=!0,d.visible=!1,y.hidden=!1,f.textContent=`Placed on your desk`}try{l.enabled=!0,l.setReferenceSpaceType(`local`),await l.setSession(r),r.addEventListener(`end`,C);let i=await r.requestReferenceSpace(`viewer`);if(p=await r.requestHitTestSource?.({space:i}),!p||_)throw Error(`Surface tracking unavailable`);u.add(n),t.add(u,d),n.position.set(0,1.9,10),S(),y.onclick=S,r.addEventListener(`select`,w),e.setAnimationLoop((e,t)=>{let n=l.getReferenceSpace();if(!g&&n&&p&&t){let e=t.getHitTestResults(p)[0]?.getPose(n),r=!!e&&e.transform.matrix[5]>.9;d.visible!==r&&(f.textContent=r?`Tap to place the sculpture.`:`Point at a clear, flat surface.`),d.visible=r,e&&r&&d.position.setFromMatrixPosition(new m().fromArray(e.transform.matrix))}u.scale.setScalar(.044*b.valueAsNumber/100),u.rotation.y=v+x.valueAsNumber*Math.PI/180,a(e)})}catch(e){throw await r.end().catch(()=>{}),C(),e}}var $=e=>document.getElementById(e);function $e(e){let t=$(`room-dialog`),n=$(`room`),r=$(`stage`),i=$(`room-video`),a=$(`room-info`),o=$(`room-status`),s=$(`room-size`),c=$(`room-turn`),l=$(`xr-start`),u=$(`camera-start`),d,f,p=0,m=-1,h=0,g=0,_=new AbortController;function v(){p++,d=void 0,f?.getTracks().forEach(e=>e.stop()),f=void 0,i.srcObject=null,e.cameraOverlay(!1),n.hidden=!0,i.hidden=!0,document.body.classList.remove(`placing`),r.style.removeProperty(`transform`),u.disabled=l.disabled=!1,m=-1,h=g=0}function y(){d?d.end().catch(v):(f||!n.hidden)&&v()}function b(e){t.close(),n.hidden=!1,i.hidden=!e,$(`reposition`).hidden=!0,document.body.classList.add(`placing`),s.value=e?`70`:`100`,c.value=`0`,o.textContent=e?`Camera preview · Drag to position`:`Looking for your desk…`}$(`place`).onclick=async()=>{$(`effects-dialog`).close(),a.textContent=``,t.showModal(),l.hidden=!0;let e=await navigator.xr?.isSessionSupported(`immersive-ar`).catch(()=>!1);l.hidden=!e,$(`room-help`).textContent=e?`Scan a flat surface, then tap to place your design. You can also position it manually in the camera preview.`:`This browser has no tracked AR. Use the camera preview to drag your design into position, or try a WebXR phone for desk tracking.`};function x(e){v(),t.open||t.showModal(),a.textContent=e}l.onclick=async()=>{l.disabled=u.disabled=!0;try{if(d=await navigator.xr.requestSession(`immersive-ar`,{requiredFeatures:[`hit-test`],optionalFeatures:[`dom-overlay`],domOverlay:{root:n}}),!t.open){y(),v();return}b(!1),await e.place(d,n,v)}catch{x(`Could not start surface tracking. Allow AR access or use the camera preview.`)}},u.onclick=async()=>{let n=++p;u.disabled=l.disabled=!0,a.textContent=`Waiting for camera access…`;try{let r=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:`environment`}},audio:!1});if(n!==p||!t.open){r.getTracks().forEach(e=>e.stop());return}if(f=r,i.srcObject=r,await i.play(),n!==p||!t.open){v();return}f.getVideoTracks()[0].onended=v,b(!0),e.cameraOverlay(!0),S()}catch{n===p&&x(`Camera unavailable. Allow camera access and retry on a supported device.`)}},t.onclose=()=>{n.hidden&&v()};function S(){f&&(r.style.transform=`translate(`+h+`px,`+g+`px) scale(`+s.valueAsNumber/100+`)`,e.cameraOverlay(!0,c.valueAsNumber*Math.PI/180))}return s.oninput=c.oninput=S,n.onpointerdown=e=>{f&&e.target===n&&(m=e.pointerId,n.setPointerCapture(m),h=e.clientX-innerWidth/2,g=e.clientY-innerHeight/2,S())},n.onpointermove=e=>{e.pointerId===m&&(h=e.clientX-innerWidth/2,g=e.clientY-innerHeight/2,S())},n.onlostpointercapture=()=>{m=-1},n.addEventListener(`beforexrselect`,e=>{e.target!==n&&e.preventDefault()}),$(`room-exit`).onclick=y,window.addEventListener(`pagehide`,y,{signal:_.signal}),{exit:y,dispose(){_.abort(),y()}}}var et=`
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
}`,tt=`
varying vec3 pos,N,local;
varying vec2 st;
uniform sampler2D legend;
uniform vec3 base,paint;
uniform float gloss,style,phase,beat;
`+Ge+`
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
}`;function nt(e,t,n=!1){let r=document.createElement(`canvas`);r.width=1024,r.height=n?160:1024;let i=r.getContext(`2d`);if(i.fillStyle=`black`,i.fillRect(0,0,1024,r.height),i.fillStyle=`white`,i.textAlign=`center`,i.textBaseline=`middle`,n)i.font=`bold 117px Georgia,serif`,i.fillText(e,512,89,944);else{i.font=`bold 389px Georgia,serif`,i.fillText(e,512,t?464:537,652),t&&(i.font=`bold 75px Georgia,serif`,i.fillText(t,512,726,495));for(let e of[233,791])i.beginPath(),i.moveTo(e,680),i.lineTo(e+14,712),i.lineTo(e,744),i.lineTo(e-14,712),i.fill();i.fillRect(358,245,308,4),i.fillRect(498,233,28,28)}let a=new ne(r);return a.anisotropy=4,a}function rt(e,t){let n=document.createElement(`canvas`);n.width=720,n.height=260;let r=n.getContext(`2d`);r.font=`900 212px Arial,sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,360,142,683);let i=r.getImageData(0,0,n.width,n.height).data,o=[],s=720,c=0,l=260,u=0;for(let e=0;e<i.length;e+=4)if(i[e+3]>100){let t=e/4%720,n=Math.floor(e/2880);s=Math.min(s,t),c=Math.max(c,t),l=Math.min(l,n),u=Math.max(u,n),o.push(e/4)}let d=Math.min(4.1/Math.max(1,c-s),2.07/Math.max(1,u-l)),f=new a(new M(1,8,6),t,3400);f.frustumCulled=!1;let p=new m,h=23987,g=()=>((h=Math.imul(h,1664525)+0x3c6ef35f|0)>>>0)/4294967296;for(let e=0;e<f.count;e++){let t=o[Math.floor(g()*o.length)]??93600;p.setPosition((t%720-(s+c)/2)*d,((u+l)/2-Math.floor(t/720))*d,(g()-.5)*.139),p.elements[0]=g(),p.elements[1]=g(),p.elements[2]=g(),f.setMatrixAt(e,p)}return f}function it(e){let t=new s;t.position.set(0,.13,-10);let n=``,r,o,c=new Map;function l(t=``){let n=c.get(t);if(n)return n;let r=t.includes(`GLASS`),i=Object.fromEntries(t.split(` `).filter(Boolean).map(e=>[e,1]));return n=new F({uniforms:{...e,legend:{value:o}},defines:i,vertexShader:et,fragmentShader:tt,transparent:r,depthWrite:!r}),c.set(t,n),n}function u(){t.traverse(e=>{e instanceof h&&e.geometry.dispose(),e instanceof a&&e.dispose()}),t.clear(),c.forEach(e=>e.dispose()),c.clear(),o?.dispose(),o=void 0,r=void 0}function d(e,n=``,r=t){let i=new h(e,l(n));return r.add(i),i}function f(e){o=nt(e,``,!0);let n=new s;t.add(n);for(let e of[-1,1]){d(new S(1.23,1.23,.17,96)).position.y=1.68*e,d(new S(1.17,1.17,.25,128,1,!0).rotateY(Math.PI),e<0?`BAND`:``).position.y=1.87*e,d(new S(1.17,1.17,.04,96)).position.y=1.977*e;for(let t of[1.55,1.77,2]){let n=d(new T(1.18,.04,12,112));n.rotation.x=Math.PI/2,n.position.y=t*e}}for(let e=0;e<3;e++){let t=e*Math.PI*2/3+Math.PI,n=1.09*Math.sin(t),r=1.09*Math.cos(t);d(new S(.042,.042,3.22,18)).position.set(n,0,r);for(let e of[-1.41,-1.31,1.31,1.41])d(new M(.085,18,10)).position.set(n,e,r)}let c=e=>.038+.93*(Math.abs(e)/1.51)**1.46,u=Array.from({length:97},(e,t)=>{let n=1.51*(t/48-1);return new k(c(n),n)});d(new L(u,96),`GLASS`,n);let f=e=>.038**2*e+.07068*e**2.46/2.46+.93**2*e**3.92/3.92;function p(e){let t=0,n=1;for(let r=0;r<13;r++){let r=(t+n)*.5;f(r)<e*f(1)?t=r:n=r}return .755*(t+n)}function h(e){let t=new L(Array.from({length:27},(e,t)=>new k(.5,t/26)),64),r=d(t,`SAND`,n);t.attributes.position instanceof E&&t.attributes.position.setUsage(I);let i=t.attributes.position;return n=>{r.visible=n>.001;let a=e?p(n):-p(1-n),o=e?0:-1.51;for(let e=0;e<=64;e++)for(let t=0;t<27;t++){let n=o+(a-o)*Math.max(0,Math.min(1,(t-1)/24)),r=t===0||t===26?0:c(n)*.952,s=Math.PI*e/32;i.setXYZ(e*27+t,r*Math.sin(s),n,r*Math.cos(s))}i.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere()}}let g=h(!0),_=h(!1),v=new a(new re(1),l(`SAND STREAM`),126);for(let e=0;e<v.count;e++)v.setMatrixAt(e,new m().makeTranslation(e/v.count,.023*Math.cos(e*7),.024*Math.sin(e*2)));v.frustumCulled=!1,n.add(v),r=e=>{let t=i.euclideanModulo(e/(Math.PI*2),1),r=Math.min(1,t/.87);g(.82*(1-r)),_(.82*r),v.visible=r>.002&&r<.998,n.rotation.z=Math.PI*i.smootherstep(t,.87,1)}}return{root:t,dispose:u,pose(e,i,a,s,c){let p=R[e.form],m=JSON.stringify([p,e.label,e.date]);if(n!==m){if(u(),n=m,p===`Crystal`)d(new M(1.82,112,80),`GLASS ORB`),d(ce(e.label&&oe(e.label)?e.label:`Aura`),`ORB`).scale.setScalar(.57);else if(p===`Coin`){o=nt(e.label||`A`,e.date||`MMXXVI`),d(new S(1.83,1.83,.31,256).rotateX(Math.PI/2),`COIN`);for(let e of[-.144,.144])d(new T(1.783,.049,14,160)).position.z=e}else p===`Ink`?t.add(rt(e.label||`Ink`,l(`INK`))):f(e.label||`Tempus`)}let h=e.auto?Math.sin(i):0;t.rotation.set(s+h*.033,a+h*(p===`Coin`?.37:.14),0),t.scale.setScalar(c),r?.(i)}}}var at=e({studio:()=>st}),ot=i.clamp;function st(e,r){let i=e.getContext(`webgl2`,{antialias:!0,alpha:!0});if(!i)throw Error(`WebGL 2 is unavailable. Enable graphics acceleration and reload.`);let o=new t({canvas:e,context:i,antialias:!0,alpha:!0}),c=new ee,l=new s,u=new A(52,1,.015,100),d=!1,f=!1,p=0;c.add(l);let m=new P,g=new h(new b(2,2),new F({uniforms:{tint:{value:new P},power:{value:0}},depthWrite:!1,transparent:!0,vertexShader:`varying vec2 v; void main(){v=position.xy; gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float power;
      void main(){
        float spot=pow(max(0.,1.-dot(v,v)),2.);
        gl_FragColor=vec4(tint,power*spot);
      }`}));g.frustumCulled=!1,g.renderOrder=-3;let _=se();_.renderOrder=-2,c.add(g,_);let y=new A(34,1,.1,100),x=We(),S=new Ye,C=be(),w=Je(x,S,C),T=Ie(w.standard),E=it(w.standard.uniforms);l.add(T.root,E.root);let D=0,O=1,k=!1,j=Ze(0,matchMedia(`(pointer:coarse)`).matches,navigator.hardwareConcurrency||4,navigator.deviceMemory??6),M=j,N=0,ne=new n(0,0,-10),re=6,ie=new ve(3.25,.083,1.75,3,.041),{position:I,normal:ae}=ie.attributes;for(let e=0;e<I.count;e++){let t=I.getX(e),n=I.getZ(e),r=ae.getX(e),i=ae.getZ(e),a=Math.hypot(r,i),o=a?r/a:Math.sign(t)*.707,s=a?i/a:Math.sign(n)*.707;I.setX(e,t+.19*(o-Math.sign(t))),I.setZ(e,n+.19*(s-Math.sign(n)))}let L=w.standard,le=w.photo;le.side=2;let R=new h(new v,L),ge=``,z=!1,B=1;function V(e,t=!1){R.geometry.userData.texture?.dispose(),R.geometry.dispose(),R.geometry=e,R.material=t?le:L,B=Math.max(.01,e.boundingBox.max.y-e.boundingBox.min.y),z=t,ge=t?``:r.name}R.layers.enable(1),l.add(R);let H=new a(ie,L,60);H.frustumCulled=!1,H.layers.enable(1),l.add(H);let U=new te,W=new h(new b(1,1),new F({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.13,.1,.075,.22*exp(-dot(v,v)*19.)+.16*exp(-dot(v,v)*56.));}`}));c.add(W);let ye=!1,G=r.yaw,K=r.pitch,xe=r.zoom,Se=0,Ce=0,q=!0;x.ready.then(()=>{q=!0});let J=!1,we=!1,Te=()=>0;function Y(){if(J||d)return;O=D||M;let t=Math.sqrt((O===1?95e4:O===2?23e5:5e6)/Math.max(1,e.clientWidth*e.clientHeight));o.setPixelRatio(Math.min(devicePixelRatio,O===1?1:2,t)),o.setSize(e.clientWidth,e.clientHeight,!1),q=!0}let Ee=new ResizeObserver(Y);Ee.observe(e),Y();function X(t){Se=requestAnimationFrame(X);let n=ot((t-Ce)/1e3,0,.05);if(Ce=t,d||J||ye&&!q)return;if(!ye&&S.active&&(S.advance(n,k),q=!0),r.playing&&!ye)!D&&M>1&&!document.hidden&&(N=n>.028?N+1:Math.max(0,N-2),N>=24&&(M--,N=0,Y())),r.phase+=n*r.speed,!r.auto||we&&!r.fold.repeat||r.name||z||fe(r.form)||he(r)||(r.yaw+=n*.23*r.speed);else if(!q&&Math.abs(G-r.yaw)+Math.abs(K-r.pitch)+Math.abs(xe-r.zoom)<1e-4)return;if(ye){Z(e.clientWidth,e.clientHeight,!1),q=!1;return}q=!1;let i=1-Math.exp(-14*n);G+=(r.yaw-G)*i,K+=(r.pitch-K)*i,xe+=(r.zoom-xe)*i,Z(e.clientWidth,e.clientHeight,!1)}function De(){C.update(!z&&!r.name&&pe(r.form)?.name===`Fold`?r.fold:void 0,()=>{q=!0})}function Z(t,n,i,a=r.phase,s=G,l=Te(),h=!1,v=0,b=0){if(!t||!n)return;(d||f)&&(h=!0,s+=p),r.name&&r.name!==ge&&oe(r.name)&&V(ce(r.name));let C=z||!!(r.name&&ge===r.name);R.visible=C,De();let D=C?void 0:pe(r.form);E.root.visible=!!D&&me(r.form),T.root.visible=!!D&&!E.root.visible,H.visible=!C&&!D;let[k,ee]=de(r),A=z?le:L,j=A.uniforms;j.paint.value.set(k),j.base.value.set(ee),j.style.value=r.material,j.orb.value=0,j.gloss.value=r.gloss/100;let te=!z&&ue(r);j.elastic.value=te?0:r.elastic/100,j.cursor.value.set(S.x,S.y),j.exposure.value=r.exposure/100,j.photoMap.value=z?R.geometry.userData.texture:null,j.phase.value=te&&D?.name!==`Crown`?0:a,j.height.value=B,j.bend.value=te?0:r.twist/115,j.beat.value=l,j.dark.value=Number(r.dark);let M=D?.name===`Rose`?2:0;if(!z&&A.side!==M&&(A.side=w.depth.side=M,A.needsUpdate=w.depth.needsUpdate=!0),A.transparent=r.material===1,A.depthWrite=r.material!==1,c.background=h?null:m.set(r.dark?`#101117`:`#f4f3ef`),W.visible=!h&&!r.dark,g.visible=r.dark&&!h,g.material.uniforms.tint.value.set(ee).convertLinearToSRGB(),g.material.uniforms.power.value=(r.material===3?.35:.16)+.1*l,_.visible=!!r.sky&&!h,_.visible){let t=_.material.uniforms;t.phase.value=a,t.beat.value=l,t.color.value.set(k).convertLinearToSRGB(),t.sky.value=r.sky,t.scale.value=Math.max(.7,e.height/670),_.rotation.set(r.sky===2?1.06:.1,.15,a)}let N=te?1:1+l*.14,P=D?3.75:(r.layers-1)*r.spacing/100,F=C?5.9:Math.max(5.8,P+2.25),ie=t/n,[I,ae,se]=Xe(r.camera,a,r.travel);re=Math.max(F/.9,(C?i?5.25:6:!i&&t>780?5.8:4.5)/ie)*100/xe,y.aspect=ie,D&&ie<.91&&r.camera&&(re*=1.09),y.fov=2*Math.atan(re/26)*180/Math.PI;let fe=z?.19:1;if(y.position.set(I*fe,ae*fe,1).normalize().multiplyScalar(13/se).add(ne),y.lookAt(ne),v||b?y.setViewOffset(t,n,v,b,t,n):y.clearViewOffset(),y.updateProjectionMatrix(),E.root.visible)E.pose(r,a,s,K,N);else if(D){let e=he(r)&&r.auto?Math.sin(a)*.16:0;j.orb.value=T.pose(D,r.form,a,s+e,K,N,r.auto,te)}if(C){R.position.set(0,.1,-10);let e=z?r.twist/2400:.35,t=z?r.auto?e*.1:0:.045;R.rotation.set(K+t*Math.cos(a),s+(r.auto?e*Math.sin(a):0),0),R.scale.set(N,N,z?r.layers/32:r.spacing/12*(.5+r.layers/64))}else if(!D){H.scale.setScalar(N),H.rotation.x=K,H.position.set(0,.12,-10),H.count=r.layers,L.uniforms.last.value=r.layers-1;for(let e=0;e<r.layers;e++){let t=e/(r.layers-1)-.5,n=Math.sin(a+t*6.28),i=1,o=1,c=0,u=0;switch(r.form){case 1:i=o=.78+.23*Math.sin(t*15-a);break;case 2:i=o=.61,c=.87*Math.cos(t*8+a),u=.87*Math.sin(t*8+a);break;case 3:i=o=.15+.91*Math.cos(t*Math.PI);break;case 4:c=.72*n,i=.78,o=.55}U.position.set(c*Math.cos(s)+u*Math.sin(s),t*P,u*Math.cos(s)-c*Math.sin(s)),U.scale.set(i,1,o),U.rotation.y=s+t*r.twist*Math.PI/180+(.14+.34*l)*n,U.updateMatrix(),H.setMatrixAt(e,U.matrix)}H.instanceMatrix.needsUpdate=!0}let _e=C?-B/2-.46:D?-2.04:-P/2*Math.cos(K)-1.45*Math.abs(Math.sin(K))-.22;W.scale.set(r.name?7:5,.83,1),W.position.set(-.16*x.uniforms.light.value.x,_e,-10.25);let ve=d?0:Math.min(O-1,2);x.update(r.rig,z?0:ve,C?6:F,v*.37,b*.37),!z&&!E.root.visible?x.shadows(o,c,w.depth):x.uniforms.detail.value=0,o.render(c,d?u:y)}return X(performance.now()),{cameraOverlay(e,t=0){f=e,p=t,q=!0},place(t,n,i){d=!0;let a=0;return Qe(o,c,l,t,n,t=>{a&&r.playing&&(r.phase+=ot((t-a)/1e3,0,.05)*r.speed),a=t,Z(e.width,e.height,!1)},()=>{d=!1,Y(),i()})},editFold(e){we=e,q=!0},quality(){return{choice:D,auto:M}},setQuality(e){e||(M=j,N=0),D=e,Y()},interact(t,n,i,a){if(!r.elastic||d||f||z||ye||J||ue(r))return;let o=e.clientWidth,s=e.clientHeight,c=(t-.5)*re*o/s,l=(.5-n)*re;Math.abs(c)>2.8||Math.abs(l)>2.9?(k=!1,S.release()):(k=a,S.push(c,l,i))},release(){k=!1,S.release()},setAudio(e){Te=e},usePhoto(e){V(e,!0),q=!0},clearPhoto(){z&&(R.geometry.userData.texture?.dispose(),R.geometry.dispose(),R.geometry=new v,z=!1,q=!0)},hasPhoto(){return z},refresh(){S.active&&(!r.elastic||ue(r))&&(S.reset(),k=!1),q=!0},reset(){S.reset(),k=!1,G=r.yaw,K=r.pitch,xe=r.zoom,q=!0},suspend(e){ye=e,q=!0},snapshot(){return{...r,yaw:G,pitch:K}},async capture(t,n,i=!1){De(),await Promise.all([C.ready(),x.ready]);let a=e.clientWidth,s=e.clientHeight,c=o.getPixelRatio(),l=!!(t&&n);try{return t&&n?(o.setDrawingBufferSize(t,n,1),Z(t,n,!0,r.phase,G,Te(),i)):Z(a,s,!1,r.phase,G,Te(),i),new Promise((t,n)=>{e.toBlob(e=>e?t(e):n(Error(`PNG unavailable`)))})}finally{(l||i)&&(o.setDrawingBufferSize(a,s,c),Z(a,s,!1))}},async progressive(t,n,i,a,s){De(),await Promise.all([C.ready(),x.ready]);let c=t||e.width,l=n||e.height,u=document.createElement(`canvas`);u.width=c,u.height=l;let d=u.getContext(`2d`),f=Te();J=!0;let p=O;try{O=4,o.setDrawingBufferSize(c,l,1);for(let n=0;n<12;n++){a.throwIfAborted();let o=.55*Math.sqrt((n+.5)/12),u=n*2.39996323;Z(c,l,!!t,r.phase,G,f,i,o*Math.cos(u),o*Math.sin(u)),i?(d.globalCompositeOperation=`lighter`,d.globalAlpha=(n===11?24:21)/255):d.globalAlpha=1/(n+1),d.drawImage(e,0,0),s(n+1),await new Promise(e=>setTimeout(e,0))}return await new Promise((e,t)=>u.toBlob(n=>n?e(n):t(Error(`PNG unavailable`))))}finally{u.width=1,O=p,J=!1,Y(),Z(e.clientWidth,e.clientHeight,!1)}},async movie(t,n,i){De(),await Promise.all([C.ready(),x.ready]);let a={...r,yaw:G};J=!0;try{return o.setDrawingBufferSize(t,n,1),await i((r,i)=>{let o=_e(a,r,z);return Z(t,n,!0,o.phase,o.yaw,i),e})}finally{J=!1,Y(),Z(e.clientWidth,e.clientHeight,!1)}},dispose(){cancelAnimationFrame(Se),Ee.disconnect(),C.dispose(),x.dispose(),w.depth.dispose(),T.dispose(),E.dispose(),H.dispose(),ie.dispose(),L.dispose();for(let e of[W,_,g])e.geometry.dispose(),e.material.dispose();R.geometry.userData.texture?.dispose(),R.geometry.dispose(),le.dispose(),o.dispose()}}}export{ye as a,$e as i,at as n,ve as o,st as r,ot as t};