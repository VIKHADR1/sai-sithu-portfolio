import { createPortrait } from './portrait'

type Init = { surface: OffscreenCanvas; image: ImageBitmap }
type Frame = Parameters<NonNullable<ReturnType<typeof createPortrait>>['render']>
let portrait: ReturnType<typeof createPortrait>

self.onmessage = ({data}:MessageEvent<Init|Frame>)=>{
  if(Array.isArray(data)){
    portrait?.render(...data)
    self.postMessage('painted')
    return
  }
  portrait=createPortrait(data.surface,data.image)
  data.image.close()
  self.postMessage(portrait?'ready':'unavailable')
}
