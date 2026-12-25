// Read the static choreography once per layer, keeping responsive lengths
// in CSS. Writing only transform components and opacity avoids restyling
// every descendant as the scene moves.
function settings(element: HTMLElement){
  const css=getComputedStyle(element)
  const radius = css.getPropertyValue('--radius').trim() || '60vw'
  const yaw = css.getPropertyValue('--yaw').trim() || '38deg'
  return {
    radius: radius.endsWith('vw') ? parseFloat(radius) : NaN,
    yaw: yaw.endsWith('deg') ? parseFloat(yaw) : NaN,
    depth:1.7 + 1.85*Number(css.getPropertyValue('--depth-factor')||1.1),
    follow:Number(css.getPropertyValue('--follow')||.25),
    edge:Number(css.getPropertyValue('--fade-end')||.8)
  }
}

const layers = new WeakMap<HTMLElement,ReturnType<typeof settings>>()

export function drawOrbit(panel: HTMLElement,t: number, trail:number, opening = false){
  const angle=t*Math.PI/2
  const sweep=.61*Math.sin(angle)-.025*Math.sin(angle*4)
  const recession=1-Math.cos(angle)
  const elements=panel.querySelectorAll<HTMLElement>('[data-orbit]')
  for(const el of elements) if(!layers.has(el))layers.set(el,settings(el))
  for(const el of elements){
    const {depth,follow,edge,radius,yaw}=layers.get(el)!
    const scale=1/(1+recession*depth)
    const blend=Math.min(1,Math.max(0,(edge-Math.abs(t))/.34))
    const coast=trail*follow
    const style=el.style
    // Portrait layouts center the opening layers, so their anchor offset is zero.
    if (opening && Number.isFinite(radius + yaw)) {
      style.translate = (sweep * radius + (coast - t) * 100) + 'vw 0'
      // With no perspective a Y rotation projects to this same horizontal
      // compression. Keep each layer flat so the phone can reuse its texture.
      style.rotate = 'none'
      style.scale = scale * Math.cos((t + coast) * yaw * Math.PI / 180) + ' ' + scale
    } else {
      style.translate='calc('+(1-scale)+' * var(--anchor, 0px) + '+sweep+' * var(--radius,60vw) + '+((coast-t)*100)+'vw) 0'
      style.rotate='y calc('+(t+coast)+' * var(--yaw, 38deg))'
      style.scale=String(scale)
    }
    style.opacity=String(blend*blend*(3-2*blend))
  }
}

export function resetOrbit(strip:HTMLElement){
  for(const el of strip.querySelectorAll<HTMLElement>('[data-orbit]')){
    el.style.translate=el.style.rotate=el.style.scale=el.style.opacity=''
  }
}
