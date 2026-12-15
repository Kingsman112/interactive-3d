import * as T from 'three'

// Shared lighting for instanced plates, extruded type and vertex-colored reliefs.
export function coating(photo=false){
  return new T.ShaderMaterial({
    defines:photo ? {RELIEF:1} : {},
    uniforms:{paint:{value:new T.Color()},base:{value:new T.Color()},last:{value:0},
      style:{value:0},height:{value:1},phase:{value:0},beat:{value:0},dark:{value:0},bend:{value:0}},
    vertexShader:`
      varying vec3 n,point,albedo;
      varying float cap,layer;
      uniform float last,height,phase,beat,bend;
      #ifdef RELIEF
        attribute vec3 tint;
      #endif
      void main(){
        albedo=vec3(1.);
        vec3 p=position;
        #ifdef USE_INSTANCING
          mat3 m=mat3(instanceMatrix);
          n=normalMatrix*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
          layer=float(gl_InstanceID)/last;
          cap=float(float(gl_InstanceID)==last);
          p=(instanceMatrix*vec4(p,1.)).xyz;
        #else
          n=normalMatrix*normal;
          layer=clamp(.5+p.y/height,0.,1.);
          cap=1.;
          #ifdef RELIEF
            albedo=tint;
            p.z+=sin(phase+p.x*bend+p.y*2.)*(.04+beat*.1);
          #else
            p.y+=sin(phase+p.x*bend)*(.058+beat*.12);
          #endif
        #endif
        point=(modelViewMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*vec4(point,1.);
      }`,
    fragmentShader:`
      varying vec3 n,point,albedo;
      varying float cap,layer;
      uniform vec3 paint,base;
      uniform float style,phase,beat,dark;
      void main(){
        vec3 N=normalize(n);
        vec3 L=normalize(vec3(-.8,.85,.55));
        float diffuse=max(dot(N,L),0.);
        float occ=mix(1.-.86*smoothstep(.45,.95,N.y),1.,cap);
        float spec=pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),28.);
        float rim=pow(1.-clamp(N.z,0.,1.),3.);
        vec3 dye=mix(base,paint,layer);
        #ifdef RELIEF
          dye=albedo*mix(vec3(1.),dye,.15);
          diffuse=.64+diffuse*.46;
        #endif
        vec3 col=dye*(vec3(.32,.19,.15)+diffuse*1.13+rim*.38)*occ;
        col+=vec3(1.,.85,.68)*(.28*spec+.055*rim)*occ;
        float alpha=1.;
        vec3 R=reflect(vec3(0.,0.,-1.),N);
        float band=R.y+.18*sin(point.x*2.+phase)+point.y*.11;
        float light=exp(-pow(abs(band-.6)*6.,2.))+exp(-pow(abs(band+.4)*14.,2.));
        if(style==1.){
          col=dye*(.52+diffuse*.7)+vec3(.37,.52,.69)*(light+rim*2.)+spec;
          alpha=clamp(.36+.62*rim+.42*light+.4*spec,.34,.95);
        }else if(style==2.){
          float env=.065+.55*smoothstep(.01,.055,band)+light*1.55+.19*cos(band*18.);
          col=mix(dye,vec3(.92),.36)*max(.055,env)*occ+vec3(.6,.76,1.)*(spec+rim*.53);
        }else if(style==3.){
          float glow=rim+spec+.6*pow(abs(N.y),2.);
          col=dye*(.55+glow*2.+.24*sin(layer*13.-phase*2.))*occ+vec3(.34)*glow;
        }
        col+=dark*(vec3(.16,.34,.77)*rim*.67+vec3(.04,.02,.01)*diffuse);
        gl_FragColor=vec4(col*(1.+beat*.46),alpha);
        #include <colorspace_fragment>
      }`
  })
}
