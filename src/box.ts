import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// A separate, short-lived stage lets the lid and the base move independently
// while the recipient's actual WebGL design is warming up underneath.
export function giftBox(canvas:HTMLCanvasElement){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
  const stage=new T.Scene()
  const camera=new T.PerspectiveCamera(32,1,.1,40)
  const base=new T.Group(),hinge=new T.Group(),lid=new T.Group()
  stage.add(base);base.add(hinge);hinge.add(lid)
  hinge.position.set(0,.36,-1.62);lid.position.set(0,0,1.62)
  const sources=[[-4,6,4,4.3,0xffe2be],[4,1,4,2.1,0xffefff],[3,4,-3,4,0xffc476],[-5,2,-2,2,0xbfcafa]]
  for(const [x,y,z,power,tint] of sources){
    const light=new T.DirectionalLight(tint,power)
    light.position.set(x,y,z);stage.add(light)
  }
  stage.add(new T.HemisphereLight(0xfff2e8,0xe69a65,.87))
  const gold=new T.MeshStandardMaterial({color:0xe4a54c,roughness:.31,metalness:.52,side:T.DoubleSide})
  const silk=new T.MeshStandardMaterial({color:0xd19345,roughness:.36,metalness:.34,side:T.DoubleSide})
  const trim=new T.MeshStandardMaterial({color:0xffdd92,roughness:.21,metalness:.46,side:T.DoubleSide})
  const cloth=new T.ShaderMaterial({
    uniforms:{dye:{value:new T.Color('#231827')}},
    vertexShader:`varying vec3 n,p;
      void main(){n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`varying vec3 n,p;uniform vec3 dye;
      void main(){
        vec3 N=normalize(n);
        float rim=pow(1.-abs(N.z),3.);
        float fuzz=fract(sin(dot(floor(157.*p),vec3(12.24,67.34,4.5)))*1531.);
        vec3 velvet=dye*(.55+1.37*max(dot(N,normalize(vec3(-.6,.9,.32))),0.)+.41*fuzz);
        gl_FragColor=vec4(velvet+rim*vec3(.084,.063,.08),1.);
        #include <colorspace_fragment>
      }`})
  const lining=cloth.clone()
  lining.uniforms.dye.value.set('#551f31')
  function box(parent:T.Group,w:number,h:number,d:number,y:number,m:T.Material,r=.08,x=0,z=0){
    const part=new T.Mesh(new RoundedBoxGeometry(w,h,d,4,r),m)
    part.position.set(x,y,z);parent.add(part)
    return part
  }
  box(base,3.8,1.6,3.3,-.5,cloth,.13)
  box(base,3.82,.038,3.32,-1.14,gold,.018)
  box(base,3.81,.074,3.31,.26,gold,.03)
  box(base,3.82,.027,3.32,.17,trim,.012)
  box(base,3.56,.18,3.06,.28,lining,.085)
  box(base,.51,.51,.082,-.32,gold,.05,0,1.66).rotation.z=Math.PI/4
  box(base,.404,.404,.09,-.32,cloth,.048,0,1.67).rotation.z=Math.PI/4
  const jewel=new T.Mesh(new T.OctahedronGeometry(.14),trim)
  jewel.position.set(0,-.32,1.735);base.add(jewel)
  box(lid,3.94,.68,3.44,.36,cloth,.125)
  box(lid,3.95,.04,3.45,.13,gold,.022)
  box(lid,3.57,.085,3.05,.013,lining,.06)
  box(lid,.52,.026,3.45,.703,gold,.015)
  box(lid,3.95,.026,.48,.706,gold,.015)
  for(const s of [-1,1]){
    box(lid,.522,.57,.028,.385,silk,.02,0,s*1.717)
    box(lid,.028,.57,.48,.385,silk,.02,s*1.964)
    box(base,.51,1.49,.022,-.533,silk,.018,0,s*1.65)
    box(base,.022,1.49,.46,-.533,silk,.018,s*1.9)
    box(lid,.02,.024,3.41,.718,trim,.01,.224*s)
    box(lid,3.9,.024,.02,.724,trim,.01,0,.21*s)
  }
  // Sweep a folded satin ribbon along each bow loop, curving its edges
  // across the width so the specular highlight travels along the fabric.
  function ribbon(points:number[][],width:number){
    const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
    const pos=[],indices=[]
    for(let i=0;i<=72;i++){
      const p=path.getPoint(i/72),tangent=path.getTangent(i/72)
      const across=new T.Vector3(0,.14*Math.sin(i*.12),1).projectOnPlane(tangent).normalize()
      const up=new T.Vector3().crossVectors(across,tangent).normalize()
      for(let j=0;j<=8;j++){
        const t=(j-4)/4
        const v=p.clone().addScaledVector(across,t*width).addScaledVector(up,.03*(1-t*t))
        pos.push(v.x,v.y,v.z)
        const a=i*9+j
        if(i&&j)indices.push(a-10,a-1,a,a-10,a,a-9)
      }
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setIndex(indices);geo.computeVertexNormals()
    lid.add(new T.Mesh(geo,silk))
  }
  for(const s of [-1,1]){
    ribbon([[0,.87,0],[.63*s,1.35,.03],[1.13*s,1.28,.12],[1.09*s,.98,.08],[.67*s,.83,.02],[0,.89,0]],.255)
    ribbon([[0,.82,0],[.48*s,.81,.34],[.82*s,.92,.78],[1.02*s,.79,1.28]],.174)
  }
  box(lid,.44,.41,.62,.966,gold,.15).rotation.y=-.19
  const ease=(p:number,a:number,b:number)=>T.MathUtils.smootherstep(p,a,b)
  function draw(p:number){
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    const dpr=Math.min(2,devicePixelRatio,1250/Math.max(w,h))
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr))renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false)
    camera.aspect=w/h
    camera.position.set(0,4.25+ease(p,.04,.48)*1.3,10.7)
    camera.fov=2*Math.atan(Math.max(6.9,6.25/camera.aspect)/22.4)*180/Math.PI
    camera.lookAt(0,0,0);camera.updateProjectionMatrix()
    base.rotation.y=-.41+ease(p,0,.68)*.39
    base.position.y=-.02+.13*Math.sin(p*Math.PI*2)-4.3*ease(p,.52,1.)
    hinge.rotation.x=-1.94*ease(p,.06,.62)
    renderer.render(stage,camera)
  }
  return {draw,dispose(){
    stage.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose()})
    for(const m of [cloth,lining,silk,gold,trim])m.dispose()
    renderer.dispose()
  }}
}
