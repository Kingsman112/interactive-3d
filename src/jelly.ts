import type {State} from './design'

export const jellyFloor=-1.32

// Dimensions are measured from the contact plane. Compression widens both
// horizontal axes so the volume scale (radius² × height) stays constant.
export function jellyPose(jelly:State['jelly'],phase:number,elastic:number,force:number,beat:number,yaw:number,x:number){
  const spring=Math.min(1.1,Math.max(-.55,force))
  const pulse=Math.cos(phase*4)*.034+Math.sin(phase*7)*.014
  const stretch=1+elastic*(pulse-.245*spring-.13*beat)
  const radius=(jelly.shape?1.51:1.91)/Math.sqrt(stretch)
  const height=(jelly.shape?2.55:2.84)*jelly.height/100*stretch
  const tilt=-.19*spring*Math.max(-1,Math.min(1,x))
  const leanX=elastic*(.086*Math.sin(3*phase)+tilt*Math.cos(yaw))
  const leanZ=elastic*(.061*Math.cos(2*phase)+tilt*Math.sin(yaw))
  return {radius,height,leanX,leanZ}
}

export const gelUniforms=`
uniform vec4 gelBody; // radius, height, shape, spring response
uniform vec2 gelLean,gelDetails; // lateral displacement, bubble level and density
`

export const gelVertex=gelUniforms+`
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
`

// Wet-surface lighting also works as a coating for arbitrary meshes. On
// the floor model we trace the refracted path through the whole piece.
export const gelFragment=gelUniforms+`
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
`

// A studio floor with a footprint in the same rotating local coordinates
// as the gel. The contact shadow and transmitted light spread as it flattens.
export const floorVertex=`
varying vec2 pos;
varying vec2 sun,eye;
uniform vec3 light;
void main(){
  pos=position.xy*vec2(1.,-1.);
  vec3 toCamera=normalize(cameraPosition-modelMatrix[3].xyz);
  eye=vec2(dot(modelMatrix[0].xyz,toCamera),-dot(modelMatrix[1].xyz,toCamera));
  sun=vec2(dot(modelMatrix[0].xyz,light),-dot(modelMatrix[1].xyz,light));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
export const floorFragment=gelUniforms+`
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
}`
