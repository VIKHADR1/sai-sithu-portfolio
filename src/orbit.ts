// Read the static choreography once per layer, keeping responsive lengths
// in CSS. Writing only transform components and opacity avoids restyling
// every descendant as the scene moves.
function settings(element: HTMLElement){
  const css=getComputedStyle(element)
  return {
    depth:1.7 + 1.85*Number(css.getPropertyValue('--depth-factor')||1.1),
    follow:Number(css.getPropertyValue('--follow')||.25),
    edge:Number(css.getPropertyValue('--fade-end')||.8)
  }
}

const layers = new WeakMap<HTMLElement,ReturnType<typeof settings>>()

export function drawOrbit(panel: HTMLElement,t: number, trail:number){
  const angle=t*Math.PI/2
  const sweep=.61*Math.sin(angle)-.025*Math.sin(angle*4)
  const recession=1-Math.cos(angle)
  const elements=panel.querySelectorAll<HTMLElement>('[data-orbit]')
  for(const el of elements) if(!layers.has(el))layers.set(el,settings(el))
  for(const el of elements){
    const {depth,follow,edge}=layers.get(el)!
    const scale=1/(1+recession*depth)
    const blend=Math.min(1,Math.max(0,(edge-Math.abs(t))/.34))
    const coast=trail*follow
    const style=el.style
    style.translate='calc('+(1-scale)+' * var(--anchor, 0px) + '+sweep+' * var(--radius,60vw) + '+((coast-t)*100)+'vw) 0'
    style.rotate='y calc('+(t+coast)+' * var(--yaw, 38deg))'
    style.scale=String(scale)
    style.opacity=String(blend*blend*(3-2*blend))
  }
}

export function resetOrbit(strip:HTMLElement){
  for(const el of strip.querySelectorAll<HTMLElement>('[data-orbit]')){
    el.style.translate=el.style.rotate=el.style.scale=el.style.opacity=''
  }
}
