import{n as e}from"./rolldown-runtime-DRW34idl.js";import{t}from"./renderer-8mFjh_zb.js";import{$ as n,E as r,G as i,I as a,K as o,N as s,Sn as c,U as l,a as u,b as d,bn as f,cn as p,en as m,et as h,gn as g,in as _,j as v,l as y,m as b,nt as x,on as S,r as C,rt as ee,s as w,sn as T,tn as E,tt as D,wn as O,x as te,xn as k}from"./webgl-CLIa6QXW.js";import{i as ne,r as re,t as ie}from"./objects-BdU666X_.js";import{A as ae,C as oe,D as se,S as A,_ as j,j as ce,u as le,x as ue}from"./preload-helper-DKQwHVPl.js";var M=new k;function N(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;M.copy(t),M[r]=0,M.normalize();let l=.5*o/(o+s),u=1-M.angleTo(e)/c;return Math.sign(M[n])===1?u*l:s/(o+s)+l+l*(1-u)}var de=class e extends C{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new k,c=new k,l=new k(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new k,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=N(m,c,`z`,`y`,i,n),f[a+1]=1-N(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-N(m,c,`z`,`y`,i,n),f[a+1]=1-N(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-N(m,c,`x`,`z`,i,e),f[a+1]=N(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-N(m,c,`x`,`z`,i,e),f[a+1]=1-N(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-N(m,c,`x`,`y`,i,e),f[a+1]=1-N(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=N(m,c,`x`,`y`,i,e),f[a+1]=1-N(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},P=[`700 200px "Cormorant Garamond",serif`,`750 200px "Manrope Variable",sans-serif`,`700 200px "Dancing Script",cursive`,`italic 700 200px "Cormorant Garamond",serif`];function F(e,t){let{width:n,height:r}=e.canvas;e.fillStyle=`#000`,e.fillRect(0,0,n,r),e.fillStyle=e.strokeStyle=`#fff`,e.lineJoin=`round`;function i(t,r,i,a,o,s){e.save(),e.font=r,e.letterSpacing=s+`px`;let c=e.measureText(t),l=c.actualBoundingBoxLeft+c.actualBoundingBoxRight,u=c.actualBoundingBoxAscent+c.actualBoundingBoxDescent,d=Math.min(a/Math.max(1,l),o/Math.max(1,u),5);e.translate(n/2,i),e.scale(d,d);let f=(c.actualBoundingBoxLeft-c.actualBoundingBoxRight)/2,p=(c.actualBoundingBoxAscent-c.actualBoundingBoxDescent)/2;e.lineWidth=2.4,e.strokeText(t,f,p),e.fillText(t,f,p),e.restore()}let a=!!(t.inscription&&t.caption),o=!!t.ornament;if(i(t.inscription||t.caption,P[t.font],a?275:384,n-64,a?320:o?426:612,t.tracking*2),a&&i(t.caption,P[1],563,n*.76,111,23),!o)return;function s(t,n,r){e.beginPath(),e.moveTo(t-r,n),e.lineTo(t,n-r*1.14),e.lineTo(t+r,n),e.lineTo(t,n+r*1.14),e.closePath(),e.fill()}if(t.ornament===1)for(let t of[65,703]){s(n/2,t,23);for(let r of[-1,1])e.fillRect(n/2+r*49,t-4,r*332,8),s(n/2+r*411,t,10)}else{e.lineWidth=10,e.beginPath(),e.roundRect(27,26,n-54,r-52,54),e.stroke();for(let t of[60,r-60])e.fillRect(106,t-3,n-212,6)}}function fe(){let e={writing:{value:null},layoutInfo:{value:new c},ink:{value:new y},cut:{value:new f},stone:{value:new y},veinColor:{value:new y},blockShape:{value:new k(1,5,1)}},t,n=``,r=Promise.resolve();function i(i,a){let o=e;if(i&&(o.stone.value.set(i.stone),o.veinColor.value.set(i.vein),o.blockShape.value.set(i.curl/100,i.edge,i.veins/100)),!i||!(i.inscription||i.caption)){o.layoutInfo.value.x=0;return}o.layoutInfo.value.set(i.size*.0092,i.elevation/100,i.relief,i.repeat),o.ink.value.set(i.metal===5?i.enamel:j[i.metal][1]),o.cut.value.set(i.depth/100,i.metal);let s=JSON.stringify([i.inscription,i.caption,i.font,i.tracking,i.ornament]);if(s===n)return;if(n=s,!t){let e=document.createElement(`canvas`);e.width=1536,e.height=768,t=e.getContext(`2d`,{alpha:!1}),o.writing.value=new w(e),o.writing.value.anisotropy=4}let c={...i};function l(){s===n&&t&&(F(t,c),o.writing.value.needsUpdate=!0)}l();let u=[[P[i.font],i.inscription||i.caption],[P[1],i.caption]].filter(([e,t])=>t&&!document.fonts.check(e,t));r=u.length?Promise.allSettled(u.map(([e,t])=>document.fonts.load(e,t))).then(()=>{s===n&&(l(),a())}):Promise.resolve()}return{uniforms:e,update:i,ready:()=>r,dispose(){n=``,e.writing.value?.dispose(),t=void 0}}}var I=`
uniform sampler2D writing;
uniform vec4 layoutInfo;
uniform vec2 cut;
uniform vec3 ink,stone,veinColor,blockShape;
varying vec3 blockCoord;
void engrave(inout vec3 col,inout float alpha,vec3 N,vec3 V,vec3 substrate){
  vec3 p=blockCoord;
  vec2 face=p.xy;
  if(layoutInfo.w>.5){
    if(abs(p.x)>abs(p.z))face.x=-p.z*sign(p.x);
    else face.x*=sign(p.z);
  }
  // Narrow the design near round corners to avoid the seam between faces.
  float width=pow(max(.001,.5*(1.-pow(min(1.,abs(p.y)),blockShape.y))),1./blockShape.y);
  face.x*=max(1.,.92/width);
  vec2 uv=(face-vec2(0.,layoutInfo.y))*vec2(.5,1.)/layoutInfo.x+.5;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  vec3 px=dFdx(point),py=dFdy(point);
  if((layoutInfo.w<.5 && p.z<abs(p.x)) || any(greaterThan(abs(uv-.5),vec2(.5))))return;
  float a=textureGrad(writing,uv,dx,dy).r;
  vec2 unit=vec2(1./1536.,1./768.);
  float radius=mix(2.,8.,cut.x);
  float lod=max(log2(radius),log2(max(length(dx/unit),length(dy/unit))));
  vec2 d=unit*radius;
  float l=textureLod(writing,uv-vec2(d.x,0.),lod).r;
  float r=textureLod(writing,uv+vec2(d.x,0.),lod).r;
  float b=textureLod(writing,uv-vec2(0.,d.y),lod).r;
  float t=textureLod(writing,uv+vec2(0.,d.y),lod).r;
  float halo=(l+r+b+t)*.25;
  if(max(halo,a)<.001)return;
  vec3 U=normalize(px*dy.y-py*dx.y);
  vec3 W=normalize(py*dx.x-px*dy.x);
  float raised=step(1.5,layoutInfo.z);
  vec3 slope=(r-l)*U+(t-b)*W;
  vec3 B=normalize(N+(1.-2.*raised)*slope*(.13+cut.x*.86));
  float bevel=clamp(length(slope),0.,1.);
  float facing=max(0.,dot(B,V));
  vec3 R=reflect(-V,B);
  vec3 env=studio(R,.28);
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
`,L=0,R=1,z=new k,pe=new a,B=new x,V=new k,H=new T,U=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new me,this.unassigned=new me,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new K(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new k;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,z)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===L){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new k,t=new k,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,pe.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){pe.closestPointToPoint(n.point,!0,V);let e=V.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,B.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(B.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(B.distanceToPoint(l.point)<0){u.push(W.create(o,s,c),W.create(l,s,o),W.create(l,c,s),W.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(W.create(o,c,s),W.create(l,o,s),W.create(l,s,c),W.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===L&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=R;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===L&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=W.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},W=class e{constructor(){this.normal=new k,this.midpoint=new k,this.area=0,this.constant=0,this.outside=null,this.mark=L,this.edge=null}static create(t,n,r){let i=new e,a=new G(t,i),o=new G(n,i),s=new G(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return H.set(e.point,t.point,n.point),H.getNormal(this.normal),H.getMidpoint(this.midpoint),this.area=H.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},G=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},K=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},me=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},he=class extends u{constructor(e=[]){super();let t=[],n=[],i=new U().setFromPoints(e).faces;for(let e=0;e<i.length;e++){let r=i[e],a=r.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(r.normal.x,r.normal.y,r.normal.z),a=a.next}while(a!==r.edge)}this.setAttribute(`position`,new r(t,3)),this.setAttribute(`normal`,new r(n,3))}};function q(e){let t=[new k(0,-1.55,0)];function n(e,n,r,i=0){for(let a=0;a<e;a++){let o=(a+i)*2*Math.PI/e;t.push(new k(n*Math.cos(o),r,n*Math.sin(o)))}}n(8,1.04,.98),n(8,1.61,.755,.5),n(16,2.04,.29),n(16,2.04,.18),n(8,1.25,-.57,.5);let r=new he(t),{position:i,normal:a}=r.attributes,o=new k,s=new k,l=0;for(let t=0;t<i.count;t+=3){o.fromBufferAttribute(a,t);let n=o.dot(s.fromBufferAttribute(i,t)),r=new c(o.x,o.y,o.z,n);if(!e.some(e=>Math.abs(e.x-o.x)+Math.abs(e.y-o.y)+Math.abs(e.z-o.z)<1e-4)){if(l>=e.length)throw Error(`Too many planes in the brilliant cut`);e[l++].copy(r)}}return{geo:r,count:l}}function J(){let e=[],t=[],n=[],i=[3,4,5,5,6,7,8];for(let[r,a]of i.entries()){let o=r/(i.length-1);for(let i=0;i<a;i++){let s=e.length/3,c=i*2*Math.PI/a+r*2.39996,l=c*7.3+r,u=.17+o*1.84+.065*o*Math.sin(l);for(let r=0;r<=22;r++)for(let i=0;i<=30;i++){let d=Math.PI*(i/30-.5),f=Math.sin(d),p=1-Math.cos(d),m=r/22*(1-.32*p),h=m**7,g=c+f*((1.98-.44*o)*Math.PI/a)*(.58+.42*Math.sin(m*1.76))+(.33+.64*(1-o))*(1-m),_=.09*Math.sin(3*f+l)+.032*Math.sin(7*f+2*l),v=u*(.03+.63*m+.34*m*m*m)+(.095+.14*o)*m*f+(.025+.157*o)*h*(.6+.4*Math.cos(4*f+l))+.026*m*m*Math.sin(5*f+l),y=1.12-.86*o*o-.23*f*f+_-.12*f,b=-1.09+.16*o+Math.sin(m*(1.33+.42*o))*(y+1.09-.16*o)-h*(.03+.14*o)*(1+.32*Math.sin(5*f+l))+.08*m*Math.cos(l);if(e.push(v*Math.cos(g),v*Math.sin(g),b),t.push(i/30,m),r>0&&i>0){let e=s+r*31+i;n.push(e-30-2,e-1,e,e-30-2,e,e-30-1)}}}}let a=new u;return a.setAttribute(`position`,new r(e,3)),a.setAttribute(`uv`,new r(t,2)),a.setIndex(n),a.computeVertexNormals(),a}var ge=`
uniform mat4 modelMatrix;
uniform vec4 planes[96];
uniform int planeCount;
vec3 sapphire(vec3 N,vec3 V,float rough,bool cutStone){
  mat3 basis=mat3(modelMatrix);
  vec3 ray=refract(-V,N,1./1.77);
  vec3 reflection=studio(reflect(-V,N),rough);
  vec3 spectrum=vec3(.012,.094,.78);
  vec3 result=reflection*mix(.045,1.,pow(1.-max(0.,dot(N,V)),5.));
  if(!cutStone){
    vec3 exitRay=reflect(ray,normalize(N+.29*sin(local*3.)));
    return result+spectrum*(studio(exitRay,rough)+.19);
  }
  ray=normalize(ray*basis);
  vec3 origin=local;
  vec3 energy=vec3(1.);
  float edge=1.;
  for(int bounce=0;bounce<5;bounce++){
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
    energy*=exp(-vec3(1.87,1.02,.26)*dist);
    vec3 through=refract(ray,-normalHit,1.77);
    vec3 nextRay=reflect(ray,normalHit);
    vec3 internal=studio(normalize(basis*nextRay),rough);
    result+=energy*(.052*internal+vec3(.0006,.003,.021));
    if(dot(through,through)>.01){
      vec3 outside=normalize(basis*through);
      float flag=smoothstep(-.67,.18,sin(12.*outside.x+4.*outside.z-5.*outside.y));
      float strip=pow(max(0.,cos(11.*outside.z-7.*outside.y)),52.);
      vec3 box=studio(outside,rough)*(.06+flag*1.1)+strip*1.8;
      result+=energy*(.032+box);
      result+=pow(energy,vec3(.39))*strip*.62;
      break;
    }
    ray=nextRay;
    if(detail<.5 && bounce==2)break;
  }
  float shine=pow(max(0.,dot(reflect(-V,N),light)),28.);
  return result+(.034+reflection*.12+shine*.54)*exp(-570.*edge)+shine*.68;
}

vec3 rockHash(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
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
  float rock=grain(q*3.8)+.54*grain(q*10.)+.32*grain(q*24.)+.17*grain(q*54.);
  float heat=clamp(.37+.58*rock+.45*pulse,.04,1.2);
  float width=.004+.031*heat;
  float aa=min(.035,fwidth(gap)*.57);
  float fissure=1.-smoothstep(width*.38,width+aa,gap);
  float fine=abs(grain(q*6.+warp*1.8)+.29*grain(q*17.));
  float hairline=exp(-fine*27.)*max(.0,rock+.09)*(1.-smoothstep(.02,.5,gap));
  float fire=heat*(fissure*2.9+exp(-gap*14.)*.69+hairline*1.51);
  vec3 molten=vec3(fire*2.1,fire*fire*.094,fire*fire*fire*.003);
  vec3 grit=vec3(grain(q*19.),grain(q.zyx*22.),grain(q.yzx*18.));
  vec3 basalt=normalize(N+.51*grit+.27*sin(q*13.));
  float e=max(0.,dot(basalt,light))*shade;
  vec3 sky=studio(reflect(-V,basalt),rough);
  vec3 crust=vec3(.023,.025,.029)*(.51+.32*rock)*(.45+e*2.7);
  crust+=sky*(.018+.085*pow(1.-max(0.,dot(V,basalt)),3.))*(.83+.36*rock);
  return crust+molten;
}
`,Y=e=>A.findIndex(t=>t.name===e)+1,X=class extends b{constructor(){super()}getPoint(e,t=new k){let n=e*2*Math.PI;return t.set(Math.sin(n)+2*Math.sin(2*n),Math.cos(n)-2*Math.cos(2*n),-1.04*Math.sin(3*n)).multiplyScalar(.55)}},Z=[.39,.14,.24,.46,.18,.31,.12,.42,.2],_e=new i;function Q(e,t,n){e.setMatrixAt(0,_e.makeScale(1.08,1.08,1.08)),Z.forEach((r,i)=>{let a=2*Math.PI*i/Z.length+t,o=1.72+.055*Math.sin(t*2+i*3),s=.4*Math.sin(a*2+t)+.12*Math.sin(i+t),c=n?r:r*(1+.06*Math.cos(t*2+i));e.setMatrixAt(i+1,_e.makeScale(c,c,c).setPosition(o*Math.cos(a),o*Math.sin(a),s))}),e.instanceMatrix.needsUpdate=!0}function ve(e){let t=new v;t.position.set(0,.13,-10);let n=new _(1.74,144,96),r,i,a,c,l,u=new o(n,e);return u.layers.enable(1),t.add(u),{root:t,pose(o,d,f,m,h,g,v,y){let b=o.name;if(u.visible=b!==`Drift`,b===`Drift`)a||(a=new s(new _(1,56,36),e,Z.length+1),a.instanceMatrix.setUsage(te),a.layers.enable(1),a.frustumCulled=!1,t.add(a)),Q(a,f,y);else if(b===`Halo`)u.geometry=r??=new S(1.34,.53,72,208);else if(b===`Knot`)u.geometry=i??=new p(new X,336,.355,48,!0);else if(b===`Crown`){if(!c){let t=q(e.uniforms.planes.value);c=t.geo,e.uniforms.planeCount.value=t.count}u.geometry=c}else b===`Rose`?u.geometry=l??=J():u.geometry=n;a&&(a.visible=!u.visible);let x=v&&ce(d);return t.rotation.set(h+(x?.14*Math.sin(f):0),m+(x?.31*Math.sin(f):0),x?.27*Math.cos(f):0),t.scale.setScalar(g),Y(b)},dispose(){n.dispose(),r?.dispose(),i?.dispose(),c?.dispose(),l?.dispose(),a?.geometry.dispose(),a?.dispose()}}}var $=`
const float FOLD=${Y(`Fold`)}.;
uniform vec3 blockShape;
uniform vec4 layoutInfo;
vec3 unroll(vec3 p){
  vec3 d=normalize(p);
  vec3 v=pow(abs(d),vec3(blockShape.y));
  return d/pow(v.x+v.y+v.z,1./blockShape.y);
}
const float CROWN=${Y(`Crown`)}.;
const float MERCURY=${Y(`Mercury`)}.;
const float HALO=${Y(`Halo`)}.;
const float LOTUS=${Y(`Lotus`)}.;
const float DRIFT=${Y(`Drift`)}.;
const float KNOT=${Y(`Knot`)}.;
const float FERRO=${Y(`Ferro`)}.;
vec3 sculpt(vec3 p){
  if(orb==${Y(`Rose`)}.){
    float r=length(p.xy);
    float open=.5+.5*sin(phase);
    float tip=smoothstep(-.85,.6,p.z);
    float flare=clamp(r*.45,0.,1.);
    p.xy*=.81+.16*open+.022*cos(phase*2.+p.z*2.5);
    p.z+=(.5-open)*flare*.77+tip*.035*cos(phase*2.+p.x*2.);
    return p;
  }
  if(orb==${Y(`Ember`)}.){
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
  if(orb==${Y(`Dew`)}.) {
    vec3 d=normalize(p);
    float r=1.44*(1.-.43*d.y+.035*sin(phase*2.+5.*d.y));
    return vec3(d.x*r+.21*d.y*d.y*sin(phase),1.94*d.y+.14*d.y*d.y,d.z*r);
  }
  if(orb==${Y(`Shell`)}.) {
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
`,ye=[{key:[-.68,1,.64],color:[3.9,3.7,3.45],tint:[.92,.97,1.12]},{key:[.94,.65,.35],color:[5.6,3.3,1.8],tint:[1.24,.87,.68]},{key:[-.9,.51,.22],color:[2.25,3.7,6.2],tint:[.73,.95,1.42]},{key:[.25,.86,-.55],color:[5.2,5.8,6],tint:[.87,.9,1.25]}];function be(){let e=new h(-4,4,4,-4,.1,44);e.layers.set(1);let t=new k(0,0,-10),n,r={light:{value:new k},power:{value:new k},tint:{value:new k},sunMatrix:{value:new i},shadowMapDepth:{value:null},detail:{value:0},shadowStep:{value:0},exposure:{value:1}};return{uniforms:r,update(i,a,o,s=0,c=0){let{key:l,color:u,tint:f}=ye[i],p=r.light.value.fromArray(l);p.x+=s,p.z+=c,p.normalize(),r.power.value.fromArray(u),r.tint.value.fromArray(f),r.detail.value=a;let m=a>=2?2048:1024;if(a===0){r.shadowMapDepth.value=null,n?.dispose(),n=void 0;return}n&&n.width===m||(n?.dispose(),n=new O(m,m,{depthTexture:new d(m,m,g)}));let h=Math.max(3.45,o*.59);e.left=e.bottom=-h,e.top=e.right=h,e.position.copy(p).multiplyScalar(20).add(t),e.lookAt(t),e.updateMatrixWorld(),e.updateProjectionMatrix(),r.sunMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.shadowMapDepth.value=n.depthTexture,r.shadowStep.value=1/m},shadows(t,r,i){if(!n)return;let a=t.getRenderTarget();r.overrideMaterial=i;try{t.setRenderTarget(n),t.render(r,e)}finally{r.overrideMaterial=null,t.setRenderTarget(a)}},dispose(){n?.dispose()}}}var xe=`
uniform vec3 light,power,tint;
uniform mat4 sunMatrix;
uniform sampler2D shadowMapDepth;
uniform float detail,shadowStep,exposure;
float visibility(vec3 world,vec3 N){
  if(detail<.5)return 1.;
  vec3 q=(sunMatrix*vec4(world+N*.005,1.)).xyz*.5+.5;
  if(any(greaterThan(abs(q.xy-.5),vec2(.5))))return 1.;
  float bias=.00016+.00045*(1.-abs(dot(N,light)));
  float shade=0.;
  int k=detail>1.5?2:1;
  for(int i=-k;i<=k;i++)for(int j=-k;j<=k;j++){
    float z=texture2D(shadowMapDepth,q.xy+vec2(i,j)*shadowStep*1.28).r;
    shade+=smoothstep(-.00022,.00015,z-q.z+bias);
  }
  return shade/float((k*2+1)*(k*2+1));
}
vec3 fresnel(vec3 f0,float x){return f0+(1.-f0)*pow(1.-clamp(x,0.,1.),5.);}
vec3 lamp(vec3 v,vec3 n,vec3 l,vec3 energy,vec3 color,float metal,float rough){
  vec3 h=normalize(v+l);
  float nv=max(.0001,dot(n,v)),nl=max(.0001,dot(n,l)),nh=max(0.,dot(n,h));
  float a=rough*rough, a2=a*a;
  float f=nh*nh*(a2-1.)+1.;
  float D=a2/(3.14159*f*f+.00001);
  float k=(rough+1.)*(rough+1.)*.125;
  float G=1./(4.*mix(nv,1.,k)*mix(nl,1.,k));
  vec3 F=fresnel(mix(vec3(.04),color,metal),dot(h,v));
  return nl*energy*(D*F*G+(1.-F)*(1.-metal)*color/3.14159);
}
// Rectangular softboxes, horizon strip and flags in the reflected direction.
float panel(vec2 p,vec2 size,float blur){
  return 1.-smoothstep(-blur,blur,max(abs(p.x)-size.x,abs(p.y)-size.y));
}
vec3 studio(vec3 r,float rough){
  float b=.012+rough*rough*.72;
  float h=r.y+.18*r.x;
  vec3 sky=mix(vec3(.033,.044,.064),tint*.72,smoothstep(-.05,.91,h));
  sky+=vec3(.67,.61,.55)*smoothstep(.08,.97,-h);
  sky*=.19+.81*smoothstep(.015,.09+b,abs(h+.14));
  sky+=tint*3.65*panel(vec2(r.x-.42,r.y-.55),vec2(.4,.17),b);
  sky+=vec3(2.4,2.18,1.94)*panel(vec2(r.x+.72,r.y-.2),vec2(.11,.62),b);
  if(detail>1.5){
    sky+=vec3(1.8,2.,2.5)*panel(vec2(r.z-.55,r.x-.73),vec2(.065,.25),b);
    sky+=vec3(1.6)*panel(vec2(r.x+.41,r.y+.62),vec2(.2,.035),b);
  }
  sky+=vec3(2.8)*exp(-abs(h-.08)*32.);
  return mix(sky,vec3(.46),rough*rough);
}
vec3 film(vec3 c){
  c=max(vec3(0.),c*exposure);
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
`,Se=`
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
${$}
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
}`,Ce=`
varying vec3 n,point,local;
varying float cap,layer;
varying vec2 photoUV;
uniform vec3 paint,base;
uniform float style,phase,beat,dark,orb,gloss;
uniform sampler2D photoMap;
`+xe+I+`
const float FOLD=${Y(`Fold`)}.;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
// Continuous stone grain anchored in object space.
float grain(vec3 p){
  return sin(p.x+sin(p.y))*cos(p.y+sin(p.z))*sin(p.z+cos(p.x));
}
float veins(vec3 p){
  p*=1.7;
  float f=0.;
  for(int j=0;j<6;j++){
    f+=grain(p)*exp2(-float(j));
    p=p.yzx*2.11+vec3(.7,1.3,2.);
  }
  return abs(sin(2.*p.x*.003+f*2.6));
}
${ge}
vec3 diamond(vec3 v,vec3 nrm){
  vec2 cut=vec2(local.x+local.z*.46,local.y+local.z*.27)*16.;
  cut+=.27*sin(cut.yx*1.32);
  vec2 id=floor(cut);
  float flip=step(fract(cut.x),fract(cut.y));
  float h=hash(id+flip*113.9);
  float h2=hash(id+33.+flip*3.);
  vec3 facet=normalize(nrm+vec3(h-.5,h2-.5,0.)*1.52);
  vec3 inside=refract(-v,facet,1./2.417);
  vec3 exitRay=reflect(inside,normalize(vec3(h2-.55,h-.52,.36)));
  vec3 ray=reflect(-v,facet);
  vec3 lightA=studio(ray,.047);
  vec3 lightB=studio(exitRay,.06);
  if(detail>.5){
    lightB.r=studio(normalize(exitRay+vec3(.038,.023,0.)),.04).r;
    lightB.b=studio(normalize(exitRay-vec3(.046,.04,0.)),.04).b;
  }
  float glint=pow(max(dot(ray,light),0.),130.);
  vec3 stone=.65*lightB+.44*lightA;
  return stone*vec3(.87,.97,1.19)*(.13+1.38*h)+glint*6.+.3*pow(1.-abs(dot(nrm,v)),3.);
}
void main(){
  vec3 N=normalize(n), V=normalize(cameraPosition-point);
  if(orb==${Y(`Rose`)}. && !gl_FrontFacing)N=-N;
  if(orb==${Y(`Crown`)}.)N=normalize(cross(dFdx(point),dFdy(point)));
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
  float rough=.39;
  float alpha=1.;
  if(style==2. || style==6.){metal=1.;rough=style==2.?.16:.075;dye=mix(vec3(.86,.89,.96),dye,.15);}
  if(style==4.){metal=1.;rough=.19;dye=vec3(1.,.57,.125);}
  if(style==7.){metal=1.;rough=.25;dye=vec3(.98,.47,.31);}
  if(style==8.){metal=.92;rough=.33;dye=vec3(.39,.42,.47);}
  if(style==9.){rough=.17;dye=mix(vec3(.9,.87,.8),dye,.19);}
  if(style==10.){metal=.68;rough=.21;dye=.5+.46*cos(vec3(1.,3.,5.)+dot(N,V)*9.+layer*3.);}
  if(style==11.){rough=.105;dye=vec3(.33,.058,.006);}
  if(style==12.){rough=.24;dye=vec3(.82,.73,.66);}
  if(style==13.){
    float vein=veins(local);
    float streak=.56*exp(-vein*8.)+.4*exp(-vein*52.);
    dye=mix(vec3(.8,.79,.75),vec3(.055,.062,.08),streak);
    if(orb==FOLD){
      streak=clamp(streak*blockShape.z,0.,1.);
      if(layoutInfo.x>0. && (layoutInfo.w>.5 || blockCoord.z>abs(blockCoord.x))){
        float band=abs(blockCoord.y-layoutInfo.y)/layoutInfo.x;
        streak*=mix(.38,1.,smoothstep(.24,.67,band));
      }
      dye=mix(stone,veinColor,streak);
    }
    rough=.26+.12*streak;
  }
  if(style==14.)rough=.096;
  if(style==15.){
    float rim=orb==${Y(`Rose`)}.?photoUV.y:layer;
    dye=mix(vec3(.049,.0003,.003),vec3(.51,.006,.023),pow(rim,3.));
    dye*=mix(vec3(1.),accent+.35,.28);
    rough=.72;
  }
  if(style==16.)rough=.52;
  rough=clamp(rough*gloss,.045,.9);
  float nv=max(dot(N,V),0.);
  vec3 R=reflect(-V,N);
  float occlusion=mix(1.-.61*smoothstep(.4,.95,N.y),1.,cap);
  float shade=visibility(point,N);
  vec3 reflected=studio(R,rough)*fresnel(mix(vec3(.04),dye,metal),nv);
  vec3 direct=lamp(V,N,light,power,dye,metal,rough)*(.22+.78*shade);
  vec3 fill=lamp(V,N,normalize(vec3(.92,.2,.4)),tint*.78,dye,metal,rough);
  vec3 rim=lamp(V,N,normalize(vec3(.35,.66,-.78)),vec3(1.75,1.8,2.05),dye,metal,rough);
  vec3 col=(direct+fill+rim+dye*(1.-metal)*(.19+.08*N.y)+reflected)*occlusion;
  if(detail>1.5)col+=studio(normalize(R+vec3(.13,.02,.03)),rough)*.09*(.3+metal);
  if(style==11.){
    vec3 ray=refract(-V,N,1./1.54);
    vec3 transmitted=studio(ray,rough)+studio(reflect(ray,N),rough)*.43;
    float density=.55+1.75*nv+.33*grain(local*3.);
    vec3 absorption=exp(-vec3(.36,1.78,5.4)*density);
    col=direct*.55+reflected*1.35+absorption*(transmitted*2.7+vec3(.5,.22,.06));
  }
  if(style==12.){
    float band=nv*9.+.5*grain(local*4.);
    vec3 nacre=.78+.22*cos(vec3(0.,2.,4.)+band);
    col=col*nacre+studio(R,.47)*nacre*.24+pow(1.-nv,2.)*.28;
  }
  if(style==14.)col=sapphire(N,V,rough,orb==${Y(`Crown`)}.)*(.78+.22*shade);
  if(style==15.){
    float edge=pow(1.-nv,3.);
    float pile=.86+.14*hash(floor(local.xy*440.+local.z*115.));
    float rim=orb==${Y(`Rose`)}.?photoUV.y:layer;
    float translucence=max(0.,dot(-N,light));
    vec3 sheen=vec3(.64,.088,.11)*(edge+.1*translucence)*(.08+.92*rim);
    float softness=smoothstep(.43,1.,rim);
    float glint=orb==${Y(`Rose`)}.?smoothstep(.975,1.,rim):0.;
    float center=orb==${Y(`Rose`)}.?smoothstep(.08,.65,length(local.xy)):1.;
    vec3 diffuse=dye*(.25+.66*max(dot(light,N),0.)*shade+.28*rim);
    col=(diffuse+sheen+glint*vec3(.16,.018,.021))*pile*(.07+.93*softness)*(.55+.45*center)+.11*min(col,vec3(.41,.065,.081));
  }
  if(style==16.)col=magma(local,N,V,shade,rough);
  if(style>=11.)col*=mix(vec3(1.),accent+.45,.16);
  if(style==0.)col=mix(col,col*dye*1.35,.25);
  if(style==1.){
    vec3 transmitted=studio(refract(-V,N,.67),.1);
    col=transmitted*mix(dye,vec3(1.),.22)+reflected+direct*.3;
    alpha=clamp(.27+pow(1.-nv,2.)+.18*length(reflected),.3,.94);
  }
  if(style==3.)col=dye*(.48+1.83*pow(1.-nv,2.)+.28*sin(layer*13.-phase*2.))+reflected;
  if(style==5.)col=diamond(V,N)*(.7+.3*shade);
  if(style==4. || style==5. || style==7. || style==8. || style==10.)
    col*=mix(vec3(1.),.45+accent,style==5.?.29:.19);
  if(orb==FOLD && layoutInfo.x>0.)engrave(col,alpha,N,V,dye);
  gl_FragColor=vec4(film(col*(1.+beat*.4)),alpha);
  #include <colorspace_fragment>
}`;function we(e,t,n){let r={uniforms:{...n.uniforms,...e.uniforms,paint:{value:new y},base:{value:new y},last:{value:1},style:{value:0},phase:{value:0},beat:{value:0},dark:{value:0},height:{value:1},bend:{value:0},elastic:{value:1},orb:{value:0},gloss:{value:1},cursor:{value:new f},planes:{value:Array.from({length:96},()=>new c(0,0,0,0))},planeCount:{value:0},springs:{value:t.positions},photoMap:{value:null}},vertexShader:Se};return{standard:new E({...r,fragmentShader:Ce}),photo:new E({...r,fragmentShader:Ce,side:2,defines:{RELIEF:1}}),depth:new E({...r,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`,colorWrite:!1})}}var Te=class{positions=new Float32Array(32);velocity=new Float32Array(32);x=0;y=0;pressure=0;target=0;age=1;remainder=0;active=!1;push(e,t,n){this.active||(this.pressure=.7*n),this.x=e,this.y=t,this.target=n,this.age=0,this.active=!0}release(){this.target=0}reset(){this.positions.fill(0),this.velocity.fill(0),this.active=!1,this.pressure=this.target=this.remainder=0}advance(e,t){if(!this.active)return;let n=1/120,r=this.positions,i=this.velocity;for(this.remainder+=Math.min(.05,Math.max(0,e));this.remainder>=n;){this.remainder-=n,this.age+=n,!t&&this.age>.11&&this.release(),this.pressure+=(this.target-this.pressure)*.18;let e=0;for(let t=0;t<32;t++){let a=(t/31-.5)*5,o=r[Math.max(0,t-1)]+r[Math.min(31,t+1)]-2*r[t],s=this.pressure*Math.exp(-4*(a-this.y)**2);i[t]+=n*(400*o+165*(s-r[t])-7.5*i[t]),e+=Math.abs(i[t])+Math.abs(r[t])}for(let e=0;e<32;e++)r[e]+=n*i[e];if(!this.target&&e<.002&&this.pressure<.001){this.reset();break}}}};function Ee(e,t,n){let r=n/100,i=t,a=Math.sin(i),o=Math.cos(i);switch(e){case 1:return[a*.56*r,Math.sin(i*2)*.13*r,1+.065*r*o];case 2:return[a*.12*r,.08*o*r,1+.19*r*o];case 3:return[a*.34*r,o*.32*r,1+.09*r*Math.sin(2*i)];default:return[0,0,1]}}function De(e,t,n,r){return e||(t||n<=4||r<=4?1:n>=12&&r>=8?3:2)}var Oe=e({studio:()=>Ae}),ke=l.clamp;function Ae(e,r){let i=e.getContext(`webgl2`,{antialias:!0,alpha:!0});if(!i)throw Error(`WebGL 2 is unavailable. Enable graphics acceleration and reload.`);let a=new t({canvas:e,context:i,antialias:!0,alpha:!0}),c=new m,l=new y,d=new o(new ee(2,2),new E({uniforms:{tint:{value:new y},power:{value:0}},depthWrite:!1,transparent:!0,vertexShader:`varying vec2 v; void main(){v=position.xy; gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float power;
      void main(){
        float spot=pow(max(0.,1.-dot(v,v)),2.);
        gl_FragColor=vec4(tint,power*spot);
      }`}));d.frustumCulled=!1,d.renderOrder=-3;let f=re();f.renderOrder=-2,c.add(d,f);let p=new D(34,1,.1,100),h=be(),g=new Te,_=fe(),v=we(h,g,_),b=ve(v.standard);c.add(b.root);let x=0,S=1,C=!1,w=De(0,matchMedia(`(pointer:coarse)`).matches,navigator.hardwareConcurrency||4,navigator.deviceMemory??6),T=w,O=0,te=new k(0,0,-10),A=6,j=new de(3.25,.083,1.75,3,.041),{position:M,normal:N}=j.attributes;for(let e=0;e<M.count;e++){let t=M.getX(e),n=M.getZ(e),r=N.getX(e),i=N.getZ(e),a=Math.hypot(r,i),o=a?r/a:Math.sign(t)*.707,s=a?i/a:Math.sign(n)*.707;M.setX(e,t+.19*(o-Math.sign(t))),M.setZ(e,n+.19*(s-Math.sign(n)))}let P=v.standard,F=v.photo;F.side=2;let I=new o(new u,P),L=``,R=!1,z=1;function pe(e,t=!1){I.geometry.userData.texture?.dispose(),I.geometry.dispose(),I.geometry=e,I.material=t?F:P,z=Math.max(.01,e.boundingBox.max.y-e.boundingBox.min.y),R=t,L=t?``:r.name}I.layers.enable(1),c.add(I);let B=new s(j,P,60);B.frustumCulled=!1,B.layers.enable(1),c.add(B);let V=new n,H=new o(new ee(1,1),new E({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.13,.1,.075,.22*exp(-dot(v,v)*19.)+.16*exp(-dot(v,v)*56.));}`}));c.add(H);let U=!1,W=r.yaw,G=r.pitch,K=r.zoom,me=0,he=0,q=!0,J=!1,ge=!1,Y=()=>0;function X(){if(J)return;S=x||T;let t=Math.sqrt((S===1?95e4:S===2?23e5:5e6)/Math.max(1,e.clientWidth*e.clientHeight));a.setPixelRatio(Math.min(devicePixelRatio,S===1?1:2,t)),a.setSize(e.clientWidth,e.clientHeight,!1),q=!0}let Z=new ResizeObserver(X);Z.observe(e),X();function _e(t){me=requestAnimationFrame(_e);let n=ke((t-he)/1e3,0,.05);if(he=t,J||U&&!q)return;if(!U&&g.active&&(g.advance(n,C),q=!0),r.playing&&!U)!x&&T>1&&!document.hidden&&(O=n>.028?O+1:Math.max(0,O-2),O>=24&&(T--,O=0,X())),r.phase+=n*r.speed,!r.auto||ge&&!r.fold.repeat||r.name||R||ce(r.form)||le(r)||(r.yaw+=n*.23*r.speed);else if(!q&&Math.abs(W-r.yaw)+Math.abs(G-r.pitch)+Math.abs(K-r.zoom)<1e-4)return;if(U){$(e.clientWidth,e.clientHeight,!1),q=!1;return}q=!1;let i=1-Math.exp(-14*n);W+=(r.yaw-W)*i,G+=(r.pitch-G)*i,K+=(r.zoom-K)*i,$(e.clientWidth,e.clientHeight,!1)}function Q(){_.update(!R&&!r.name&&ue(r.form)?.name===`Fold`?r.fold:void 0,()=>{q=!0})}function $(t,n,i,o=r.phase,s=W,u=Y(),m=!1,_=0,y=0){if(!t||!n)return;r.name&&r.name!==L&&ne(r.name)&&pe(ie(r.name));let x=R||!!(r.name&&L===r.name);I.visible=x,Q();let C=x?void 0:ue(r.form);b.root.visible=!!C,B.visible=!x&&!C;let[ee,w]=se(r),T=R?F:P,E=T.uniforms;E.paint.value.set(ee),E.base.value.set(w),E.style.value=r.material,E.orb.value=0,E.gloss.value=r.gloss/100;let D=!R&&ae(r);E.elastic.value=D?0:r.elastic/100,E.cursor.value.set(g.x,g.y),E.exposure.value=r.exposure/100,E.photoMap.value=R?I.geometry.userData.texture:null,E.phase.value=D&&C?.name!==`Crown`?0:o,E.height.value=z,E.bend.value=D?0:r.twist/115,E.beat.value=u,E.dark.value=Number(r.dark);let O=C?.name===`Rose`?2:0;if(!R&&T.side!==O&&(T.side=v.depth.side=O,T.needsUpdate=v.depth.needsUpdate=!0),T.transparent=r.material===1,T.depthWrite=r.material!==1,c.background=m?null:l.set(r.dark?`#101117`:`#f4f3ef`),H.visible=!m&&!r.dark,d.visible=r.dark&&!m,d.material.uniforms.tint.value.set(w).convertLinearToSRGB(),d.material.uniforms.power.value=(r.material===3?.35:.16)+.1*u,f.visible=!!r.sky&&!m,f.visible){let t=f.material.uniforms;t.phase.value=o,t.beat.value=u,t.color.value.set(ee).convertLinearToSRGB(),t.sky.value=r.sky,t.scale.value=Math.max(.7,e.height/670),f.rotation.set(r.sky===2?1.06:.1,.15,o)}let k=D?1:1+u*.14,re=C?3.75:(r.layers-1)*r.spacing/100,oe=x?5.9:Math.max(5.8,re+2.25),j=t/n,[ce,M,N]=Ee(r.camera,o,r.travel);A=Math.max(oe/.9,(x?i?5.25:6:!i&&t>780?5.8:4.5)/j)*100/K,p.aspect=j,C&&j<.91&&r.camera&&(A*=1.09),p.fov=2*Math.atan(A/26)*180/Math.PI;let de=R?.19:1;if(p.position.set(ce*de,M*de,1).normalize().multiplyScalar(13/N).add(te),p.lookAt(te),_||y?p.setViewOffset(t,n,_,y,t,n):p.clearViewOffset(),p.updateProjectionMatrix(),C){let e=le(r)&&r.auto?Math.sin(o)*.16:0;E.orb.value=b.pose(C,r.form,o,s+e,G,k,r.auto,D)}if(x){I.position.set(0,.1,-10);let e=R?r.twist/2400:.35,t=R?r.auto?e*.1:0:.045;I.rotation.set(G+t*Math.cos(o),s+(r.auto?e*Math.sin(o):0),0),I.scale.set(k,k,R?r.layers/32:r.spacing/12*(.5+r.layers/64))}else if(!C){B.scale.setScalar(k),B.rotation.x=G,B.position.set(0,.12,-10),B.count=r.layers,P.uniforms.last.value=r.layers-1;for(let e=0;e<r.layers;e++){let t=e/(r.layers-1)-.5,n=Math.sin(o+t*6.28),i=1,a=1,c=0,l=0;switch(r.form){case 1:i=a=.78+.23*Math.sin(t*15-o);break;case 2:i=a=.61,c=.87*Math.cos(t*8+o),l=.87*Math.sin(t*8+o);break;case 3:i=a=.15+.91*Math.cos(t*Math.PI);break;case 4:c=.72*n,i=.78,a=.55}V.position.set(c*Math.cos(s)+l*Math.sin(s),t*re,l*Math.cos(s)-c*Math.sin(s)),V.scale.set(i,1,a),V.rotation.y=s+t*r.twist*Math.PI/180+(.14+.34*u)*n,V.updateMatrix(),B.setMatrixAt(e,V.matrix)}B.instanceMatrix.needsUpdate=!0}let fe=x?-z/2-.46:C?-2.04:-re/2*Math.cos(G)-1.45*Math.abs(Math.sin(G))-.22;H.scale.set(r.name?7:5,.83,1),H.position.set(-.16*h.uniforms.light.value.x,fe,-10.25);let U=Math.min(S-1,2);h.update(r.rig,R?0:U,x?6:oe,_*.37,y*.37),R?h.uniforms.detail.value=0:h.shadows(a,c,v.depth),a.render(c,p)}return _e(performance.now()),{editFold(e){ge=e,q=!0},quality(){return{choice:x,auto:T}},setQuality(e){e||(T=w,O=0),x=e,X()},interact(t,n,i,a){if(!r.elastic||R||U||J||ae(r))return;let o=e.clientWidth,s=e.clientHeight,c=(t-.5)*A*o/s,l=(.5-n)*A;Math.abs(c)>2.8||Math.abs(l)>2.9?(C=!1,g.release()):(C=a,g.push(c,l,i))},release(){C=!1,g.release()},setAudio(e){Y=e},usePhoto(e){pe(e,!0),q=!0},clearPhoto(){R&&(I.geometry.userData.texture?.dispose(),I.geometry.dispose(),I.geometry=new u,R=!1,q=!0)},hasPhoto(){return R},refresh(){g.active&&(!r.elastic||ae(r))&&(g.reset(),C=!1),q=!0},reset(){g.reset(),C=!1,W=r.yaw,G=r.pitch,K=r.zoom,q=!0},suspend(e){U=e,q=!0},snapshot(){return{...r,yaw:W,pitch:G}},async capture(t,n,i=!1){Q(),await _.ready();let o=e.clientWidth,s=e.clientHeight,c=a.getPixelRatio(),l=!!(t&&n);try{return t&&n?(a.setDrawingBufferSize(t,n,1),$(t,n,!0,r.phase,W,Y(),i)):$(o,s,!1,r.phase,W,Y(),i),new Promise((t,n)=>{e.toBlob(e=>e?t(e):n(Error(`PNG unavailable`)))})}finally{(l||i)&&(a.setDrawingBufferSize(o,s,c),$(o,s,!1))}},async progressive(t,n,i,o,s){Q(),await _.ready();let c=t||e.width,l=n||e.height,u=document.createElement(`canvas`);u.width=c,u.height=l;let d=u.getContext(`2d`),f=Y();J=!0;let p=S;try{S=4,a.setDrawingBufferSize(c,l,1);for(let n=0;n<12;n++){o.throwIfAborted();let a=.55*Math.sqrt((n+.5)/12),u=n*2.39996323;$(c,l,!!t,r.phase,W,f,i,a*Math.cos(u),a*Math.sin(u)),i?(d.globalCompositeOperation=`lighter`,d.globalAlpha=(n===11?24:21)/255):d.globalAlpha=1/(n+1),d.drawImage(e,0,0),s(n+1),await new Promise(e=>setTimeout(e,0))}return await new Promise((e,t)=>u.toBlob(n=>n?e(n):t(Error(`PNG unavailable`))))}finally{u.width=1,S=p,J=!1,X(),$(e.clientWidth,e.clientHeight,!1)}},async movie(t,n,i){Q(),await _.ready();let o={...r,yaw:W};J=!0;try{return a.setDrawingBufferSize(t,n,1),await i((r,i)=>{let a=oe(o,r,R);return $(t,n,!0,a.phase,a.yaw,i),e})}finally{J=!1,X(),$(e.clientWidth,e.clientHeight,!1)}},dispose(){cancelAnimationFrame(me),Z.disconnect(),_.dispose(),h.dispose(),v.depth.dispose(),b.dispose(),B.dispose(),j.dispose(),P.dispose();for(let e of[H,f,d])e.geometry.dispose(),e.material.dispose();I.geometry.userData.texture?.dispose(),I.geometry.dispose(),F.dispose(),a.dispose()}}}export{Oe as n,Ae as r,ke as t};