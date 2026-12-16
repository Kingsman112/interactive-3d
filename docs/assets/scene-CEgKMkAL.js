import{n as e}from"./rolldown-runtime-DRW34idl.js";import{t}from"./renderer-8mFjh_zb.js";import{$ as n,E as r,G as i,I as a,K as o,Kt as s,L as c,N as l,R as u,Sn as d,U as f,Wt as p,_ as m,a as h,b as g,bn as _,cn as v,en as y,et as b,gn as x,h as S,in as C,j as w,l as T,m as E,nt as ee,on as D,r as O,rt as k,s as A,sn as j,tn as M,tt as te,wn as N,x as P,xn as F}from"./webgl-CLIa6QXW.js";import{i as ne,r as re,t as ie}from"./objects-BdU666X_.js";import{A as ae,C as oe,D as se,S as I,_ as ce,j as le,u as ue,x as de}from"./preload-helper-DKQwHVPl.js";var L=new F;function R(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;L.copy(t),L[r]=0,L.normalize();let l=.5*o/(o+s),u=1-L.angleTo(e)/c;return Math.sign(L[n])===1?u*l:s/(o+s)+l+l*(1-u)}var fe=class e extends O{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new F,c=new F,l=new F(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new F,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=R(m,c,`z`,`y`,i,n),f[a+1]=1-R(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-R(m,c,`z`,`y`,i,n),f[a+1]=1-R(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-R(m,c,`x`,`z`,i,e),f[a+1]=R(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-R(m,c,`x`,`z`,i,e),f[a+1]=1-R(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-R(m,c,`x`,`y`,i,e),f[a+1]=1-R(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=R(m,c,`x`,`y`,i,e),f[a+1]=1-R(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},z=[`700 200px "Cormorant Garamond",serif`,`750 200px "Manrope Variable",sans-serif`,`700 200px "Dancing Script",cursive`,`italic 700 200px "Cormorant Garamond",serif`];function B(e,t){let{width:n,height:r}=e.canvas;e.fillStyle=`#000`,e.fillRect(0,0,n,r),e.fillStyle=e.strokeStyle=`#fff`,e.lineJoin=`round`;function i(t,r,i,a,o,s){e.save(),e.font=r,e.letterSpacing=s+`px`;let c=e.measureText(t),l=c.actualBoundingBoxLeft+c.actualBoundingBoxRight,u=c.actualBoundingBoxAscent+c.actualBoundingBoxDescent,d=Math.min(a/Math.max(1,l),o/Math.max(1,u),5);e.translate(n/2,i),e.scale(d,d);let f=(c.actualBoundingBoxLeft-c.actualBoundingBoxRight)/2,p=(c.actualBoundingBoxAscent-c.actualBoundingBoxDescent)/2;e.lineWidth=2.4,e.strokeText(t,f,p),e.fillText(t,f,p),e.restore()}let a=!!(t.inscription&&t.caption),o=!!t.ornament;if(i(t.inscription||t.caption,z[t.font],a?275:384,n-64,a?320:o?426:612,t.tracking*2),a&&i(t.caption,z[1],563,n*.76,111,23),!o)return;function s(t,n,r){e.beginPath(),e.moveTo(t-r,n),e.lineTo(t,n-r*1.14),e.lineTo(t+r,n),e.lineTo(t,n+r*1.14),e.closePath(),e.fill()}if(t.ornament===1)for(let t of[65,703]){s(n/2,t,23);for(let r of[-1,1])e.fillRect(n/2+r*49,t-4,r*332,8),s(n/2+r*411,t,10)}else{e.lineWidth=10,e.beginPath(),e.roundRect(27,26,n-54,r-52,54),e.stroke();for(let t of[60,r-60])e.fillRect(106,t-3,n-212,6)}}function pe(){let e={writing:{value:null},layoutInfo:{value:new d},ink:{value:new T},cut:{value:new _},stone:{value:new T},veinColor:{value:new T},blockShape:{value:new F(1,5,1)}},t,n=``,r=Promise.resolve();function i(i,a){let o=e;if(i&&(o.stone.value.set(i.stone),o.veinColor.value.set(i.vein),o.blockShape.value.set(i.curl/100,i.edge,i.veins/100)),!i||!(i.inscription||i.caption)){o.layoutInfo.value.x=0;return}o.layoutInfo.value.set(i.size*.0092,i.elevation/100,i.relief,i.repeat),o.ink.value.set(i.metal===5?i.enamel:ce[i.metal][1]),o.cut.value.set(i.depth/100,i.metal);let s=JSON.stringify([i.inscription,i.caption,i.font,i.tracking,i.ornament]);if(s===n)return;if(n=s,!t){let e=document.createElement(`canvas`);e.width=1536,e.height=768,t=e.getContext(`2d`,{alpha:!1}),o.writing.value=new A(e),o.writing.value.anisotropy=4}let c={...i};function l(){s===n&&t&&(B(t,c),o.writing.value.needsUpdate=!0)}l();let u=[[z[i.font],i.inscription||i.caption],[z[1],i.caption]].filter(([e,t])=>t&&!document.fonts.check(e,t));r=u.length?Promise.allSettled(u.map(([e,t])=>document.fonts.load(e,t))).then(()=>{s===n&&(l(),a())}):Promise.resolve()}return{uniforms:e,update:i,ready:()=>r,dispose(){n=``,e.writing.value?.dispose(),t=void 0}}}var V=`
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
`,H=0,U=1,W=new F,G=new a,K=new ee,me=new F,q=new j,J=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Q,this.unassigned=new Q,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new Z(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new F;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,W)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===H){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new F,t=new F,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,G.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){G.closestPointToPoint(n.point,!0,me);let e=me.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,K.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(K.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(K.distanceToPoint(l.point)<0){u.push(Y.create(o,s,c),Y.create(l,s,o),Y.create(l,c,s),Y.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(Y.create(o,c,s),Y.create(l,o,s),Y.create(l,s,c),Y.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===H&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=U;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===H&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=Y.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},Y=class e{constructor(){this.normal=new F,this.midpoint=new F,this.area=0,this.constant=0,this.outside=null,this.mark=H,this.edge=null}static create(t,n,r){let i=new e,a=new X(t,i),o=new X(n,i),s=new X(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return q.set(e.point,t.point,n.point),q.getNormal(this.normal),q.getMidpoint(this.midpoint),this.area=q.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},X=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},Z=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},Q=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},he=class extends h{constructor(e=[]){super();let t=[],n=[],i=new J().setFromPoints(e).faces;for(let e=0;e<i.length;e++){let r=i[e],a=r.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(r.normal.x,r.normal.y,r.normal.z),a=a.next}while(a!==r.edge)}this.setAttribute(`position`,new r(t,3)),this.setAttribute(`normal`,new r(n,3))}};function ge(e){let t=[new F(0,-1.55,0)];function n(e,n,r,i=0){for(let a=0;a<e;a++){let o=(a+i)*2*Math.PI/e;t.push(new F(n*Math.cos(o),r,n*Math.sin(o)))}}n(8,1.04,.98),n(8,1.61,.755,.5),n(16,2.04,.29),n(16,2.04,.18),n(8,1.25,-.57,.5);let r=new he(t),{position:i,normal:a}=r.attributes,o=new F,s=new F,c=0;for(let t=0;t<i.count;t+=3){o.fromBufferAttribute(a,t);let n=o.dot(s.fromBufferAttribute(i,t)),r=new d(o.x,o.y,o.z,n);if(!e.some(e=>Math.abs(e.x-o.x)+Math.abs(e.y-o.y)+Math.abs(e.z-o.z)<1e-4)){if(c>=e.length)throw Error(`Too many planes in the brilliant cut`);e[c++].copy(r)}}return{geo:r,count:c}}function _e(){let e=[],t=[],n=[],i=[3,4,5,5,6,7,8];for(let[r,a]of i.entries()){let o=r/(i.length-1);for(let i=0;i<a;i++){let s=e.length/3,c=i*2*Math.PI/a+r*2.39996,l=c*7.3+r,u=.17+o*1.84+.065*o*Math.sin(l);for(let r=0;r<=22;r++)for(let i=0;i<=30;i++){let d=Math.PI*(i/30-.5),f=Math.sin(d),p=1-Math.cos(d),m=r/22*(1-.32*p),h=m**7,g=c+f*((1.98-.44*o)*Math.PI/a)*(.58+.42*Math.sin(m*1.76))+(.33+.64*(1-o))*(1-m),_=.09*Math.sin(3*f+l)+.032*Math.sin(7*f+2*l),v=u*(.03+.63*m+.34*m*m*m)+(.095+.14*o)*m*f+(.025+.157*o)*h*(.6+.4*Math.cos(4*f+l))+.026*m*m*Math.sin(5*f+l),y=1.12-.86*o*o-.23*f*f+_-.12*f,b=-1.09+.16*o+Math.sin(m*(1.33+.42*o))*(y+1.09-.16*o)-h*(.03+.14*o)*(1+.32*Math.sin(5*f+l))+.08*m*Math.cos(l);if(e.push(v*Math.cos(g),v*Math.sin(g),b),t.push(i/30,m),r>0&&i>0){let e=s+r*31+i;n.push(e-30-2,e-1,e,e-30-2,e,e-30-1)}}}}let a=new h;return a.setAttribute(`position`,new r(e,3)),a.setAttribute(`uv`,new r(t,2)),a.setIndex(n),a.computeVertexNormals(),a}var $=e=>I.findIndex(t=>t.name===e)+1,ve=class extends E{constructor(){super()}getPoint(e,t=new F){let n=e*2*Math.PI;return t.set(Math.sin(n)+2*Math.sin(2*n),Math.cos(n)-2*Math.cos(2*n),-1.04*Math.sin(3*n)).multiplyScalar(.55)}},ye=[.39,.14,.24,.46,.18,.31,.12,.42,.2],be=new i;function xe(e,t,n){e.setMatrixAt(0,be.makeScale(1.08,1.08,1.08)),ye.forEach((r,i)=>{let a=2*Math.PI*i/ye.length+t,o=1.72+.055*Math.sin(t*2+i*3),s=.4*Math.sin(a*2+t)+.12*Math.sin(i+t),c=n?r:r*(1+.06*Math.cos(t*2+i));e.setMatrixAt(i+1,be.makeScale(c,c,c).setPosition(o*Math.cos(a),o*Math.sin(a),s))}),e.instanceMatrix.needsUpdate=!0}function Se(e){let t=new w;t.position.set(0,.13,-10);let n=new C(1.74,144,96),r,i,a,s,c,u=new o(n,e);return u.layers.enable(1),t.add(u),{root:t,pose(o,d,f,p,m,h,g,_){let y=o.name;if(u.visible=y!==`Drift`,y===`Drift`)a||(a=new l(new C(1,56,36),e,ye.length+1),a.instanceMatrix.setUsage(P),a.layers.enable(1),a.frustumCulled=!1,t.add(a)),xe(a,f,_);else if(y===`Halo`)u.geometry=r??=new D(1.34,.53,72,208);else if(y===`Knot`)u.geometry=i??=new v(new ve,336,.355,48,!0);else if(y===`Crown`){if(!s){let t=ge(e.uniforms.planes.value);s=t.geo,e.uniforms.planeCount.value=t.count}u.geometry=s}else y===`Rose`?u.geometry=c??=_e():u.geometry=n;a&&(a.visible=!u.visible);let b=g&&le(d);return t.rotation.set(m+(b?.14*Math.sin(f):0),p+(b?.31*Math.sin(f):0),b?.27*Math.cos(f):0),t.scale.setScalar(h),$(y)},dispose(){n.dispose(),r?.dispose(),i?.dispose(),s?.dispose(),c?.dispose(),a?.geometry.dispose(),a?.dispose()}}}var Ce=`
vec2 dewSection(float h){
  return vec2(.21*h*h*sin(phase),1.44*(1.-.43*h+.035*sin(phase*2.+5.*h)));
}
vec3 dewPosition(vec3 d){
  vec2 section=dewSection(d.y);
  return vec3(d.x*section.y+section.x,1.94*d.y,d.z*section.y);
}`,we=`
${Ce}
const float FOLD=${$(`Fold`)}.;
uniform vec3 blockShape;
uniform vec4 layoutInfo;
vec3 unroll(vec3 p){
  vec3 d=normalize(p);
  vec3 v=pow(abs(d),vec3(blockShape.y));
  return d/pow(v.x+v.y+v.z,1./blockShape.y);
}
const float CROWN=${$(`Crown`)}.;
const float MERCURY=${$(`Mercury`)}.;
const float HALO=${$(`Halo`)}.;
const float LOTUS=${$(`Lotus`)}.;
const float DRIFT=${$(`Drift`)}.;
const float KNOT=${$(`Knot`)}.;
const float FERRO=${$(`Ferro`)}.;
vec3 sculpt(vec3 p){
  if(orb==${$(`Rose`)}.){
    float r=length(p.xy);
    float open=.5+.5*sin(phase);
    float tip=smoothstep(-.85,.6,p.z);
    float flare=clamp(r*.45,0.,1.);
    p.xy*=.81+.16*open+.022*cos(phase*2.+p.z*2.5);
    p.z+=(.5-open)*flare*.77+tip*.035*cos(phase*2.+p.x*2.);
    return p;
  }
  if(orb==${$(`Ember`)}.){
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
  if(orb==${$(`Dew`)}.)return dewPosition(normalize(p));
  if(orb==${$(`Shell`)}.) {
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
`,Te=`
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

${Ce}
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
  if(orb==${$(`Dew`)}. && detail>.5)depth=dropletExit(ray,normalExit);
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
`;function Ee(e){let t=[],n=0;for(let r=0;r<=8;r++){let i=384>>r,a=Math.max(1,192>>r),o=n+i*a;t.push({width:i,height:a,data:e.subarray(n,o)}),n=o}if(n!==e.length)throw Error(`Invalid studio lighting data`);let r=t[0],i=new m(r.data,r.width,r.height,p);return i.mipmaps=t,i.wrapS=s,i.minFilter=u,i.magFilter=c,i.needsUpdate=!0,i}function De(){let e=new Uint8Array(64**3),t=87437;for(let n=0;n<e.length;n++)t=Math.imul(1664525,t)+0x3c6ef35f>>>0,e[n]=t>>>24;let n=new S(e,64,64,64);return n.format=p,n.wrapS=n.wrapT=n.wrapR=s,n.minFilter=u,n.magFilter=c,n.generateMipmaps=!0,n.needsUpdate=!0,n}var Oe=new URL(`studio-C5lxxb24.bin`,import.meta.url).href,ke=[{key:[-.68,1,.64],color:[3.9,3.7,3.45],tint:[.92,.97,1.12]},{key:[.94,.65,.35],color:[5.6,3.3,1.8],tint:[1.24,.87,.68]},{key:[-.9,.51,.22],color:[2.25,3.7,6.2],tint:[.73,.95,1.42]},{key:[.25,.86,-.55],color:[5.2,5.8,6],tint:[.87,.9,1.25]}];function Ae(){let e=new b(-4,4,4,-4,.1,44);e.layers.set(1);let t=new F(0,0,-10),n,r={light:{value:new F},power:{value:new F},tint:{value:new F},sunMatrix:{value:new i},shadowMapDepth:{value:null},probe:{value:null},hasProbe:{value:!1},noiseMap:{value:De()},detail:{value:0},shadowStep:{value:0},exposure:{value:1}},a=!1;return{uniforms:r,ready:fetch(Oe).then(async e=>{if(!e.ok)throw Error(e.statusText);let t=new Uint8Array(await e.arrayBuffer());a||(r.probe.value=Ee(t),r.hasProbe.value=!0)}).catch(e=>console.warn(`Using fallback studio lighting`,e)),update(i,a,o,s=0,c=0){let{key:l,color:u,tint:d}=ke[i],f=r.light.value.fromArray(l);f.x+=s,f.z+=c,f.normalize(),r.power.value.fromArray(u),r.tint.value.fromArray(d),r.detail.value=a;let p=a>=2?2048:1024;if(a===0){r.shadowMapDepth.value=null,n?.dispose(),n=void 0;return}n&&n.width===p||(n?.dispose(),n=new N(p,p,{depthTexture:new g(p,p,x)}));let m=Math.max(3.45,o*.59);e.left=e.bottom=-m,e.top=e.right=m,e.position.copy(f).multiplyScalar(20).add(t),e.lookAt(t),e.updateMatrixWorld(),e.updateProjectionMatrix(),r.sunMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.shadowMapDepth.value=n.depthTexture,r.shadowStep.value=1/p},shadows(t,r,i){if(!n)return;let a=t.getRenderTarget();r.overrideMaterial=i;try{t.setRenderTarget(n),t.render(r,e)}finally{r.overrideMaterial=null,t.setRenderTarget(a)}},dispose(){a=!0,n?.dispose(),r.probe.value?.dispose(),r.noiseMap.value.dispose()}}}var je=`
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
`,Me=`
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
${we}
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
}`,Ne=`
varying vec3 n,point,local;
varying float cap,layer;
varying vec2 photoUV;
uniform vec3 paint,base;
uniform float style,phase,beat,dark,orb,gloss;
uniform sampler2D photoMap;
`+je+V+`
const float FOLD=${$(`Fold`)}.;
// Continuous stone grain anchored in object space.
float grain(vec3 p){
  return sin(p.x+sin(p.y))*cos(p.y+sin(p.z))*sin(p.z+cos(p.x));
}
${Te}
void main(){
  vec3 N=normalize(n), V=normalize(cameraPosition-point);
  if(orb==${$(`Rose`)}. && !gl_FrontFacing)N=-N;
  if(orb==${$(`Crown`)}.)N=normalize(cross(dFdx(point),dFdy(point)));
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
    vec3 p=orb==FOLD?blockCoord*1.37:local;
    float mineral=marble(p);
    float amount=orb==FOLD?blockShape.z:1.;
    if(orb==FOLD && layoutInfo.x>0. && (layoutInfo.w>.5 || blockCoord.z>abs(blockCoord.x))){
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
    N=bump(N,.00028*grit+.00055*streak+.0016*noise3(p*5.));
  }
  if(style==14. || style==5.)rough=style==5.?.058:.079;
  if(style==15.){
    float rim=orb==${$(`Rose`)}.?photoUV.y:layer;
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
    col=orb==${$(`Crown`)}.?brilliantCut(N,V,rough,diamond):jewelFinish(V,N,rough,diamond);
    col*=.78+.22*shade;
  }else if(style==15.){
    bool petal=orb==${$(`Rose`)}.;
    col=velvet(N,V,dye,rough,shade,petal?photoUV.y:layer,petal);
  }else if(style==16.){
    col=magma(local,N,V,shade,rough);
  }else{
    vec3 F=fresnel(mix(vec3(.04),dye,metal),nv);
    vec3 reflected=studio(R,rough)*F*(1.-rough*rough*.44);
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
}`;function Pe(e,t,n){let r={uniforms:{...n.uniforms,...e.uniforms,paint:{value:new T},base:{value:new T},last:{value:1},style:{value:0},phase:{value:0},beat:{value:0},dark:{value:0},height:{value:1},bend:{value:0},elastic:{value:1},orb:{value:0},gloss:{value:1},cursor:{value:new _},planes:{value:Array.from({length:96},()=>new d(0,0,0,0))},planeCount:{value:0},springs:{value:t.positions},photoMap:{value:null}},vertexShader:Me};return{standard:new M({...r,fragmentShader:Ne}),photo:new M({...r,fragmentShader:Ne,side:2,defines:{RELIEF:1}}),depth:new M({...r,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`,colorWrite:!1})}}var Fe=class{positions=new Float32Array(32);velocity=new Float32Array(32);x=0;y=0;pressure=0;target=0;age=1;remainder=0;active=!1;push(e,t,n){this.active||(this.pressure=.7*n),this.x=e,this.y=t,this.target=n,this.age=0,this.active=!0}release(){this.target=0}reset(){this.positions.fill(0),this.velocity.fill(0),this.active=!1,this.pressure=this.target=this.remainder=0}advance(e,t){if(!this.active)return;let n=1/120,r=this.positions,i=this.velocity;for(this.remainder+=Math.min(.05,Math.max(0,e));this.remainder>=n;){this.remainder-=n,this.age+=n,!t&&this.age>.11&&this.release(),this.pressure+=(this.target-this.pressure)*.18;let e=0;for(let t=0;t<32;t++){let a=(t/31-.5)*5,o=r[Math.max(0,t-1)]+r[Math.min(31,t+1)]-2*r[t],s=this.pressure*Math.exp(-4*(a-this.y)**2);i[t]+=n*(400*o+165*(s-r[t])-7.5*i[t]),e+=Math.abs(i[t])+Math.abs(r[t])}for(let e=0;e<32;e++)r[e]+=n*i[e];if(!this.target&&e<.002&&this.pressure<.001){this.reset();break}}}};function Ie(e,t,n){let r=n/100,i=t,a=Math.sin(i),o=Math.cos(i);switch(e){case 1:return[a*.56*r,Math.sin(i*2)*.13*r,1+.065*r*o];case 2:return[a*.12*r,.08*o*r,1+.19*r*o];case 3:return[a*.34*r,o*.32*r,1+.09*r*Math.sin(2*i)];default:return[0,0,1]}}function Le(e,t,n,r){return e||(t||n<=4||r<=4?1:n>=12&&r>=8?3:2)}var Re=e({studio:()=>Be}),ze=f.clamp;function Be(e,r){let i=e.getContext(`webgl2`,{antialias:!0,alpha:!0});if(!i)throw Error(`WebGL 2 is unavailable. Enable graphics acceleration and reload.`);let a=new t({canvas:e,context:i,antialias:!0,alpha:!0}),s=new y,c=new T,u=new o(new k(2,2),new M({uniforms:{tint:{value:new T},power:{value:0}},depthWrite:!1,transparent:!0,vertexShader:`varying vec2 v; void main(){v=position.xy; gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float power;
      void main(){
        float spot=pow(max(0.,1.-dot(v,v)),2.);
        gl_FragColor=vec4(tint,power*spot);
      }`}));u.frustumCulled=!1,u.renderOrder=-3;let d=re();d.renderOrder=-2,s.add(u,d);let f=new te(34,1,.1,100),p=Ae(),m=new Fe,g=pe(),_=Pe(p,m,g),v=Se(_.standard);s.add(v.root);let b=0,x=1,S=!1,C=Le(0,matchMedia(`(pointer:coarse)`).matches,navigator.hardwareConcurrency||4,navigator.deviceMemory??6),w=C,E=0,ee=new F(0,0,-10),D=6,O=new fe(3.25,.083,1.75,3,.041),{position:A,normal:j}=O.attributes;for(let e=0;e<A.count;e++){let t=A.getX(e),n=A.getZ(e),r=j.getX(e),i=j.getZ(e),a=Math.hypot(r,i),o=a?r/a:Math.sign(t)*.707,s=a?i/a:Math.sign(n)*.707;A.setX(e,t+.19*(o-Math.sign(t))),A.setZ(e,n+.19*(s-Math.sign(n)))}let N=_.standard,P=_.photo;P.side=2;let I=new o(new h,N),ce=``,L=!1,R=1;function z(e,t=!1){I.geometry.userData.texture?.dispose(),I.geometry.dispose(),I.geometry=e,I.material=t?P:N,R=Math.max(.01,e.boundingBox.max.y-e.boundingBox.min.y),L=t,ce=t?``:r.name}I.layers.enable(1),s.add(I);let B=new l(O,N,60);B.frustumCulled=!1,B.layers.enable(1),s.add(B);let V=new n,H=new o(new k(1,1),new M({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.13,.1,.075,.22*exp(-dot(v,v)*19.)+.16*exp(-dot(v,v)*56.));}`}));s.add(H);let U=!1,W=r.yaw,G=r.pitch,K=r.zoom,me=0,q=0,J=!0;p.ready.then(()=>{J=!0});let Y=!1,X=!1,Z=()=>0;function Q(){if(Y)return;x=b||w;let t=Math.sqrt((x===1?95e4:x===2?23e5:5e6)/Math.max(1,e.clientWidth*e.clientHeight));a.setPixelRatio(Math.min(devicePixelRatio,x===1?1:2,t)),a.setSize(e.clientWidth,e.clientHeight,!1),J=!0}let he=new ResizeObserver(Q);he.observe(e),Q();function ge(t){me=requestAnimationFrame(ge);let n=ze((t-q)/1e3,0,.05);if(q=t,Y||U&&!J)return;if(!U&&m.active&&(m.advance(n,S),J=!0),r.playing&&!U)!b&&w>1&&!document.hidden&&(E=n>.028?E+1:Math.max(0,E-2),E>=24&&(w--,E=0,Q())),r.phase+=n*r.speed,!r.auto||X&&!r.fold.repeat||r.name||L||le(r.form)||ue(r)||(r.yaw+=n*.23*r.speed);else if(!J&&Math.abs(W-r.yaw)+Math.abs(G-r.pitch)+Math.abs(K-r.zoom)<1e-4)return;if(U){$(e.clientWidth,e.clientHeight,!1),J=!1;return}J=!1;let i=1-Math.exp(-14*n);W+=(r.yaw-W)*i,G+=(r.pitch-G)*i,K+=(r.zoom-K)*i,$(e.clientWidth,e.clientHeight,!1)}function _e(){g.update(!L&&!r.name&&de(r.form)?.name===`Fold`?r.fold:void 0,()=>{J=!0})}function $(t,n,i,o=r.phase,l=W,h=Z(),g=!1,y=0,b=0){if(!t||!n)return;r.name&&r.name!==ce&&ne(r.name)&&z(ie(r.name));let S=L||!!(r.name&&ce===r.name);I.visible=S,_e();let C=S?void 0:de(r.form);v.root.visible=!!C,B.visible=!S&&!C;let[w,T]=se(r),E=L?P:N,O=E.uniforms;O.paint.value.set(w),O.base.value.set(T),O.style.value=r.material,O.orb.value=0,O.gloss.value=r.gloss/100;let k=!L&&ae(r);O.elastic.value=k?0:r.elastic/100,O.cursor.value.set(m.x,m.y),O.exposure.value=r.exposure/100,O.photoMap.value=L?I.geometry.userData.texture:null,O.phase.value=k&&C?.name!==`Crown`?0:o,O.height.value=R,O.bend.value=k?0:r.twist/115,O.beat.value=h,O.dark.value=Number(r.dark);let A=C?.name===`Rose`?2:0;if(!L&&E.side!==A&&(E.side=_.depth.side=A,E.needsUpdate=_.depth.needsUpdate=!0),E.transparent=r.material===1,E.depthWrite=r.material!==1,s.background=g?null:c.set(r.dark?`#101117`:`#f4f3ef`),H.visible=!g&&!r.dark,u.visible=r.dark&&!g,u.material.uniforms.tint.value.set(T).convertLinearToSRGB(),u.material.uniforms.power.value=(r.material===3?.35:.16)+.1*h,d.visible=!!r.sky&&!g,d.visible){let t=d.material.uniforms;t.phase.value=o,t.beat.value=h,t.color.value.set(w).convertLinearToSRGB(),t.sky.value=r.sky,t.scale.value=Math.max(.7,e.height/670),d.rotation.set(r.sky===2?1.06:.1,.15,o)}let j=k?1:1+h*.14,M=C?3.75:(r.layers-1)*r.spacing/100,te=S?5.9:Math.max(5.8,M+2.25),F=t/n,[re,oe,le]=Ie(r.camera,o,r.travel);D=Math.max(te/.9,(S?i?5.25:6:!i&&t>780?5.8:4.5)/F)*100/K,f.aspect=F,C&&F<.91&&r.camera&&(D*=1.09),f.fov=2*Math.atan(D/26)*180/Math.PI;let fe=L?.19:1;if(f.position.set(re*fe,oe*fe,1).normalize().multiplyScalar(13/le).add(ee),f.lookAt(ee),y||b?f.setViewOffset(t,n,y,b,t,n):f.clearViewOffset(),f.updateProjectionMatrix(),C){let e=ue(r)&&r.auto?Math.sin(o)*.16:0;O.orb.value=v.pose(C,r.form,o,l+e,G,j,r.auto,k)}if(S){I.position.set(0,.1,-10);let e=L?r.twist/2400:.35,t=L?r.auto?e*.1:0:.045;I.rotation.set(G+t*Math.cos(o),l+(r.auto?e*Math.sin(o):0),0),I.scale.set(j,j,L?r.layers/32:r.spacing/12*(.5+r.layers/64))}else if(!C){B.scale.setScalar(j),B.rotation.x=G,B.position.set(0,.12,-10),B.count=r.layers,N.uniforms.last.value=r.layers-1;for(let e=0;e<r.layers;e++){let t=e/(r.layers-1)-.5,n=Math.sin(o+t*6.28),i=1,a=1,s=0,c=0;switch(r.form){case 1:i=a=.78+.23*Math.sin(t*15-o);break;case 2:i=a=.61,s=.87*Math.cos(t*8+o),c=.87*Math.sin(t*8+o);break;case 3:i=a=.15+.91*Math.cos(t*Math.PI);break;case 4:s=.72*n,i=.78,a=.55}V.position.set(s*Math.cos(l)+c*Math.sin(l),t*M,c*Math.cos(l)-s*Math.sin(l)),V.scale.set(i,1,a),V.rotation.y=l+t*r.twist*Math.PI/180+(.14+.34*h)*n,V.updateMatrix(),B.setMatrixAt(e,V.matrix)}B.instanceMatrix.needsUpdate=!0}let pe=S?-R/2-.46:C?-2.04:-M/2*Math.cos(G)-1.45*Math.abs(Math.sin(G))-.22;H.scale.set(r.name?7:5,.83,1),H.position.set(-.16*p.uniforms.light.value.x,pe,-10.25);let U=Math.min(x-1,2);p.update(r.rig,L?0:U,S?6:te,y*.37,b*.37),L?p.uniforms.detail.value=0:p.shadows(a,s,_.depth),a.render(s,f)}return ge(performance.now()),{editFold(e){X=e,J=!0},quality(){return{choice:b,auto:w}},setQuality(e){e||(w=C,E=0),b=e,Q()},interact(t,n,i,a){if(!r.elastic||L||U||Y||ae(r))return;let o=e.clientWidth,s=e.clientHeight,c=(t-.5)*D*o/s,l=(.5-n)*D;Math.abs(c)>2.8||Math.abs(l)>2.9?(S=!1,m.release()):(S=a,m.push(c,l,i))},release(){S=!1,m.release()},setAudio(e){Z=e},usePhoto(e){z(e,!0),J=!0},clearPhoto(){L&&(I.geometry.userData.texture?.dispose(),I.geometry.dispose(),I.geometry=new h,L=!1,J=!0)},hasPhoto(){return L},refresh(){m.active&&(!r.elastic||ae(r))&&(m.reset(),S=!1),J=!0},reset(){m.reset(),S=!1,W=r.yaw,G=r.pitch,K=r.zoom,J=!0},suspend(e){U=e,J=!0},snapshot(){return{...r,yaw:W,pitch:G}},async capture(t,n,i=!1){_e(),await Promise.all([g.ready(),p.ready]);let o=e.clientWidth,s=e.clientHeight,c=a.getPixelRatio(),l=!!(t&&n);try{return t&&n?(a.setDrawingBufferSize(t,n,1),$(t,n,!0,r.phase,W,Z(),i)):$(o,s,!1,r.phase,W,Z(),i),new Promise((t,n)=>{e.toBlob(e=>e?t(e):n(Error(`PNG unavailable`)))})}finally{(l||i)&&(a.setDrawingBufferSize(o,s,c),$(o,s,!1))}},async progressive(t,n,i,o,s){_e(),await Promise.all([g.ready(),p.ready]);let c=t||e.width,l=n||e.height,u=document.createElement(`canvas`);u.width=c,u.height=l;let d=u.getContext(`2d`),f=Z();Y=!0;let m=x;try{x=4,a.setDrawingBufferSize(c,l,1);for(let n=0;n<12;n++){o.throwIfAborted();let a=.55*Math.sqrt((n+.5)/12),u=n*2.39996323;$(c,l,!!t,r.phase,W,f,i,a*Math.cos(u),a*Math.sin(u)),i?(d.globalCompositeOperation=`lighter`,d.globalAlpha=(n===11?24:21)/255):d.globalAlpha=1/(n+1),d.drawImage(e,0,0),s(n+1),await new Promise(e=>setTimeout(e,0))}return await new Promise((e,t)=>u.toBlob(n=>n?e(n):t(Error(`PNG unavailable`))))}finally{u.width=1,x=m,Y=!1,Q(),$(e.clientWidth,e.clientHeight,!1)}},async movie(t,n,i){_e(),await Promise.all([g.ready(),p.ready]);let o={...r,yaw:W};Y=!0;try{return a.setDrawingBufferSize(t,n,1),await i((r,i)=>{let a=oe(o,r,L);return $(t,n,!0,a.phase,a.yaw,i),e})}finally{Y=!1,Q(),$(e.clientWidth,e.clientHeight,!1)}},dispose(){cancelAnimationFrame(me),he.disconnect(),g.dispose(),p.dispose(),_.depth.dispose(),v.dispose(),B.dispose(),O.dispose(),N.dispose();for(let e of[H,d,u])e.geometry.dispose(),e.material.dispose();I.geometry.userData.texture?.dispose(),I.geometry.dispose(),P.dispose(),a.dispose()}}}export{Re as n,Be as r,ze as t};