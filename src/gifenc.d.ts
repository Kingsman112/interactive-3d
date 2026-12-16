declare module 'gifenc/dist/gifenc.esm.js' {
  type Palette = number[][]
  export function GIFEncoder(): {
    writeFrame(data: Uint8Array, width: number, height: number,
      options: {palette?:Palette, repeat:number, delay:number, dispose:number,
        transparent:boolean, transparentIndex:number}):void
    finish():void
    bytesView():Uint8Array<ArrayBuffer>
  }
  export function quantize(data: Uint8ClampedArray, colors: number):Palette
  export function nearestColorIndex(palette:Palette, pixel:number[]):number
}
