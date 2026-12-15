import{n as e}from"./rolldown-runtime-DRW34idl.js";import{t}from"./renderer-BPqWKQdD.js";import{J as n,Q as r,R as i,V as a,Xt as o,Y as s,Yt as c,a as l,c as u,fn as d,k as f,r as p}from"./webgl-Ht_No-id.js";import{a as m,r as h,t as g}from"./objects-DPF22iMg.js";import{d as _,l as v}from"./preload-helper-BEgIsB9o.js";var y=new d;function b(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;y.copy(t),y[r]=0,y.normalize();let l=.5*o/(o+s),u=1-y.angleTo(e)/c;return Math.sign(y[n])===1?u*l:s/(o+s)+l+l*(1-u)}var x=class e extends p{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new d,c=new d,l=new d(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,h=new d,g=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,f[r+0]=c.x,f[r+1]=c.y,f[r+2]=c.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[a+0]=b(h,c,`z`,`y`,i,n),p[a+1]=1-b(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-b(h,c,`z`,`y`,i,n),p[a+1]=1-b(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-b(h,c,`x`,`z`,i,e),p[a+1]=b(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-b(h,c,`x`,`z`,i,e),p[a+1]=1-b(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-b(h,c,`x`,`y`,i,e),p[a+1]=1-b(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=b(h,c,`x`,`y`,i,e),p[a+1]=1-b(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function S(e=!1){return new o({defines:e?{RELIEF:1}:{},uniforms:{paint:{value:new u},base:{value:new u},last:{value:0},style:{value:0},height:{value:1},phase:{value:0},beat:{value:0},dark:{value:0},bend:{value:0}},vertexShader:`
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
      }`,fragmentShader:`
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
      }`})}var C=e({studio:()=>T}),w=i.clamp;function T(e,i){let d=e.getContext(`webgl2`,{antialias:!0,alpha:!0});if(!d)throw Error(`WebGL 2 is unavailable. Enable graphics acceleration and reload.`);let p=new t({canvas:e,context:d,antialias:!0,alpha:!0}),y=new c,b=new u,C=new a(new r(2,2),new o({uniforms:{tint:{value:new u},power:{value:0}},depthWrite:!1,transparent:!0,vertexShader:`varying vec2 v; void main(){v=position.xy; gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float power;
      void main(){
        float spot=pow(max(0.,1.-dot(v,v)),2.);
        gl_FragColor=vec4(tint,power*spot);
      }`}));C.frustumCulled=!1,C.renderOrder=-3;let T=h();T.renderOrder=-2,y.add(C,T);let E=new s(-1,1,1,-1,.1,100),D=new x(3.25,.083,1.75,3,.041),{position:O,normal:k}=D.attributes;for(let e=0;e<O.count;e++){let t=O.getX(e),n=O.getZ(e),r=k.getX(e),i=k.getZ(e),a=Math.hypot(r,i),o=a?r/a:Math.sign(t)*.707,s=a?i/a:Math.sign(n)*.707;O.setX(e,t+.19*(o-Math.sign(t))),O.setZ(e,n+.19*(s-Math.sign(n)))}let A=S(),j=S(!0);j.side=2;let M=new a(new l,A),N=``,P=!1,F=1;function I(e,t=!1){M.geometry.dispose(),M.geometry=e,M.material=t?j:A,F=Math.max(.01,e.boundingBox.max.y-e.boundingBox.min.y),P=t,N=t?``:i.name}y.add(M);let L=new f(D,A,60);L.frustumCulled=!1,y.add(L);let R=new n,z=new a(new r(1,1),new o({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.22,.14,.08,.24*exp(-dot(v,v)*22.));}`}));y.add(z);let B=!1,V=i.yaw,H=i.pitch,U=i.zoom,W=0,G=0,K=!0,q=!1,J=()=>0;function Y(){q||(p.setPixelRatio(Math.min(devicePixelRatio,2)),p.setSize(e.clientWidth,e.clientHeight,!1),K=!0)}let X=new ResizeObserver(Y);X.observe(e),Y();function Z(t){W=requestAnimationFrame(Z);let n=w((t-G)/1e3,0,.05);if(G=t,q||B&&!K)return;if(i.playing&&!B)i.phase+=n*i.speed,i.auto&&!i.name&&!P&&(i.yaw+=n*.23*i.speed);else if(!K&&Math.abs(V-i.yaw)+Math.abs(H-i.pitch)+Math.abs(U-i.zoom)<1e-4)return;if(B){Q(e.clientWidth,e.clientHeight,!1),K=!1;return}K=!1;let r=1-Math.exp(-14*n);V+=(i.yaw-V)*r,H+=(i.pitch-H)*r,U+=(i.zoom-U)*r,Q(e.clientWidth,e.clientHeight,!1)}function Q(t,n,r,a=i.phase,o=V,s=J(),c=!1){i.name&&i.name!==N&&m(i.name)&&I(g(i.name));let l=P||!!(i.name&&N===i.name);M.visible=l,L.visible=!l;let[u,d]=_(i),f=P?j:A,h=f.uniforms;if(h.paint.value.set(u),h.base.value.set(d),h.style.value=i.material,h.phase.value=a,h.height.value=F,h.bend.value=i.twist/115,h.beat.value=s,h.dark.value=Number(i.dark),f.transparent=i.material===1,f.depthWrite=i.material!==1,y.background=c?null:b.set(i.dark?`#101117`:`#f4f3ef`),z.visible=!c&&!i.dark,C.visible=i.dark&&!c,C.material.uniforms.tint.value.set(d).convertLinearToSRGB(),C.material.uniforms.power.value=(i.material===3?.35:.16)+.1*s,T.visible=!!i.sky&&!c,T.visible){let t=T.material.uniforms;t.phase.value=a,t.beat.value=s,t.color.value.set(u).convertLinearToSRGB(),t.sky.value=i.sky,t.scale.value=Math.max(.7,e.height/670),T.rotation.set(i.sky===2?1.06:.1,.15,a)}let v=1+s*.14,x=(i.layers-1)*i.spacing/100,S=l?5.9:Math.max(5.8,x+2.25),w=t/n,D=Math.max(S/.9,(l?r?5.2:6:!r&&t>780?5.8:4.35)/w)*100/U;if(E.top=D/2,E.bottom=-E.top,E.right=E.top*w,E.left=-E.right,E.updateProjectionMatrix(),l)M.position.set(0,.1,-10),M.rotation.set(H+.055*Math.cos(a),o+(i.auto?.35*Math.sin(a):0),0),M.scale.set(v,v,i.spacing/12*(.5+i.layers/64));else{L.scale.setScalar(v),L.rotation.x=H,L.position.set(0,.12,-10),L.count=i.layers,A.uniforms.last.value=i.layers-1;for(let e=0;e<i.layers;e++){let t=e/(i.layers-1)-.5,n=Math.sin(a+t*6.28),r=1,c=1,l=0,u=0;switch(i.form){case 1:r=c=.78+.23*Math.sin(t*15-a);break;case 2:r=c=.61,l=.87*Math.cos(t*8+a),u=.87*Math.sin(t*8+a);break;case 3:r=c=.15+.91*Math.cos(t*Math.PI);break;case 4:l=.72*n,r=.78,c=.55}R.position.set(l*Math.cos(o)+u*Math.sin(o),t*x,u*Math.cos(o)-l*Math.sin(o)),R.scale.set(r,1,c),R.rotation.y=o+t*i.twist*Math.PI/180+(.14+.34*s)*n,R.updateMatrix(),L.setMatrixAt(e,R.matrix)}L.instanceMatrix.needsUpdate=!0}z.scale.set(5,.86,1),z.position.set(0,l?-F/2-.46:-x/2*Math.cos(H)-1.45*Math.abs(Math.sin(H))-.18,-15),p.render(y,E)}return Z(performance.now()),{setAudio(e){J=e},usePhoto(e){I(e,!0),K=!0},clearPhoto(){P&&(M.geometry.dispose(),M.geometry=new l,P=!1,K=!0)},hasPhoto(){return P},refresh(){K=!0},reset(){V=i.yaw,H=i.pitch,U=i.zoom,K=!0},suspend(e){B=e,K=!0},snapshot(){return{...i,yaw:V,pitch:H}},capture(t,n,r=!1){let a=e.clientWidth,o=e.clientHeight,s=p.getPixelRatio(),c=!!(t&&n);try{return t&&n?(p.setDrawingBufferSize(t,n,1),Q(t,n,!0,i.phase,V,J(),r)):Q(a,o,!1,i.phase,V,J(),r),new Promise((t,n)=>{e.toBlob(e=>e?t(e):n(Error(`PNG unavailable`)))})}finally{(c||r)&&(p.setDrawingBufferSize(a,o,s),Q(a,o,!1))}},async movie(t,n,r){let a={...i,yaw:V};q=!0;try{return p.setDrawingBufferSize(t,n,1),await r((r,i)=>{let o=v(a,r,P);return Q(t,n,!0,o.phase,o.yaw,i),e})}finally{q=!1,Y(),Q(e.clientWidth,e.clientHeight,!1)}},dispose(){cancelAnimationFrame(W),X.disconnect(),L.dispose(),D.dispose(),A.dispose();for(let e of[z,T,C])e.geometry.dispose(),e.material.dispose();M.geometry.dispose(),j.dispose(),p.dispose()}}}export{C as n,T as r,w as t};