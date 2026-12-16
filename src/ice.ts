// Dimensions in studio units. The cube loses height faster than width.
// The bottom remains at local y=0 throughout, including on tracked surfaces.
export function iceShape(percent:number){
  const m=Math.max(0,Math.min(1,percent/100))
  // The thin remaining shard retreats quickly once it is mostly water.
  const tail=Math.sqrt(1-m**10)
  return {
    x:(1.62-.29*m-.34*m*m)*tail,
    y:(1.53-.58*m-.66*m*m)*tail,
    z:(1.54-.22*m-.41*m*m)*tail,
    rounding:.11+.37*m
  }
}

const uniforms=`
uniform vec4 iceBlock; // half extents and edge erosion
uniform vec3 iceFinish; // melt, frost, fracture strength
`

export const iceVertex=uniforms+`
vec3 icePosition(vec3 p){
  vec3 d=normalize(p);
  float exponent=mix(16.,5.,iceBlock.w);
  vec3 q=d/pow(dot(pow(abs(d),vec3(exponent)),vec3(1.)),1./exponent);
  vec3 v=mix(q,d,iceBlock.w)*iceBlock.xyz;
  // Uneven edges, a shallow depression on the top and a flat footprint.
  float relief=.019*sin(4.4*v.x+3.6*v.z+v.y)*sin(4.3*v.y-1.6*v.x)
    +.008*sin(8.3*v.x+5.2*v.y)*sin(7.6*v.z-3.5*v.x)
    +.012*sin(5.6*v.z+2.4*v.y);
  float scale=min(1.,iceBlock.y*1.84);
  v+=scale*relief*d;
  v.y-=scale*.093*exp(-2.7*dot(v.xz,v.xz))*max(0.,q.y);
  v.y=max(0.,v.y+iceBlock.y-.049*scale);
  return v;
}`

export const iceFragment=uniforms+`
// A compact set of strip lights augments the captured studio. The low
// horizon is the work surface, which is much darker than the softboxes.
vec3 iceEnvironment(vec3 dir,float roughness){
  float blur=.016+1.55*roughness*roughness;
  float banks=panel(dir,vec3(-.8,.54,.78),vec2(.32,.65),blur)*4.8
    +panel(dir,vec3(.56,.75,-.69),vec2(.71,.115),blur)*6.8
    +panel(dir,vec3(.82,.07,-.74),vec2(.135,.75),blur)*3.6
    +panel(dir,vec3(-.24,.22,-1.),vec2(.43,.28),blur)*1.8;
  vec3 radiance=studio(dir,roughness)+tint*(.026+banks);
  float floorLight=mix(.67,.045,dark);
  return mix(tint*floorLight,radiance,smoothstep(-.46,.045,dir.y));
}

// Exit of a ray already inside the ice. Blend the faces near rounded
// edges to avoid a discontinuous refraction normal around the bevel.
float exitIce(vec3 p,vec3 ray,out vec3 normalOut){
  vec3 size=iceBlock.xyz;
  vec3 far=(size-sign(ray)*p)/max(vec3(.0001),abs(ray));
  float dist=max(.001,min(far.x,min(far.y,far.z)));
  vec3 hit=(p+dist*ray)/size;
  normalOut=normalize(sign(hit)*pow(abs(hit),vec3(9.-7.*iceBlock.w))/size);
  return dist;
}

float iceGrain(vec3 p){
  return textureLod(noiseMap,p/64.,0.).r-.5;
}
// Each fracture is a thin, partly reflective sheet at a different depth.
// Noise at multiple scales breaks the front into fine branching fissures.
float fissure(vec3 p,vec3 ray,float depth,vec3 axis,float offset,float seed){
  float facing=dot(ray,axis);
  float t=(offset-dot(p,axis))/(abs(facing)<.001?.001:facing);
  if(t<=0. || t>=depth)return 0.;
  vec3 q=p+t*ray;
  vec3 u=normalize(cross(axis,vec3(0.,1.,0.)));
  vec2 uv=vec2(dot(q,u),dot(q,cross(u,axis)));
  vec3 samplePoint=q+seed;
  float n=iceGrain(samplePoint*3.8)+.42*iceGrain(samplePoint*10.7)
    +.17*iceGrain(samplePoint*25.)+.07*iceGrain(samplePoint*61.);
  float line=uv.y+.36*uv.x-.47*n-.27*sin(2.3*uv.x+seed);
  float tip=1.-smoothstep(.46,1.73,abs(uv.x+.31*seed));
  float sheet=smoothstep(-.035,.04,line)*(1.-smoothstep(.08,.72,line));
  float streak=iceGrain(vec3(uv.x*74.,uv.y*3.5,seed)+n*.67);
  float branch=abs(uv.x-.62*line+.16*n-.3*seed);
  float edge=.019/(.019+abs(line)*2.6);
  edge+=exp(-134.*branch)*smoothstep(.0,.19,line);
  float glint=pow(1.-abs(facing),3.);
  return tip*(edge*(1.36+streak)+sheet*(.17+.23*streak+.78*glint))*exp(-.23*t);
}

// Spherical caps attached to the wet surface, in object space. The
// refracted view below a bead and its tiny highlight share the same normal.
float condensation(vec2 uv){
  vec2 id=floor(uv);
  vec3 rnd=rockHash(vec3(id,3.7));
  vec2 q=fract(uv)-.5-(rnd.xy-.5)*.54;
  q.y*=.91;
  float radius=.05+.16*pow(rnd.z,4.);
  return smoothstep(.28,.55,rnd.z)*sqrt(max(0.,radius*radius-dot(q,q)));
}

vec3 frozenWater(vec3 normalIn,vec3 V,vec3 dye,bool cube){
  mat3 basis=mat3(normalize(modelMatrix[0].xyz),normalize(modelMatrix[1].xyz),normalize(modelMatrix[2].xyz));
  vec3 p=cube?(point-modelMatrix[3].xyz)*basis/length(modelMatrix[0].xyz)-vec3(0.,iceBlock.y,0.):local;
  vec3 face=normalIn*basis;
  vec3 w=pow(abs(face),vec3(7.));
  w/=max(.001,w.x+w.y+w.z);
  vec3 controls=cube?iceFinish:vec3(.26,.38,.65);
  float thaw=controls.x;
  float grainCoarse=noise3(p*2.5)+.47*noise3(p*7.3)+.24*noise3(p*22.);
  float crystals=noise3(p*92.)+.51*noise3(p*158.);
  float frost=smoothstep(.23,.67,grainCoarse*.63+crystals*.31+controls.y*.94);
  frost*=min(1.,controls.y*4.)*(1.-.79*thaw);
  vec3 beads=vec3(condensation(p.zy*4.1),condensation(p.xz*4.1),condensation(p.xy*4.1));
  float wet=dot(beads,w)*(.32+thaw)*(1.-frost);
  float skin=.0073*grainCoarse+.0018*noise3(p*17.)+.00039*crystals;
  vec3 N=bump(normalIn,skin+.0014*frost*crystals+.104*wet);
  float nv=max(.001,dot(N,V));
  float roughness=clamp((.064+.34*frost+.036*(1.-thaw))*gloss,.042,.78);
  vec3 R=reflect(-V,N);
  vec3 ray=refract(-V,N,1./1.31)*basis;
  vec3 rear=-face;
  float travel=.62+1.1*nv;
  if(cube)travel=exitIce(p,ray,rear);
  vec3 exitPoint=p+ray*travel;
  // Resolve total internal reflection at the back and at one more face.
  float incidence=abs(dot(ray,rear));
  vec3 reflected=reflect(ray,rear);
  vec3 tangent=1.31*(ray-dot(ray,rear)*rear);
  vec3 outDir=normalize(tangent+rear*sqrt(max(.001,1.-dot(tangent,tangent))));
  float internal=1.-smoothstep(.61-.09*frost,.74+.08*frost,incidence);
  vec3 incoming=iceEnvironment(basis*outDir,roughness+.094);
  if(cube){
    vec3 back;
    float second=exitIce(exitPoint*.987,reflected,back);
    vec3 twice=reflect(reflected,back);
    float tir=1.-smoothstep(.57,.78,abs(dot(reflected,back)));
    vec3 lightPath=mix(reflected,twice,tir);
    vec3 bounce=iceEnvironment(basis*normalize(lightPath),roughness+.16);
    incoming=mix(incoming,bounce*exp(-.21*second),.06+.9*internal);
  }
  // Bulk absorption, a milky core of trapped air, and subsurface cracks.
  vec3 transmission=exp(-travel*(vec3(.055,.029,.023)-.42*log(.08+.92*clamp(dye,0.,1.))));
  vec3 col=transmission*(.019+.52*incoming);
  vec3 center=vec3(.12,-.32,.02);
  float mid=clamp(dot(center-p,ray),0.,travel);
  vec3 core=p+ray*mid;
  vec3 delta=(core-center)*vec3(1.16,1.03,1.21);
  float haze=exp(-1.93*dot(delta,delta));
  float mist=iceGrain(core*5.)+.63*iceGrain(core*15.)+.32*iceGrain(core*38.);
  float cloud=haze*(.43+.49*mist)*(.34+controls.y)*(1.-.47*thaw);
  vec3 scatter=mix(tint,dye,.42);
  col+=scatter*(.028+max(0.,cloud));
  if(controls.z>.0){
    float lines=fissure(p,ray,travel,normalize(vec3(.45,.76,.51)),.22,.27)
      +fissure(p,ray,travel,normalize(vec3(-.49,.29,.84)),-.34,1.3)
      +fissure(p,ray,travel,normalize(vec3(.81,-.53,.31)),.34,-1.17)
      +fissure(p,ray,travel,normalize(vec3(-.37,-.71,.64)),.16,.73);
    col+=scatter*lines*controls.z*(1.-.68*frost);
  }
  if(cube){
    col=inclusions(p*1.73,ray,travel*1.73,.17+.42*haze,col);
  }
  float lightSide=max(0.,dot(N,light));
  col=mix(col,scatter*(.44+.35*lightSide+.35*crystals),.83*frost);
  vec3 F=fresnel(vec3(.018),nv);
  vec3 spec=iceEnvironment(R,roughness)*F;
  spec+=lamp(V,N,light,power,vec3(0.),0.,roughness)*.76;
  vec3 surface=col*(1.-F)+spec;
  if(cube){
    float above=p.y+iceBlock.y;
    surface*=.075+.925*smoothstep(.0,min(.38,iceBlock.y*.65),above);
  }
  return surface;
}
`

// Reuse the floor mesh's local coordinates so reflections, shadows and
// individual drops remain attached to the surface under camera motion.
export const meltwater=uniforms+`
varying vec2 pos,sun,eye;
uniform vec3 paint,base,tint;
uniform float dark,exposure,style,isolated;
float floorHash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float footprint(vec2 p){
  float radius=(.17+.42*iceBlock.w)*min(1.,iceBlock.x);
  vec2 d=abs(p)-iceBlock.xz*(.96-.62*iceBlock.w)+radius;
  return length(max(d,0.))+min(max(d.x,d.y),0.)-radius;
}
void main(){
  float melt=style==18.?iceFinish.x:0.;
  float r=length(pos);
  float a=atan(pos.y,pos.x+.00001);
  float solid=smoothstep(0.,.28,iceBlock.y);
  float contact=footprint(pos);
  float shade=solid*(1.-smoothstep(-.67,.52,footprint(pos+sun*.65*iceBlock.y)));
  float poolRadius=1.75+1.31*sqrt(melt);
  float wave=.12*cos(3.*a+.8)+.063*sin(6.*a)+.035*sin(13.*a-.4)+.018*cos(22.*a);
  float boundary=r-poolRadius*(1.+wave);
  vec2 cell=floor(pos*3.8);
  float rnd=floorHash(cell);
  vec2 q=fract(pos*3.8)-.5-.35*(vec2(floorHash(cell+5.),floorHash(cell+19.))-.5);
  float droplet=(length(q)-.32*pow(rnd,6.))/3.8;
  float d=min(boundary,droplet+max(0.,boundary-.68));
  float edge=max(.002,.58*fwidth(d));
  float water=(1.-smoothstep(-edge,edge,d))*smoothstep(0.,.12,melt);
  // Trace the mirrored view back to the side of the block. The apparent
  // height changes with the angle of the camera, and bends at the meniscus.
  float lip=exp(-abs(d+.023)*26.);
  vec2 p=pos+.018*sin(pos.yx*19.+pos*8.)+.047*cos(pos*8.+pos.yx*4.)+.08*lip;
  vec2 toSide=(p*sign(eye)-iceBlock.xz)/max(abs(eye),vec2(.001));
  float t=max(0.,max(toSide.x,toSide.y));
  vec2 hit=p-t*eye;
  float h=t*sqrt(max(.001,1.-dot(eye,eye)));
  float reflection=(1.-smoothstep(-.21,.16,footprint(hit-(.32+.58*iceBlock.w)*eye)))
    *(1.-smoothstep(.86,2.,h/max(.001,iceBlock.y)))*exp(-.98*t)*solid;
  float crease=exp(-6.*abs(abs(hit.x)-iceBlock.x+iceBlock.z-abs(hit.y)));
  float sunSide=max(0.,-dot(normalize(pos+vec2(.0001)),normalize(sun)));
  vec3 color=mix(vec3(.89,.888,.882),vec3(.155,.168,.204),dark);
  color+=tint*.068*exp(-.45*dot(pos-sun,pos-sun));
  color*=1.-(.37+.15*dark)*shade;
  color*=1.-.55*solid*(1.-smoothstep(-.19,.3,contact));
  vec3 dye=sqrt(base)*tint;
  float caustic=solid*exp(-6.*abs(contact-.48+wave))*(.22+.78*sunSide);
  color+=dye*caustic*.22;
  vec3 film=color*(.84-.24*dark)+tint*vec3(.025,.032,.047);
  float frost=.06*sin(8.*hit.x+13.*hit.y+9.*h)*cos(6.*hit.y-14.*h);
  float reflectedLight=.42+.18*crease+.115*sin(3.*hit.x-.7)*cos(5.*hit.y)+frost;
  vec3 mirror=mix(dye,tint,.34)*(reflectedLight+.32*(1.-dark));
  film=mix(film,mirror,.83*reflection*smoothstep(-.12,.22,contact));
  film+=dye*solid*(.093+.08*sunSide)*exp(-3.6*abs(contact-.1));
  // Reflections of the two studio strips, warped by the curved waterline.
  vec2 view=normalize(eye+vec2(.001));
  vec2 uv=vec2(dot(pos,vec2(view.y,-view.x)),dot(pos,view));
  uv+=vec2(.16,-.29)*lip+wave*.19;
  float wide=exp(-3.6*pow(abs(uv.y+1.78+.13*uv.x),2.)-.32*pow(abs(uv.x+1.12),2.));
  float strip=exp(-22.*pow(abs(uv.x-1.84+.14*uv.y),2.)-.54*pow(abs(uv.y+.71),2.));
  film+=tint*(.12+.13*dark)*(wide+strip*.68);
  film*=1.-.18*solid*exp(-18.*abs(contact+.02));
  float rim=exp(-abs(d+.023)*40.);
  vec2 slope=normalize(vec2(dFdx(d),dFdy(d))+vec2(.000001));
  float spark=pow(max(0.,dot(slope,vec2(-.77,.638))),8.);
  float glint=.17+.23*sin(5.*a)+.17*sin(9.*a+.45);
  film+=dye*(.21*caustic+rim*(max(.0,glint)+.86*spark));
  film*=1.-.6*exp(-abs(d)*140.);
  float mask=1.-smoothstep(3.85,5.55,r);
  // The frozen block and the water both belong to an isolated cutout.
  if(isolated>.5)mask*=water*min(1.,.54+.52*rim+.35*reflection);
  gl_FragColor=vec4(mix(color,film,water)*(.85+.15*exposure),mask);
}`
