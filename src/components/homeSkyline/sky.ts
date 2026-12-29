/**
 * Pushpo: the sky behind the street, drawn by the graphics card (plain WebGL, no library).
 * t = time of the day: 0 first light, 0.4 day, 0.7 sunset, 1 night.
 */
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;
uniform vec2 R;uniform float t,s;uniform vec2 sun;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
vec3 r(vec3 a,vec3 b,vec3 c,vec3 d,vec3 e){
if(t<.4)return mix(a,b,smoothstep(0.,.3,t));
if(t<.7)return mix(b,c,smoothstep(.44,.7,t));
if(t<.86)return mix(c,d,(t-.7)/.16);
return mix(d,e,smoothstep(.86,1.,t));}
void main(){vec2 u=gl_FragCoord.xy/R;float as=R.x/R.y;
vec3 top=r(vec3(.60,.77,.84),vec3(.42,.72,.85),vec3(.15,.29,.40),vec3(.04,.14,.20),vec3(.008,.07,.075));
vec3 mid=r(vec3(.93,.87,.79),vec3(.74,.89,.93),vec3(.62,.49,.47),vec3(.20,.25,.33),vec3(.015,.13,.125));
vec3 low=r(vec3(.99,.80,.62),vec3(.96,.985,.97),vec3(.99,.66,.36),vec3(.71,.42,.36),vec3(.05,.25,.22));
float y=u.y;vec3 c=mix(low,mid,smoothstep(.12,.52,y));c=mix(c,top,smoothstep(.45,1.,y));
vec2 d=(u-sun)*vec2(as,1.);float l=length(d);
float nite=smoothstep(.8,.97,t);float dusk=smoothstep(.45,.68,t)*(1.-smoothstep(.78,.94,t));
vec3 sc=mix(vec3(1.,.97,.86),vec3(1.,.62,.30),dusk+(1.-smoothstep(0.,.25,t))*.6);
float gl=clamp((1.-nite)*(exp(-l*6.)*.62+exp(-l*2.1)*.24*(1.+dusk)),0.,1.);c=mix(c,1.-(1.-c)*(1.-sc*.92),gl);
c=mix(c,vec3(1.,.985,.93),(1.-nite)*smoothstep(.047,.041,l));
vec2 q=vec2(u.x*as*1.35-s*.006,u.y*2.7+u.x*.25);
float f=fb(q+fb(q*1.7+s*.008)*.75);
float cl=smoothstep(.49,.86,f)*smoothstep(.2,.5,y)*(1.-smoothstep(.93,1.15,y));
vec3 cc=r(vec3(1.,.90,.82),vec3(1.),vec3(1.,.70,.52),vec3(.50,.35,.40),vec3(.07,.19,.19));
cc=mix(cc*.86,cc,smoothstep(.5,.95,f));
c=mix(c,cc,cl*mix(.85,.42,nite));
vec2 g=gl_FragCoord.xy/2.6;vec2 id=floor(g);float st=h(id);
float tw=.65+.35*sin(s*1.4+st*90.);
c+=vec3(.9,1.,.94)*step(.9965,st)*nite*smoothstep(.3,.75,y)*(1.-cl)*tw*smoothstep(.55,.1,length(fract(g)-.5));
vec2 m=(u-(as<1.?vec2(.2,.545):vec2(.76,.84)))*vec2(as,1.);float ml=length(m);
c+=vec3(.75,.95,.85)*nite*exp(-ml*6.)*.22;
float moon=smoothstep(.040,.036,ml)*smoothstep(.034,.040,length(m-vec2(.017,.012)));
c=mix(c,vec3(.97,1.,.95),nite*moon);
c+=(h(gl_FragCoord.xy+fract(s))-.5)/200.;
gl_FragColor=vec4(c,1.);}`

export type Sky = { set: (t: number) => void; run: (on: boolean) => void; dispose: () => void }

export const makeSky = (canvas: HTMLCanvasElement, still: boolean): Sky | null => {
  const gl = canvas.getContext('webgl', {
    antialias: false,
    alpha: false,
    powerPreference: 'low-power',
  })
  if (!gl) return null
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }
  const p = gl.createProgram()!
  gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT))
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null
  gl.useProgram(p)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const at = gl.getAttribLocation(p, 'p')
  gl.enableVertexAttribArray(at)
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
  const u = (n: string) => gl.getUniformLocation(p, n)
  const [uR, uT, uS, uSun] = [u('R'), u('t'), u('s'), u('sun')]
  let t = 0
  let on = false
  let raf = 0
  let last = 0
  const draw = (now: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uR, canvas.width, canvas.height)
    gl.uniform1f(uT, t)
    gl.uniform1f(uS, now / 1000)
    // the sun climbs, stands high at midday and goes down on the right
    const a = Math.min(1, t / 0.8)
    gl.uniform2f(
      uSun,
      (canvas.width < canvas.height ? 0.02 : 0.44) + a * 0.36,
      0.34 + Math.sin(Math.min(1, a * 1.04) * Math.PI) * (canvas.width < canvas.height ? 0.2 : 0.4),
    )
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const loop = (now: number) => {
    if (!on) return
    // clouds are slow: 30 pictures a second are enough
    if (now - last > 31) {
      last = now
      draw(now)
    }
    raf = requestAnimationFrame(loop)
  }
  const size = () => {
    const k = Math.min(1, 1500 / Math.max(1, canvas.clientWidth))
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * k))
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * k))
    draw(performance.now())
  }
  const ro = new ResizeObserver(size)
  ro.observe(canvas)
  size()
  return {
    set: (v) => {
      t = v
      if (still || !on) draw(performance.now())
    },
    run: (v) => {
      if (still || v === on) return
      on = v
      if (on) raf = requestAnimationFrame(loop)
    },
    dispose: () => {
      on = false
      cancelAnimationFrame(raf)
      ro.disconnect()
    },
  }
}
