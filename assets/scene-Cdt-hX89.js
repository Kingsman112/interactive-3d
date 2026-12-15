import{n as e}from"./rolldown-runtime-DRW34idl.js";import{t}from"./renderer-BVoLlkuW.js";import{$ as n,A as r,H as i,V as a,X as o,Xt as s,Y as c,Z as l,Zt as u,_n as d,a as f,en as p,l as m,ln as h,mn as g,pn as ee,r as _,y as v,z as y}from"./webgl-DDkRB6xe.js";import{i as te,r as b,t as ne}from"./objects-bqVpe237.js";import{d as x,p as re}from"./preload-helper-DKdh22XC.js";var S=new g;function C(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;S.copy(t),S[r]=0,S.normalize();let l=.5*o/(o+s),u=1-S.angleTo(e)/c;return Math.sign(S[n])===1?u*l:s/(o+s)+l+l*(1-u)}var w=class e extends _{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new g,c=new g,l=new g(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new g,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=C(m,c,`z`,`y`,i,n),f[a+1]=1-C(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-C(m,c,`z`,`y`,i,n),f[a+1]=1-C(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-C(m,c,`x`,`z`,i,e),f[a+1]=C(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-C(m,c,`x`,`z`,i,e),f[a+1]=1-C(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-C(m,c,`x`,`y`,i,e),f[a+1]=1-C(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=C(m,c,`x`,`y`,i,e),f[a+1]=1-C(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},T=[{key:[-.68,1,.64],color:[3.9,3.7,3.45],tint:[.92,.97,1.12]},{key:[.94,.65,.35],color:[5.6,3.3,1.8],tint:[1.24,.87,.68]},{key:[-.9,.51,.22],color:[2.25,3.7,6.2],tint:[.73,.95,1.42]},{key:[.25,.86,-.55],color:[5.2,5.8,6],tint:[.87,.9,1.25]}];function E(){let e=new o(-4,4,4,-4,.1,44);e.layers.set(1);let t=new g(0,0,-10),n,r={light:{value:new g},power:{value:new g},tint:{value:new g},sunMatrix:{value:new a},shadowMapDepth:{value:null},detail:{value:0},shadowStep:{value:0},exposure:{value:1}};return{uniforms:r,update(i,a,o,s=0,c=0){let{key:l,color:u,tint:f}=T[i],p=r.light.value.fromArray(l);p.x+=s,p.z+=c,p.normalize(),r.power.value.fromArray(u),r.tint.value.fromArray(f),r.detail.value=a;let m=a>=2?2048:1024;if(a===0){r.shadowMapDepth.value=null,n?.dispose(),n=void 0;return}n&&n.width===m||(n?.dispose(),n=new d(m,m,{depthTexture:new v(m,m,h)}));let g=Math.max(3.45,o*.59);e.left=e.bottom=-g,e.top=e.right=g,e.position.copy(p).multiplyScalar(20).add(t),e.lookAt(t),e.updateMatrixWorld(),e.updateProjectionMatrix(),r.sunMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.shadowMapDepth.value=n.depthTexture,r.shadowStep.value=1/m},shadows(t,r,i){if(!n)return;let a=t.getRenderTarget();r.overrideMaterial=i;try{t.setRenderTarget(n),t.render(r,e)}finally{r.overrideMaterial=null,t.setRenderTarget(a)}},dispose(){n?.dispose()}}}var D=`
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
`,O=`
varying vec3 n,point,local;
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
vec3 surface(vec3 p){
  if(orb>.5){
    vec3 d=normalize(p);
    float waves=sin(d.x*3.8+phase)*cos(d.y*4.1-phase)*cos(d.z*3.+phase);
    p=d*(1.74+.27*waves+.12*sin(d.z*5.+phase*2.)+.08*cos(d.x*4.+phase));
  }
  vec3 q=(modelMatrix*vec4(p,1.)).xyz;
  vec2 delta=q.xy-cursor;
  float force=pressure(q);
  float radial=exp(-2.*delta.x*delta.x);
  q.xy+=force*(.06*cursor+.19*delta*radial);
  q.z-=force*.52*radial;
  if(style==6.)q.z+=.11*sin(q.x*2.1+q.y*1.5+phase)*cos(q.y*3.-phase);
  return q;
}
void main(){
  vec3 p=position;
  local=position;
  photoUV=uv;
  #ifdef USE_INSTANCING
    mat3 m=mat3(instanceMatrix);
    n=mat3(modelMatrix)*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
    layer=float(gl_InstanceID)/last;
    cap=float(float(gl_InstanceID)==last);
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
    vec3 d=normalize(position);
    vec3 u=normalize(cross(d,abs(d.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));
    vec3 v=cross(d,u);
    // Differentiate the deformed sphere along its two tangents, including touch.
    n=normalize(cross(surface(p+u*.003)-point,surface(p+v*.003)-point));
  }else{
    vec2 delta=point.xy-cursor;
    n.xy-=pressure(point)*exp(-2.*delta.x*delta.x)*delta*1.6;
    if(style==6.)n.xy+=.16*vec2(sin(point.x*2.1+point.y*1.5+phase),cos(point.x*2.-phase+point.y*2.));
  }
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`,k=`
varying vec3 n,point,local;
varying float cap,layer;
varying vec2 photoUV;
uniform vec3 paint,base;
uniform float style,phase,beat,dark,orb,gloss;
uniform sampler2D photoMap;
`+D+`
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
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
  gl_FragColor=vec4(film(col*(1.+beat*.4)),alpha);
  #include <colorspace_fragment>
}`;function ie(e,t){let n={uniforms:{...e.uniforms,paint:{value:new m},base:{value:new m},last:{value:1},style:{value:0},phase:{value:0},beat:{value:0},dark:{value:0},height:{value:1},bend:{value:0},elastic:{value:1},orb:{value:0},gloss:{value:1},cursor:{value:new ee},springs:{value:t.positions},photoMap:{value:null}},vertexShader:O};return{standard:new u({...n,fragmentShader:k}),photo:new u({...n,fragmentShader:k,side:2,defines:{RELIEF:1}}),depth:new u({...n,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`,colorWrite:!1})}}var ae=class{positions=new Float32Array(32);velocity=new Float32Array(32);x=0;y=0;pressure=0;target=0;age=1;remainder=0;active=!1;push(e,t,n){this.active||(this.pressure=.7*n),this.x=e,this.y=t,this.target=n,this.age=0,this.active=!0}release(){this.target=0}reset(){this.positions.fill(0),this.velocity.fill(0),this.active=!1,this.pressure=this.target=this.remainder=0}advance(e,t){if(!this.active)return;let n=1/120,r=this.positions,i=this.velocity;for(this.remainder+=Math.min(.05,Math.max(0,e));this.remainder>=n;){this.remainder-=n,this.age+=n,!t&&this.age>.11&&this.release(),this.pressure+=(this.target-this.pressure)*.18;let e=0;for(let t=0;t<32;t++){let a=(t/31-.5)*5,o=r[Math.max(0,t-1)]+r[Math.min(31,t+1)]-2*r[t],s=this.pressure*Math.exp(-4*(a-this.y)**2);i[t]+=n*(400*o+165*(s-r[t])-7.5*i[t]),e+=Math.abs(i[t])+Math.abs(r[t])}for(let e=0;e<32;e++)r[e]+=n*i[e];if(!this.target&&e<.002&&this.pressure<.001){this.reset();break}}}};function oe(e,t,n){let r=n/100,i=t,a=Math.sin(i),o=Math.cos(i);switch(e){case 1:return[a*.56*r,Math.sin(i*2)*.13*r,1+.065*r*o];case 2:return[a*.12*r,.08*o*r,1+.19*r*o];case 3:return[a*.34*r,o*.32*r,1+.09*r*Math.sin(2*i)];default:return[0,0,1]}}function se(e,t,n,r){return e||(t||n<=4||r<=4?1:n>=12&&r>=8?3:2)}var A=e({studio:()=>j}),ce=y.clamp;function j(e,a){let o=e.getContext(`webgl2`,{antialias:!0,alpha:!0});if(!o)throw Error(`WebGL 2 is unavailable. Enable graphics acceleration and reload.`);let d=new t({canvas:e,context:o,antialias:!0,alpha:!0}),h=new s,ee=new m,_=new i(new n(2,2),new u({uniforms:{tint:{value:new m},power:{value:0}},depthWrite:!1,transparent:!0,vertexShader:`varying vec2 v; void main(){v=position.xy; gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float power;
      void main(){
        float spot=pow(max(0.,1.-dot(v,v)),2.);
        gl_FragColor=vec4(tint,power*spot);
      }`}));_.frustumCulled=!1,_.renderOrder=-3;let v=b();v.renderOrder=-2,h.add(_,v);let y=new l(34,1,.1,100),S=E(),C=new ae,T=ie(S,C),D=new i(new p(1.74,144,96),T.standard);D.layers.enable(1),h.add(D);let O=0,k=1,A=!1,j=se(0,matchMedia(`(pointer:coarse)`).matches,navigator.hardwareConcurrency||4,navigator.deviceMemory??6),M=j,N=0,le=new g(0,0,-10),P=6,F=new w(3.25,.083,1.75,3,.041),{position:I,normal:ue}=F.attributes;for(let e=0;e<I.count;e++){let t=I.getX(e),n=I.getZ(e),r=ue.getX(e),i=ue.getZ(e),a=Math.hypot(r,i),o=a?r/a:Math.sign(t)*.707,s=a?i/a:Math.sign(n)*.707;I.setX(e,t+.19*(o-Math.sign(t))),I.setZ(e,n+.19*(s-Math.sign(n)))}let L=T.standard,R=T.photo;R.side=2;let z=new i(new f,L),B=``,V=!1,de=1;function fe(e,t=!1){z.geometry.userData.texture?.dispose(),z.geometry.dispose(),z.geometry=e,z.material=t?R:L,de=Math.max(.01,e.boundingBox.max.y-e.boundingBox.min.y),V=t,B=t?``:a.name}z.layers.enable(1),h.add(z);let H=new r(F,L,60);H.frustumCulled=!1,H.layers.enable(1),h.add(H);let U=new c,W=new i(new n(1,1),new u({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.13,.1,.075,.22*exp(-dot(v,v)*19.)+.16*exp(-dot(v,v)*56.));}`}));h.add(W);let G=!1,K=a.yaw,q=a.pitch,J=a.zoom,pe=0,me=0,Y=!0,X=!1,Z=()=>0;function Q(){if(X)return;k=O||M;let t=Math.sqrt((k===1?95e4:k===2?23e5:5e6)/Math.max(1,e.clientWidth*e.clientHeight));d.setPixelRatio(Math.min(devicePixelRatio,k===1?1:2,t)),d.setSize(e.clientWidth,e.clientHeight,!1),Y=!0}let he=new ResizeObserver(Q);he.observe(e),Q();function ge(t){pe=requestAnimationFrame(ge);let n=ce((t-me)/1e3,0,.05);if(me=t,X||G&&!Y)return;if(!G&&C.active&&(C.advance(n,A),Y=!0),a.playing&&!G)!O&&M>1&&!document.hidden&&(N=n>.028?N+1:Math.max(0,N-2),N>=24&&(M--,N=0,Q())),a.phase+=n*a.speed,a.auto&&!a.name&&!V&&(a.yaw+=n*.23*a.speed);else if(!Y&&Math.abs(K-a.yaw)+Math.abs(q-a.pitch)+Math.abs(J-a.zoom)<1e-4)return;if(G){$(e.clientWidth,e.clientHeight,!1),Y=!1;return}Y=!1;let r=1-Math.exp(-14*n);K+=(a.yaw-K)*r,q+=(a.pitch-q)*r,J+=(a.zoom-J)*r,$(e.clientWidth,e.clientHeight,!1)}function $(t,n,r,i=a.phase,o=K,s=Z(),c=!1,l=0,u=0){if(!t||!n)return;a.name&&a.name!==B&&te(a.name)&&fe(ne(a.name));let f=V||!!(a.name&&B===a.name);z.visible=f,D.visible=!f&&a.form===5,H.visible=!f&&!D.visible;let[p,m]=re(a),g=V?R:L,b=g.uniforms;if(b.paint.value.set(p),b.base.value.set(m),b.style.value=a.material,b.orb.value=Number(D.visible),b.gloss.value=a.gloss/100,b.elastic.value=a.elastic/100,b.cursor.value.set(C.x,C.y),b.exposure.value=a.exposure/100,b.photoMap.value=V?z.geometry.userData.texture:null,b.phase.value=i,b.height.value=de,b.bend.value=a.twist/115,b.beat.value=s,b.dark.value=Number(a.dark),g.transparent=a.material===1,g.depthWrite=a.material!==1,h.background=c?null:ee.set(a.dark?`#101117`:`#f4f3ef`),W.visible=!c&&!a.dark,_.visible=a.dark&&!c,_.material.uniforms.tint.value.set(m).convertLinearToSRGB(),_.material.uniforms.power.value=(a.material===3?.35:.16)+.1*s,v.visible=!!a.sky&&!c,v.visible){let t=v.material.uniforms;t.phase.value=i,t.beat.value=s,t.color.value.set(p).convertLinearToSRGB(),t.sky.value=a.sky,t.scale.value=Math.max(.7,e.height/670),v.rotation.set(a.sky===2?1.06:.1,.15,i)}let x=1+s*.14,w=D.visible?3.75:(a.layers-1)*a.spacing/100,E=f?5.9:Math.max(5.8,w+2.25),O=t/n,[ie,ae,se]=oe(a.camera,i,a.travel);P=Math.max(E/.9,(f?r?5.25:6:!r&&t>780?5.8:4.5)/O)*100/J,y.aspect=O,D.visible&&O<.91&&a.camera&&(P*=1.09),y.fov=2*Math.atan(P/26)*180/Math.PI;let A=V?.19:1;if(y.position.set(ie*A,ae*A,1).normalize().multiplyScalar(13/se).add(le),y.lookAt(le),l||u?y.setViewOffset(t,n,l,u,t,n):y.clearViewOffset(),y.updateProjectionMatrix(),D.visible&&(D.position.set(0,.13,-10),D.rotation.set(q,o,0),D.scale.setScalar(x)),f){z.position.set(0,.1,-10);let e=V?a.twist/2400:.35,t=V?a.auto?e*.1:0:.045;z.rotation.set(q+t*Math.cos(i),o+(a.auto?e*Math.sin(i):0),0),z.scale.set(x,x,V?a.layers/32:a.spacing/12*(.5+a.layers/64))}else if(!D.visible){H.scale.setScalar(x),H.rotation.x=q,H.position.set(0,.12,-10),H.count=a.layers,L.uniforms.last.value=a.layers-1;for(let e=0;e<a.layers;e++){let t=e/(a.layers-1)-.5,n=Math.sin(i+t*6.28),r=1,c=1,l=0,u=0;switch(a.form){case 1:r=c=.78+.23*Math.sin(t*15-i);break;case 2:r=c=.61,l=.87*Math.cos(t*8+i),u=.87*Math.sin(t*8+i);break;case 3:r=c=.15+.91*Math.cos(t*Math.PI);break;case 4:l=.72*n,r=.78,c=.55}U.position.set(l*Math.cos(o)+u*Math.sin(o),t*w,u*Math.cos(o)-l*Math.sin(o)),U.scale.set(r,1,c),U.rotation.y=o+t*a.twist*Math.PI/180+(.14+.34*s)*n,U.updateMatrix(),H.setMatrixAt(e,U.matrix)}H.instanceMatrix.needsUpdate=!0}let ce=f?-de/2-.46:D.visible?-2.04:-w/2*Math.cos(q)-1.45*Math.abs(Math.sin(q))-.22;W.scale.set(a.name?7:5,.83,1),W.position.set(-.16*S.uniforms.light.value.x,ce,-10.25);let j=Math.min(k-1,2);S.update(a.rig,V?0:j,f?6:E,l*.37,u*.37),V?S.uniforms.detail.value=0:S.shadows(d,h,T.depth),d.render(h,y)}return ge(performance.now()),{quality(){return{choice:O,auto:M}},setQuality(e){e||(M=j,N=0),O=e,Q()},interact(t,n,r,i){if(!a.elastic||V||G||X)return;let o=e.clientWidth,s=e.clientHeight,c=(t-.5)*P*o/s,l=(.5-n)*P;Math.abs(c)>2.8||Math.abs(l)>2.9?(A=!1,C.release()):(A=i,C.push(c,l,r))},release(){A=!1,C.release()},setAudio(e){Z=e},usePhoto(e){fe(e,!0),Y=!0},clearPhoto(){V&&(z.geometry.userData.texture?.dispose(),z.geometry.dispose(),z.geometry=new f,V=!1,Y=!0)},hasPhoto(){return V},refresh(){Y=!0},reset(){C.reset(),A=!1,K=a.yaw,q=a.pitch,J=a.zoom,Y=!0},suspend(e){G=e,Y=!0},snapshot(){return{...a,yaw:K,pitch:q}},capture(t,n,r=!1){let i=e.clientWidth,o=e.clientHeight,s=d.getPixelRatio(),c=!!(t&&n);try{return t&&n?(d.setDrawingBufferSize(t,n,1),$(t,n,!0,a.phase,K,Z(),r)):$(i,o,!1,a.phase,K,Z(),r),new Promise((t,n)=>{e.toBlob(e=>e?t(e):n(Error(`PNG unavailable`)))})}finally{(c||r)&&(d.setDrawingBufferSize(i,o,s),$(i,o,!1))}},async progressive(t,n,r,i,o){let s=t||e.width,c=n||e.height,l=document.createElement(`canvas`);l.width=s,l.height=c;let u=l.getContext(`2d`),f=Z();X=!0;let p=k;try{k=4,d.setDrawingBufferSize(s,c,1);for(let n=0;n<12;n++){i.throwIfAborted();let l=.55*Math.sqrt((n+.5)/12),d=n*2.39996323;$(s,c,!!t,a.phase,K,f,r,l*Math.cos(d),l*Math.sin(d)),r?(u.globalCompositeOperation=`lighter`,u.globalAlpha=(n===11?24:21)/255):u.globalAlpha=1/(n+1),u.drawImage(e,0,0),o(n+1),await new Promise(e=>setTimeout(e,0))}return await new Promise((e,t)=>l.toBlob(n=>n?e(n):t(Error(`PNG unavailable`))))}finally{l.width=1,k=p,X=!1,Q(),$(e.clientWidth,e.clientHeight,!1)}},async movie(t,n,r){let i={...a,yaw:K};X=!0;try{return d.setDrawingBufferSize(t,n,1),await r((r,a)=>{let o=x(i,r,V);return $(t,n,!0,o.phase,o.yaw,a),e})}finally{X=!1,Q(),$(e.clientWidth,e.clientHeight,!1)}},dispose(){cancelAnimationFrame(pe),he.disconnect(),S.dispose(),T.depth.dispose(),D.geometry.dispose(),H.dispose(),F.dispose(),L.dispose();for(let e of[W,v,_])e.geometry.dispose(),e.material.dispose();z.geometry.userData.texture?.dispose(),z.geometry.dispose(),R.dispose(),d.dispose()}}}export{A as n,j as r,ce as t};