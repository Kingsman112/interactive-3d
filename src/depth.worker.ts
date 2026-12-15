import * as ort from 'onnxruntime-web/wasm'

// Dedicated worker keeps inference off the render thread even without COOP/COEP.
self.onmessage=async ({data:{pixels,w,h,base}})=>{
  try{
    ort.env.wasm.numThreads=1
    ort.env.wasm.wasmPaths={mjs:new URL('ort-wasm-simd-threaded.mjs',base).href,wasm:new URL('ort-wasm-simd-threaded.wasm',base).href}
    const session=await ort.InferenceSession.create(new URL('depth.onnx',base).href,{executionProviders:['wasm']})
    self.postMessage({status:'Estimating distances…'})
    const size=w*h, rgb=new Float32Array(3*size)
    for(let i=0;i<size;i++){
      rgb[i]=(pixels[i*4]/255-.485)/.229
      rgb[size+i]=(pixels[i*4+1]/255-.456)/.224
      rgb[size*2+i]=(pixels[i*4+2]/255-.406)/.225
    }
    const outputs=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',rgb,[1,3,h,w])})
    const field=outputs[session.outputNames[0]].data as Float32Array
    if(field.length!==size || !field.every(Number.isFinite))throw Error('Invalid prediction')
    self.postMessage({field},{transfer:[field.buffer]})
  }catch(error){self.postMessage({error:String(error)})}
}
