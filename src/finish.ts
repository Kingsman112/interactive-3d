import * as T from 'three'
import {engravingShader, type engraving} from './engraving'
import {studies} from './materials'
import {maxPlanes} from './sculptures'
import {code,liquidShader} from './liquids'
import { studioLighting, type lighting } from './lighting'
import type {SoftBody} from './motion'

const vertex=`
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
${liquidShader}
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
}`

const fragment=`
varying vec3 n,point,local;
varying float cap,layer;
varying vec2 photoUV;
uniform vec3 paint,base;
uniform float style,phase,beat,dark,orb,gloss;
uniform sampler2D photoMap;
`+studioLighting+engravingShader+`
const float FOLD=${code("Fold")}.;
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
${studies}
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
  if(orb==${code('Rose')}. && !gl_FrontFacing)N=-N;
  if(orb==${code('Crown')}.)N=normalize(cross(dFdx(point),dFdy(point)));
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
    float rim=orb==${code('Rose')}.?photoUV.y:layer;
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
  if(style==14.)col=sapphire(N,V,rough,orb==${code('Crown')}.)*(.78+.22*shade);
  if(style==15.){
    float edge=pow(1.-nv,3.);
    float pile=.86+.14*hash(floor(local.xy*440.+local.z*115.));
    float rim=orb==${code('Rose')}.?photoUV.y:layer;
    float translucence=max(0.,dot(-N,light));
    vec3 sheen=vec3(.64,.088,.11)*(edge+.1*translucence)*(.08+.92*rim);
    float softness=smoothstep(.43,1.,rim);
    float glint=orb==${code('Rose')}.?smoothstep(.975,1.,rim):0.;
    float center=orb==${code('Rose')}.?smoothstep(.08,.65,length(local.xy)):1.;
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
}`

export function coatings(rig:ReturnType<typeof lighting>,body:SoftBody,mark:ReturnType<typeof engraving>){
  const uniforms={...mark.uniforms,...rig.uniforms,paint:{value:new T.Color()},base:{value:new T.Color()},last:{value:1},
    style:{value:0},phase:{value:0},beat:{value:0},dark:{value:0},height:{value:1},bend:{value:0},
    elastic:{value:1},orb:{value:0},gloss:{value:1},cursor:{value:new T.Vector2()},
    planes:{value:Array.from({length:maxPlanes},()=>new T.Vector4(0,0,0,0))},planeCount:{value:0},
    springs:{value:body.positions},photoMap:{value:null as T.Texture|null}}
  const base={uniforms,vertexShader:vertex}
  return {
    standard:new T.ShaderMaterial({...base,fragmentShader:fragment}),
    photo:new T.ShaderMaterial({...base,fragmentShader:fragment,side:T.DoubleSide,defines:{RELIEF:1}}),
    depth:new T.ShaderMaterial({...base,fragmentShader:'void main(){gl_FragColor=vec4(1.);}',colorWrite:false})
  }
}
