// Each sample of the portrait becomes a point in a shallow 3D relief.
// Project the points individually so that the silhouette can turn and disintegrate.
const vertex = `#version 300 es
precision highp float;
uniform sampler2D portrait;
uniform int grid;
uniform float size;
uniform float yaw;
uniform float pitch;
uniform float scatter;
out vec4 color;

float rand(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx)*.1031);
  p3 += dot(p3, p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
void main() {
  vec2 uv = (vec2(gl_VertexID % grid, gl_VertexID / grid)+.5)/float(grid);
  vec3 rgb = texture(portrait,uv).rgb;
  if (rgb.r < .045) {
    gl_Position = vec4(-3.,-3.,0.,1.);
    return;
  }
  vec2 xy = uv*2.-1.;
  float depth = sqrt(max(0., 1. - dot(xy*vec2(2.15,1.74)+vec2(0.,.7),xy*vec2(2.15,1.74)+vec2(0.,.7))));
  vec3 p = vec3(xy, .34*depth + .075*rgb.r - .12*xy.x*xy.x);
  float seed = rand(uv);
  float wave = smoothstep(0.,1.,clamp(scatter*1.45 - seed*.45,0.,1.));
  float angle = rand(uv.yx)*6.28318 + wave*2.6;
  p += wave * vec3(cos(angle)*(1.+seed),sin(angle)*.72,rand(uv+.3)*2.-1.);
  p.xz = mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*p.xz;
  p.yz = mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch))*p.yz;
  gl_Position = vec4(p.x,-p.y,0.,1.65 - p.z*.35*wave);
  gl_PointSize = size*(1.+wave*seed);
  float fade = 1.-smoothstep(.62,.99,length(gl_Position.xy / gl_Position.w));
  color = vec4(mix(rgb,vec3(1.,.3,.05),wave*seed),(1.-.65*wave)*fade);
}`

const fragment = `#version 300 es
precision mediump float;
in vec4 color;
out vec4 outColor;
void main() { outColor = color; }
`

export function createPortrait(canvas: HTMLCanvasElement | OffscreenCanvas, image: HTMLImageElement | ImageBitmap) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  })
  if (!gl) return
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return
  }
  gl.useProgram(program)
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  const grid = gl.getUniformLocation(program, 'grid')
  const size = gl.getUniformLocation(program, 'size')
  const scatter = gl.getUniformLocation(program, 'scatter')
  const yaw = gl.getUniformLocation(program, 'yaw')
  const pitch = gl.getUniformLocation(program, 'pitch')
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
  return {
    render(amount: number, x: number, y: number, pixels: number,compact:boolean) {
      if (canvas.width !== pixels) {
        canvas.width = pixels
        canvas.height = pixels
        gl.viewport(0, 0, pixels, pixels)
      }
      const count = Math.min(compact?220:540, Math.ceil(pixels / 1.65))
      gl.uniform1i(grid, count)
      gl.uniform1f(size, (pixels / (count * 1.65)) * 1.14)
      gl.uniform1f(scatter, amount)
      gl.uniform1f(yaw, x)
      gl.uniform1f(pitch, y)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS, 0, count * count)
    },
    dispose() {
      gl.deleteTexture(texture)
      gl.deleteProgram(program)
    },
  }
}
