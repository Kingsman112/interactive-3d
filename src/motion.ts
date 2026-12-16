// Damped spring chain. Pressure travels between adjacent bands and returns to rest.
export class SoftBody {
  readonly positions=new Float32Array(32)
  private velocity=new Float32Array(32)
  x=0; y=0; pressure=0
  private target=0
  private age=1
  private remainder=0
  active=false
  push(x:number,y:number,strength:number){
    // Even a tap shorter than a frame should leave an impulse.
    if(!this.active)this.pressure=.7*strength
    this.x=x;this.y=y;this.target=strength;this.age=0;this.active=true
  }
  release(){this.target=0}
  reset(){
    this.positions.fill(0);this.velocity.fill(0)
    this.active=false;this.pressure=this.target=this.remainder=0
  }
  advance(dt:number,held:boolean){
    if(!this.active)return
    const h=1/120
    const a=this.positions,v=this.velocity
    this.remainder+=Math.min(.05,Math.max(0,dt))
    while(this.remainder>=h){
      this.remainder-=h
      this.age+=h
      if(!held && this.age>.11)this.release()
      this.pressure+=(this.target-this.pressure)*.18
      let moving=0
      for(let i=0;i<32;i++){
        const y=(i/31-.5)*5
        const strain=a[Math.max(0,i-1)]+a[Math.min(31,i+1)]-2*a[i]
        const load=this.pressure*Math.exp(-4*(y-this.y)**2)
        v[i]+=h*(400*strain+165*(load-a[i])-7.5*v[i])
        moving+=Math.abs(v[i])+Math.abs(a[i])
      }
      for(let i=0;i<32;i++)a[i]+=h*v[i]
      if(!this.target && moving<.002 && this.pressure<.001){this.reset();break}
    }
  }
}

// All paths have a periodic position and velocity, including the loop seam.
export function cameraPath(mode:number,phase:number,amount:number){
  const a=amount/100, t=phase, x=Math.sin(t),y=Math.cos(t)
  switch(mode){
    case 1:return [x*.56*a,Math.sin(t*2)*.13*a,1+.065*a*y]
    case 2:return [x*.12*a,.08*y*a,1+.19*a*y]
    case 3:return [x*.34*a,y*.32*a,1+.09*a*Math.sin(2*t)]
    case 4:return [.43*a*x,.17*a*Math.cos(t*2),1+.18*a*Math.sin(t-.48)]
    case 5:return [.89*a*x,.21*a*Math.sin(t*2+.3),1+.28*a*Math.cos(2*t)]
    case 6:return [.27*a*Math.sin(t*2),.43*a*y,1+.15*a*x]
    default:return [0,0,1]
  }
}

export function chooseQuality(choice:number,coarse:boolean,cores:number,ram:number){
  if(choice)return choice
  if(coarse || cores<=4 || ram<=4)return 1
  if(cores>=12 && ram>=8)return 3
  return 2
}
