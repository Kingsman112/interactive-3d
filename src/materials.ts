import {maxPlanes} from './sculptures'
import {code,dewProfile} from './liquids'

export const studies=`
uniform mat4 modelMatrix;
uniform vec4 planes[${maxPlanes}];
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

${dewProfile}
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
  if(orb==${code('Dew')}. && detail>.5)depth=dropletExit(ray,normalExit);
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
`
