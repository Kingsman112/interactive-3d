import{n as e}from"./rolldown-runtime-DRW34idl.js";import{t}from"./renderer-CvR_dsII.js";import{$ as n,$t as r,G as i,H as a,N as o,Q as s,Sn as c,W as l,a as u,an as d,b as f,en as p,et as m,j as h,l as g,m as _,mn as v,nt as y,on as b,r as x,rn as S,vn as C,x as w,yn as T}from"./webgl-BXVC49Iv.js";import{i as ee,r as E,t as te}from"./objects-BX1knHco.js";import{f as ne,g as re,m as D,p as O,y as k}from"./preload-helper-CUpfbLAR.js";var A=new T;function j(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;A.copy(t),A[r]=0,A.normalize();let l=.5*o/(o+s),u=1-A.angleTo(e)/c;return Math.sign(A[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ie=class e extends x{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new T,c=new T,l=new T(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new T,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=j(m,c,`z`,`y`,i,n),f[a+1]=1-j(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-j(m,c,`z`,`y`,i,n),f[a+1]=1-j(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-j(m,c,`x`,`z`,i,e),f[a+1]=j(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-j(m,c,`x`,`z`,i,e),f[a+1]=1-j(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-j(m,c,`x`,`y`,i,e),f[a+1]=1-j(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=j(m,c,`x`,`y`,i,e),f[a+1]=1-j(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},M=e=>O.findIndex(t=>t.name===e)+1,ae=class extends _{constructor(){super()}getPoint(e,t=new T){let n=e*2*Math.PI;return t.set(Math.sin(n)+2*Math.sin(2*n),Math.cos(n)-2*Math.cos(2*n),-1.04*Math.sin(3*n)).multiplyScalar(.55)}},N=[.39,.14,.24,.46,.18,.31,.12,.42,.2],P=new l;function F(e,t){e.setMatrixAt(0,P.makeScale(1.08,1.08,1.08)),N.forEach((n,r)=>{let i=2*Math.PI*r/N.length+t,a=1.72+.055*Math.sin(t*2+r*3),o=.4*Math.sin(i*2+t)+.12*Math.sin(r+t),s=n*(1+.06*Math.cos(t*2+r));e.setMatrixAt(r+1,P.makeScale(s,s,s).setPosition(a*Math.cos(i),a*Math.sin(i),o))}),e.instanceMatrix.needsUpdate=!0}function oe(e){let t=new h;t.position.set(0,.13,-10);let n=new S(1.74,144,96),r,a,s,c=new i(n,e);return c.layers.enable(1),t.add(c),{root:t,pose(i,l,u,f,p,m,h){let g=i.name;c.visible=g!==`Drift`,g===`Drift`?(s||(s=new o(new S(1,56,36),e,N.length+1),s.instanceMatrix.setUsage(w),s.layers.enable(1),s.frustumCulled=!1,t.add(s)),F(s,u)):g===`Halo`?c.geometry=r??=new d(1.34,.53,72,208):g===`Knot`?c.geometry=a??=new b(new ae,336,.355,48,!0):c.geometry=n,s&&(s.visible=!c.visible);let _=h&&k(l);return t.rotation.set(p+(_?.14*Math.sin(u):0),f+(_?.31*Math.sin(u):0),_?.27*Math.cos(u):0),t.scale.setScalar(m),M(g)},dispose(){n.dispose(),r?.dispose(),a?.dispose(),s?.geometry.dispose(),s?.dispose()}}}var se=`
const float MERCURY=${M(`Mercury`)}.;
const float HALO=${M(`Halo`)}.;
const float LOTUS=${M(`Lotus`)}.;
const float DRIFT=${M(`Drift`)}.;
const float KNOT=${M(`Knot`)}.;
const float FERRO=${M(`Ferro`)}.;
vec3 sculpt(vec3 p){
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
  if(orb==${M(`Dew`)}.) {
    vec3 d=normalize(p);
    float r=1.44*(1.-.43*d.y+.035*sin(phase*2.+5.*d.y));
    return vec3(d.x*r+.21*d.y*d.y*sin(phase),1.94*d.y+.14*d.y*d.y,d.z*r);
  }
  if(orb==${M(`Shell`)}.) {
    vec3 d=normalize(p);
    float r=length(d.xy);
    float a=atan(d.y,d.x+.00001);
    float flute=cos(11.*a+4.*d.z+.85*sin(phase));
    return d*vec3(1.82,1.82,1.36)*(1.+r*r*.083*flute+.035*sin(phase*2.+d.z*4.));
  }
  if(orb==${M(`Fold`)}.) {
    vec3 d=normalize(p);
    vec3 v=pow(abs(d),vec3(5.));
    vec3 block=d*1.37/pow(v.x+v.y+v.z,.2);
    float angle=block.y*(.38+.24*sin(phase));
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
`,I=[{key:[-.68,1,.64],color:[3.9,3.7,3.45],tint:[.92,.97,1.12]},{key:[.94,.65,.35],color:[5.6,3.3,1.8],tint:[1.24,.87,.68]},{key:[-.9,.51,.22],color:[2.25,3.7,6.2],tint:[.73,.95,1.42]},{key:[.25,.86,-.55],color:[5.2,5.8,6],tint:[.87,.9,1.25]}];function ce(){let e=new n(-4,4,4,-4,.1,44);e.layers.set(1);let t=new T(0,0,-10),r,i={light:{value:new T},power:{value:new T},tint:{value:new T},sunMatrix:{value:new l},shadowMapDepth:{value:null},detail:{value:0},shadowStep:{value:0},exposure:{value:1}};return{uniforms:i,update(n,a,o,s=0,l=0){let{key:u,color:d,tint:p}=I[n],m=i.light.value.fromArray(u);m.x+=s,m.z+=l,m.normalize(),i.power.value.fromArray(d),i.tint.value.fromArray(p),i.detail.value=a;let h=a>=2?2048:1024;if(a===0){i.shadowMapDepth.value=null,r?.dispose(),r=void 0;return}r&&r.width===h||(r?.dispose(),r=new c(h,h,{depthTexture:new f(h,h,v)}));let g=Math.max(3.45,o*.59);e.left=e.bottom=-g,e.top=e.right=g,e.position.copy(m).multiplyScalar(20).add(t),e.lookAt(t),e.updateMatrixWorld(),e.updateProjectionMatrix(),i.sunMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.shadowMapDepth.value=r.depthTexture,i.shadowStep.value=1/h},shadows(t,n,i){if(!r)return;let a=t.getRenderTarget();n.overrideMaterial=i;try{t.setRenderTarget(r),t.render(n,e)}finally{n.overrideMaterial=null,t.setRenderTarget(a)}},dispose(){r?.dispose()}}}var L=`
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
`,R=`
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
${se}
vec3 surface(vec3 p){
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
}`,z=`
varying vec3 n,point,local;
varying float cap,layer;
varying vec2 photoUV;
uniform vec3 paint,base;
uniform float style,phase,beat,dark,orb,gloss;
uniform sampler2D photoMap;
`+L+`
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
  if(style==11.){rough=.105;dye=vec3(.33,.058,.006);}
  if(style==12.){rough=.24;dye=vec3(.82,.73,.66);}
  if(style==13.){
    float vein=veins(local);
    float streak=.56*exp(-vein*8.)+.4*exp(-vein*52.);
    dye=mix(vec3(.8,.79,.75),vec3(.055,.062,.08),streak);
    rough=.26+.12*streak;
  }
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
  gl_FragColor=vec4(film(col*(1.+beat*.4)),alpha);
  #include <colorspace_fragment>
}`;function le(e,t){let n={uniforms:{...e.uniforms,paint:{value:new g},base:{value:new g},last:{value:1},style:{value:0},phase:{value:0},beat:{value:0},dark:{value:0},height:{value:1},bend:{value:0},elastic:{value:1},orb:{value:0},gloss:{value:1},cursor:{value:new C},springs:{value:t.positions},photoMap:{value:null}},vertexShader:R};return{standard:new p({...n,fragmentShader:z}),photo:new p({...n,fragmentShader:z,side:2,defines:{RELIEF:1}}),depth:new p({...n,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`,colorWrite:!1})}}var ue=class{positions=new Float32Array(32);velocity=new Float32Array(32);x=0;y=0;pressure=0;target=0;age=1;remainder=0;active=!1;push(e,t,n){this.active||(this.pressure=.7*n),this.x=e,this.y=t,this.target=n,this.age=0,this.active=!0}release(){this.target=0}reset(){this.positions.fill(0),this.velocity.fill(0),this.active=!1,this.pressure=this.target=this.remainder=0}advance(e,t){if(!this.active)return;let n=1/120,r=this.positions,i=this.velocity;for(this.remainder+=Math.min(.05,Math.max(0,e));this.remainder>=n;){this.remainder-=n,this.age+=n,!t&&this.age>.11&&this.release(),this.pressure+=(this.target-this.pressure)*.18;let e=0;for(let t=0;t<32;t++){let a=(t/31-.5)*5,o=r[Math.max(0,t-1)]+r[Math.min(31,t+1)]-2*r[t],s=this.pressure*Math.exp(-4*(a-this.y)**2);i[t]+=n*(400*o+165*(s-r[t])-7.5*i[t]),e+=Math.abs(i[t])+Math.abs(r[t])}for(let e=0;e<32;e++)r[e]+=n*i[e];if(!this.target&&e<.002&&this.pressure<.001){this.reset();break}}}};function de(e,t,n){let r=n/100,i=t,a=Math.sin(i),o=Math.cos(i);switch(e){case 1:return[a*.56*r,Math.sin(i*2)*.13*r,1+.065*r*o];case 2:return[a*.12*r,.08*o*r,1+.19*r*o];case 3:return[a*.34*r,o*.32*r,1+.09*r*Math.sin(2*i)];default:return[0,0,1]}}function fe(e,t,n,r){return e||(t||n<=4||r<=4?1:n>=12&&r>=8?3:2)}var B=e({studio:()=>V}),pe=a.clamp;function V(e,n){let a=e.getContext(`webgl2`,{antialias:!0,alpha:!0});if(!a)throw Error(`WebGL 2 is unavailable. Enable graphics acceleration and reload.`);let c=new t({canvas:e,context:a,antialias:!0,alpha:!0}),l=new r,d=new g,f=new i(new y(2,2),new p({uniforms:{tint:{value:new g},power:{value:0}},depthWrite:!1,transparent:!0,vertexShader:`varying vec2 v; void main(){v=position.xy; gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float power;
      void main(){
        float spot=pow(max(0.,1.-dot(v,v)),2.);
        gl_FragColor=vec4(tint,power*spot);
      }`}));f.frustumCulled=!1,f.renderOrder=-3;let h=E();h.renderOrder=-2,l.add(f,h);let _=new m(34,1,.1,100),v=ce(),b=new ue,x=le(v,b),S=oe(x.standard);l.add(S.root);let C=0,w=1,O=!1,A=fe(0,matchMedia(`(pointer:coarse)`).matches,navigator.hardwareConcurrency||4,navigator.deviceMemory??6),j=A,M=0,ae=new T(0,0,-10),N=6,P=new ie(3.25,.083,1.75,3,.041),{position:F,normal:se}=P.attributes;for(let e=0;e<F.count;e++){let t=F.getX(e),n=F.getZ(e),r=se.getX(e),i=se.getZ(e),a=Math.hypot(r,i),o=a?r/a:Math.sign(t)*.707,s=a?i/a:Math.sign(n)*.707;F.setX(e,t+.19*(o-Math.sign(t))),F.setZ(e,n+.19*(s-Math.sign(n)))}let I=x.standard,L=x.photo;L.side=2;let R=new i(new u,I),z=``,B=!1,V=1;function me(e,t=!1){R.geometry.userData.texture?.dispose(),R.geometry.dispose(),R.geometry=e,R.material=t?L:I,V=Math.max(.01,e.boundingBox.max.y-e.boundingBox.min.y),B=t,z=t?``:n.name}R.layers.enable(1),l.add(R);let H=new o(P,I,60);H.frustumCulled=!1,H.layers.enable(1),l.add(H);let U=new s,W=new i(new y(1,1),new p({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.13,.1,.075,.22*exp(-dot(v,v)*19.)+.16*exp(-dot(v,v)*56.));}`}));l.add(W);let G=!1,K=n.yaw,q=n.pitch,J=n.zoom,he=0,ge=0,Y=!0,X=!1,Z=()=>0;function Q(){if(X)return;w=C||j;let t=Math.sqrt((w===1?95e4:w===2?23e5:5e6)/Math.max(1,e.clientWidth*e.clientHeight));c.setPixelRatio(Math.min(devicePixelRatio,w===1?1:2,t)),c.setSize(e.clientWidth,e.clientHeight,!1),Y=!0}let _e=new ResizeObserver(Q);_e.observe(e),Q();function ve(t){he=requestAnimationFrame(ve);let r=pe((t-ge)/1e3,0,.05);if(ge=t,X||G&&!Y)return;if(!G&&b.active&&(b.advance(r,O),Y=!0),n.playing&&!G)!C&&j>1&&!document.hidden&&(M=r>.028?M+1:Math.max(0,M-2),M>=24&&(j--,M=0,Q())),n.phase+=r*n.speed,n.auto&&!n.name&&!B&&!k(n.form)&&(n.yaw+=r*.23*n.speed);else if(!Y&&Math.abs(K-n.yaw)+Math.abs(q-n.pitch)+Math.abs(J-n.zoom)<1e-4)return;if(G){$(e.clientWidth,e.clientHeight,!1),Y=!1;return}Y=!1;let i=1-Math.exp(-14*r);K+=(n.yaw-K)*i,q+=(n.pitch-q)*i,J+=(n.zoom-J)*i,$(e.clientWidth,e.clientHeight,!1)}function $(t,r,i,a=n.phase,o=K,s=Z(),u=!1,p=0,m=0){if(!t||!r)return;n.name&&n.name!==z&&ee(n.name)&&me(te(n.name));let g=B||!!(n.name&&z===n.name);R.visible=g;let y=g?void 0:ne(n.form);S.root.visible=!!y,H.visible=!g&&!y;let[C,T]=re(n),E=B?L:I,D=E.uniforms;if(D.paint.value.set(C),D.base.value.set(T),D.style.value=n.material,D.orb.value=0,D.gloss.value=n.gloss/100,D.elastic.value=n.elastic/100,D.cursor.value.set(b.x,b.y),D.exposure.value=n.exposure/100,D.photoMap.value=B?R.geometry.userData.texture:null,D.phase.value=a,D.height.value=V,D.bend.value=n.twist/115,D.beat.value=s,D.dark.value=Number(n.dark),E.transparent=n.material===1,E.depthWrite=n.material!==1,l.background=u?null:d.set(n.dark?`#101117`:`#f4f3ef`),W.visible=!u&&!n.dark,f.visible=n.dark&&!u,f.material.uniforms.tint.value.set(T).convertLinearToSRGB(),f.material.uniforms.power.value=(n.material===3?.35:.16)+.1*s,h.visible=!!n.sky&&!u,h.visible){let t=h.material.uniforms;t.phase.value=a,t.beat.value=s,t.color.value.set(C).convertLinearToSRGB(),t.sky.value=n.sky,t.scale.value=Math.max(.7,e.height/670),h.rotation.set(n.sky===2?1.06:.1,.15,a)}let O=1+s*.14,k=y?3.75:(n.layers-1)*n.spacing/100,A=g?5.9:Math.max(5.8,k+2.25),j=t/r,[ie,M,P]=de(n.camera,a,n.travel);N=Math.max(A/.9,(g?i?5.25:6:!i&&t>780?5.8:4.5)/j)*100/J,_.aspect=j,y&&j<.91&&n.camera&&(N*=1.09),_.fov=2*Math.atan(N/26)*180/Math.PI;let F=B?.19:1;if(_.position.set(ie*F,M*F,1).normalize().multiplyScalar(13/P).add(ae),_.lookAt(ae),p||m?_.setViewOffset(t,r,p,m,t,r):_.clearViewOffset(),_.updateProjectionMatrix(),y&&(D.orb.value=S.pose(y,n.form,a,o,q,O,n.auto)),g){R.position.set(0,.1,-10);let e=B?n.twist/2400:.35,t=B?n.auto?e*.1:0:.045;R.rotation.set(q+t*Math.cos(a),o+(n.auto?e*Math.sin(a):0),0),R.scale.set(O,O,B?n.layers/32:n.spacing/12*(.5+n.layers/64))}else if(!y){H.scale.setScalar(O),H.rotation.x=q,H.position.set(0,.12,-10),H.count=n.layers,I.uniforms.last.value=n.layers-1;for(let e=0;e<n.layers;e++){let t=e/(n.layers-1)-.5,r=Math.sin(a+t*6.28),i=1,c=1,l=0,u=0;switch(n.form){case 1:i=c=.78+.23*Math.sin(t*15-a);break;case 2:i=c=.61,l=.87*Math.cos(t*8+a),u=.87*Math.sin(t*8+a);break;case 3:i=c=.15+.91*Math.cos(t*Math.PI);break;case 4:l=.72*r,i=.78,c=.55}U.position.set(l*Math.cos(o)+u*Math.sin(o),t*k,u*Math.cos(o)-l*Math.sin(o)),U.scale.set(i,1,c),U.rotation.y=o+t*n.twist*Math.PI/180+(.14+.34*s)*r,U.updateMatrix(),H.setMatrixAt(e,U.matrix)}H.instanceMatrix.needsUpdate=!0}let oe=g?-V/2-.46:y?-2.04:-k/2*Math.cos(q)-1.45*Math.abs(Math.sin(q))-.22;W.scale.set(n.name?7:5,.83,1),W.position.set(-.16*v.uniforms.light.value.x,oe,-10.25);let se=Math.min(w-1,2);v.update(n.rig,B?0:se,g?6:A,p*.37,m*.37),B?v.uniforms.detail.value=0:v.shadows(c,l,x.depth),c.render(l,_)}return ve(performance.now()),{quality(){return{choice:C,auto:j}},setQuality(e){e||(j=A,M=0),C=e,Q()},interact(t,r,i,a){if(!n.elastic||B||G||X)return;let o=e.clientWidth,s=e.clientHeight,c=(t-.5)*N*o/s,l=(.5-r)*N;Math.abs(c)>2.8||Math.abs(l)>2.9?(O=!1,b.release()):(O=a,b.push(c,l,i))},release(){O=!1,b.release()},setAudio(e){Z=e},usePhoto(e){me(e,!0),Y=!0},clearPhoto(){B&&(R.geometry.userData.texture?.dispose(),R.geometry.dispose(),R.geometry=new u,B=!1,Y=!0)},hasPhoto(){return B},refresh(){Y=!0},reset(){b.reset(),O=!1,K=n.yaw,q=n.pitch,J=n.zoom,Y=!0},suspend(e){G=e,Y=!0},snapshot(){return{...n,yaw:K,pitch:q}},capture(t,r,i=!1){let a=e.clientWidth,o=e.clientHeight,s=c.getPixelRatio(),l=!!(t&&r);try{return t&&r?(c.setDrawingBufferSize(t,r,1),$(t,r,!0,n.phase,K,Z(),i)):$(a,o,!1,n.phase,K,Z(),i),new Promise((t,n)=>{e.toBlob(e=>e?t(e):n(Error(`PNG unavailable`)))})}finally{(l||i)&&(c.setDrawingBufferSize(a,o,s),$(a,o,!1))}},async progressive(t,r,i,a,o){let s=t||e.width,l=r||e.height,u=document.createElement(`canvas`);u.width=s,u.height=l;let d=u.getContext(`2d`),f=Z();X=!0;let p=w;try{w=4,c.setDrawingBufferSize(s,l,1);for(let r=0;r<12;r++){a.throwIfAborted();let c=.55*Math.sqrt((r+.5)/12),u=r*2.39996323;$(s,l,!!t,n.phase,K,f,i,c*Math.cos(u),c*Math.sin(u)),i?(d.globalCompositeOperation=`lighter`,d.globalAlpha=(r===11?24:21)/255):d.globalAlpha=1/(r+1),d.drawImage(e,0,0),o(r+1),await new Promise(e=>setTimeout(e,0))}return await new Promise((e,t)=>u.toBlob(n=>n?e(n):t(Error(`PNG unavailable`))))}finally{u.width=1,w=p,X=!1,Q(),$(e.clientWidth,e.clientHeight,!1)}},async movie(t,r,i){let a={...n,yaw:K};X=!0;try{return c.setDrawingBufferSize(t,r,1),await i((n,i)=>{let o=D(a,n,B);return $(t,r,!0,o.phase,o.yaw,i),e})}finally{X=!1,Q(),$(e.clientWidth,e.clientHeight,!1)}},dispose(){cancelAnimationFrame(he),_e.disconnect(),v.dispose(),x.depth.dispose(),S.dispose(),H.dispose(),P.dispose(),I.dispose();for(let e of[W,h,f])e.geometry.dispose(),e.material.dispose();R.geometry.userData.texture?.dispose(),R.geometry.dispose(),L.dispose(),c.dispose()}}}export{B as n,V as r,pe as t};