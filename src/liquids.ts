import * as T from 'three'
import {brilliant,rose} from './sculptures'
import {meltwater} from './ice'
import {jellyFloor,floorFragment,floorVertex} from './jelly'
import {liquids,rocks,type Liquid} from './design'

type Name = Liquid['name']

// The same shape codes select the deformation for the color and shadow passes.
export const code=(name:Name)=>liquids.findIndex(l=>l.name===name)+1

class Trefoil extends T.Curve<T.Vector3>{
  constructor(){super()}
  getPoint(t:number,out=new T.Vector3()){
    const a=t*2*Math.PI
    return out.set(Math.sin(a)+2*Math.sin(2*a),Math.cos(a)-2*Math.cos(2*a),
      -1.04*Math.sin(3*a)).multiplyScalar(.55)
  }
}

// One large bead and a tilted orbit of smaller satellites. Their angular
// order stays fixed, so even the largest adjacent beads clear one another.
const radii=[.39,.14,.24,.46,.18,.31,.12,.42,.2]
const place=new T.Matrix4()
function orbitDrops(mesh:T.InstancedMesh,phase:number,rigid:boolean){
  mesh.setMatrixAt(0,place.makeScale(1.08,1.08,1.08))
  radii.forEach((r,i)=>{
    const a=2*Math.PI*i/radii.length+phase
    const distance=1.72+.055*Math.sin(phase*2+i*3)
    const z=.4*Math.sin(a*2+phase)+.12*Math.sin(i+phase)
    const size=rigid?r:r*(1+.06*Math.cos(phase*2+i))
    mesh.setMatrixAt(i+1,place.makeScale(size,size,size)
      .setPosition(distance*Math.cos(a),distance*Math.sin(a),z))
  })
  mesh.instanceMatrix.needsUpdate=true
}

export function liquidModels(material:T.ShaderMaterial){
  const root=new T.Group()
  root.position.set(0,.13,-10)
  const sphere=new T.SphereGeometry(1.74,144,96)
  let ring:T.TorusGeometry|undefined,knot:T.TubeGeometry|undefined,drops:T.InstancedMesh|undefined
  let crown:T.BufferGeometry|undefined,petals:T.BufferGeometry|undefined
  const solid=new T.Mesh<T.BufferGeometry>(sphere,material)
  solid.layers.enable(1)
  const floor=new T.Mesh(new T.PlaneGeometry(16,16),new T.ShaderMaterial({
    uniforms:material.uniforms,vertexShader:floorVertex,fragmentShader:floorFragment,
    transparent:true,depthWrite:false
  }))
  const jellySurface=floor.material
  const iceSurface=new T.ShaderMaterial({
    uniforms:material.uniforms,vertexShader:floorVertex,fragmentShader:meltwater,
    transparent:true,depthWrite:false
  })
  floor.rotation.x=-Math.PI/2
  floor.renderOrder=-1
  root.add(solid,floor)
  return {
    root,floor,
    pose(look:Liquid,form:number,phase:number,yaw:number,pitch:number,scale:number,auto:boolean,rigid:boolean){
      const name=look.name
      solid.visible=name!=='Drift'
      if(name==='Drift'){
        if(!drops){
          drops=new T.InstancedMesh(new T.SphereGeometry(1,56,36),material,radii.length+1)
          drops.instanceMatrix.setUsage(T.DynamicDrawUsage)
          drops.layers.enable(1)
          drops.frustumCulled=false
          root.add(drops)
        }
        orbitDrops(drops,phase,rigid)
      }else if(name==='Halo'){
        solid.geometry=ring??=new T.TorusGeometry(1.34,.53,72,208)
      }else if(name==='Knot'){
        solid.geometry=knot??=new T.TubeGeometry(new Trefoil(),336,.355,48,true)
      }else if(name==='Crown'){
        if(!crown){
          const cut=brilliant(material.uniforms.planes.value)
          crown=cut.geo
          material.uniforms.planeCount.value=cut.count
        }
        solid.geometry=crown
      }else if(name==='Rose'){
        solid.geometry=petals??=rose()
      }else solid.geometry=sphere
      if(drops)drops.visible=name==='Drift'
      if(name==='Glacier' && material.uniforms.iceBlock.value.y===0)solid.visible=false
      if(name==='Jelly'||name==='Glacier'){
        floor.material=name==='Glacier'?iceSurface:jellySurface
        root.position.y=jellyFloor
        root.rotation.set(0,yaw,0)
        root.scale.setScalar(1)
        return code(name)
      }
      root.position.y=.13
      const rock=auto && rocks(form)
      root.rotation.set(pitch+(rock?.14*Math.sin(phase):0),yaw+(rock?.31*Math.sin(phase):0),
        rock?.27*Math.cos(phase):0)
      root.scale.setScalar(scale)
      return code(name)
    },
    dispose(){
      floor.geometry.dispose();jellySurface.dispose();iceSurface.dispose()
      sphere.dispose();ring?.dispose();knot?.dispose();crown?.dispose();petals?.dispose()
      drops?.geometry.dispose();drops?.dispose()
    }
  }
}

// Keep the deformation periodic. Local tangent sampling in finish.ts then
// follows both the moving silhouette and the pressure from the pointer.
export const dewProfile=`
vec2 dewSection(float h){
  return vec2(.21*h*h*sin(phase),1.44*(1.-.43*h+.035*sin(phase*2.+5.*h)));
}
vec3 dewPosition(vec3 d){
  vec2 section=dewSection(d.y);
  return vec3(d.x*section.y+section.x,1.94*d.y,d.z*section.y);
}`
export const liquidShader=`
${dewProfile}
const float FOLD=${code('Fold')}.;
uniform vec3 blockShape;
uniform vec4 layoutInfo;
vec3 unroll(vec3 p){
  vec3 d=normalize(p);
  vec3 v=pow(abs(d),vec3(blockShape.y));
  return d/pow(v.x+v.y+v.z,1./blockShape.y);
}
const float CROWN=${code('Crown')}.;
const float MERCURY=${code('Mercury')}.;
const float HALO=${code('Halo')}.;
const float LOTUS=${code('Lotus')}.;
const float DRIFT=${code('Drift')}.;
const float KNOT=${code('Knot')}.;
const float FERRO=${code('Ferro')}.;
vec3 sculpt(vec3 p){
  if(orb==${code('Rose')}.){
    float r=length(p.xy);
    float open=.5+.5*sin(phase);
    float tip=smoothstep(-.85,.6,p.z);
    float flare=clamp(r*.45,0.,1.);
    p.xy*=.81+.16*open+.022*cos(phase*2.+p.z*2.5);
    p.z+=(.5-open)*flare*.77+tip*.035*cos(phase*2.+p.x*2.);
    return p;
  }
  if(orb==${code('Ember')}.){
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
  if(orb==${code('Dew')}.)return dewPosition(normalize(p));
  if(orb==${code('Shell')}.) {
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
`
