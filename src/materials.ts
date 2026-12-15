import {maxPlanes} from './sculptures'

// The convex cut is defined by outward half-spaces. A ray inside the stone
// meets the nearest forward plane, then either exits or reflects back in.
export const studies=`
uniform mat4 modelMatrix;
uniform vec4 planes[${maxPlanes}];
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
`
