import { loadThree } from './three'

/*
 * Pushpo: one flat as a 3D model. The floor is the real plan from the brochure; its walls and
 * windows (public/homes/plans/<code>.json, measured from the same drawing) grow out of it.
 */
type PlanFile = {
  w: number
  h: number
  walls: number[]
  glass: number[]
  spots: [string, number, number][]
}
export type PlanRoom = {
  show: (code: string) => Promise<void>
  look: (spot: number | null) => void
  above: (on: boolean) => void
  zoom: (step: number) => void
  dispose: () => void
}
const FT = 1 / 28 // plan pixels to feet
const HIGH = 5.6

export const makePlanRoom = async (
  host: HTMLElement,
  pins: () => (HTMLElement | null)[],
  still: boolean,
): Promise<PlanRoom> => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- three.js comes from the CDN without types
  const T = (await loadThree()) as any
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputEncoding = T.sRGBEncoding
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  const canvas: HTMLCanvasElement = renderer.domElement
  host.prepend(canvas)

  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(30, 1, 1, 400)
  scene.add(new T.HemisphereLight(0xffffff, 0xc9d8cc, 0.7))
  const sun = new T.DirectionalLight(0xfff0d2, 0.52)
  sun.position.set(-34, 46, 22)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, {
    left: -45,
    right: 45,
    top: 45,
    bottom: -45,
    near: 1,
    far: 140,
  })
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.05
  sun.shadow.radius = 4
  scene.add(sun)
  const catcher = new T.Mesh(new T.PlaneGeometry(260, 260), new T.ShadowMaterial({ opacity: 0.16 }))
  catcher.rotation.x = -Math.PI / 2
  catcher.position.y = -1.25
  catcher.receiveShadow = true
  scene.add(catcher)

  const paint = (hex: number) => new T.Color(hex).convertSRGBToLinear()
  const box = new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
  const side = new T.MeshStandardMaterial({ color: paint(0xf7f5ee), roughness: 0.9 })
  const cap = new T.MeshStandardMaterial({ color: paint(0x0b4a40), roughness: 0.8 })
  const wallMat = [side, side, cap, side, side, side]
  const glassMat = new T.MeshStandardMaterial({
    color: paint(0x9fd8cf),
    transparent: true,
    opacity: 0.42,
    roughness: 0.1,
  })
  const edge = new T.MeshStandardMaterial({ color: paint(0x0d5f51), roughness: 0.7 })
  const loader = new T.TextureLoader()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let model: any = null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let rise: any = null
  let plan: PlanFile | null = null
  let ask = 0
  let grow = 1
  let growTo = 1
  let size = 40

  // camera: angle around, angle from above, distance, and the point it looks at
  const now = { a: -0.7, b: 0.9, r: 90, x: 0, z: 0 }
  const to = { a: -0.62, b: 0.86, r: 78, x: 0, z: 0 }
  let zoomK = 1
  let top = false
  let focus: number | null = null
  let touched = false
  let dirty = true
  let visible = false
  let raf = 0

  const fit = () => {
    const w = host.clientWidth
    const h = host.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    aim()
    dirty = true
  }
  const aim = () => {
    const wide = Math.max(1, 1.36 / camera.aspect)
    if (focus !== null && plan) {
      const [, x, y] = plan.spots[focus]
      to.x = (x - plan.w / 2) * FT
      to.z = (y - plan.h / 2) * FT
      to.r = size * 0.92 * wide * zoomK
      to.b = 0.62
    } else {
      to.x = 0
      to.z = 0
      to.r = size * (top ? 2.05 : 1.86) * wide * zoomK
      to.b = top ? 0.001 : 0.86
      if (top) to.a = Math.round(to.a / (Math.PI * 2)) * Math.PI * 2
    }
    dirty = true
  }

  const v = new T.Vector3()
  let last = 0
  const frame = (ms: number) => {
    if (!visible) return
    raf = requestAnimationFrame(frame)
    const dt = Math.min(50, ms - (last || ms))
    last = ms
    if (!touched && !still && !top && focus === null) to.a += dt * 0.00009
    const k = still ? 1 : 1 - Math.exp(-dt / 230)
    let move = 0
    for (const key of ['a', 'b', 'r', 'x', 'z'] as const) {
      const d = to[key] - now[key]
      move += Math.abs(d)
      now[key] += d * k
    }
    if (grow !== growTo) {
      grow += (growTo - grow) * (still ? 1 : 1 - Math.exp(-dt / (growTo ? 340 : 90)))
      if (Math.abs(growTo - grow) < 0.002) grow = growTo
      if (rise) rise.scale.y = Math.max(0.001, grow)
      renderer.shadowMap.needsUpdate = true
      move = 1
    }
    if (move < 0.0006 && !dirty) return
    dirty = false
    camera.position.set(
      now.x + Math.sin(now.a) * Math.sin(now.b) * now.r,
      Math.cos(now.b) * now.r,
      now.z + Math.cos(now.a) * Math.sin(now.b) * now.r,
    )
    camera.lookAt(now.x, focus === null ? 0 : 1, now.z)
    renderer.render(scene, camera)
    if (plan) {
      const list = pins()
      plan.spots.forEach(([, x, y], i) => {
        const el = list[i]
        if (!el) return
        v.set((x - plan!.w / 2) * FT, HIGH * 0.55 * grow, (y - plan!.h / 2) * FT).project(camera)
        el.style.transform = `translate(-50%,-50%) translate(${(((v.x + 1) / 2) * host.clientWidth).toFixed(1)}px,${(((1 - v.y) / 2) * host.clientHeight).toFixed(1)}px)`
      })
    }
  }

  const drop = () => {
    if (!model) return
    scene.remove(model)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    model.traverse((o: any) => {
      if (o.isInstancedMesh) o.dispose()
      if (o.userData.own) {
        o.geometry.dispose()
        o.material[2].map?.dispose()
        o.material[2].dispose()
      }
    })
    model = null
  }
  const boxes = (list: number[], mat: unknown, high: number, pad: number, shadow: boolean) => {
    const n = list.length / 4
    const mesh = new T.InstancedMesh(box, mat, n)
    const m = new T.Matrix4()
    const p = plan!
    for (let i = 0; i < n; i++) {
      const [x0, y0, x1, y1] = list.slice(i * 4, i * 4 + 4)
      const w = Math.max(3, x1 - x0) * FT + pad
      const d = Math.max(3, y1 - y0) * FT + pad
      m.makeScale(w, high, d)
      m.setPosition(((x0 + x1) / 2 - p.w / 2) * FT, 0, ((y0 + y1) / 2 - p.h / 2) * FT)
      mesh.setMatrixAt(i, m)
    }
    mesh.castShadow = shadow
    mesh.receiveShadow = true
    return mesh
  }

  const show = async (code: string) => {
    const mine = ++ask
    const [file, map] = await Promise.all([
      fetch(`/homes/plans/${code}.json`).then((r) => {
        if (!r.ok) throw new Error(`Plan ${code}: ${r.status}`)
        return r.json() as Promise<PlanFile>
      }),
      new Promise((ok, no) => loader.load(`/homes/plans/${code}.webp`, ok, undefined, no)),
    ])
    if (mine !== ask) return
    if (model && !still) {
      growTo = 0
      await new Promise((ok) => setTimeout(ok, 330))
      if (mine !== ask) return
    }
    drop()
    plan = file
    const W = file.w * FT
    const D = file.h * FT
    size = Math.max(W, D * 1.1, 30)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tex = map as any
    tex.encoding = T.sRGBEncoding
    tex.anisotropy = 8
    const paper = new T.MeshStandardMaterial({ map: tex, roughness: 0.95 })
    const slab = new T.Mesh(new T.BoxGeometry(W + 1.4, 1.2, D + 1.4), [
      edge,
      edge,
      paper,
      edge,
      edge,
      edge,
    ])
    slab.position.y = -0.62
    slab.receiveShadow = true
    slab.castShadow = true
    slab.userData.own = true
    // the picture keeps its real size; the slab is a little larger
    const uv = slab.geometry.attributes.uv
    for (let i = 8; i < 12; i++) {
      uv.setXY(
        i,
        0.5 + (uv.getX(i) - 0.5) * ((W + 1.4) / W),
        0.5 + (uv.getY(i) - 0.5) * ((D + 1.4) / D),
      )
    }
    model = new T.Group()
    rise = new T.Group()
    rise.add(boxes(file.walls, wallMat, HIGH, 0.04, true))
    rise.add(boxes(file.glass, glassMat, HIGH * 0.93, 0, false))
    model.add(slab, rise)
    scene.add(model)
    grow = still ? 1 : 0.001
    growTo = 1
    rise.scale.y = grow
    focus = null
    zoomK = 1
    renderer.shadowMap.needsUpdate = true
    aim()
  }

  // turn with the mouse or a finger (up and down keeps scrolling the page on a phone)
  let hold: { x: number; y: number } | null = null
  const down = (e: PointerEvent) => {
    hold = { x: e.clientX, y: e.clientY }
    touched = true
    canvas.setPointerCapture(e.pointerId)
  }
  const drag = (e: PointerEvent) => {
    if (!hold) return
    if (top) {
      top = false
      aim()
      host.dispatchEvent(new CustomEvent('tilt'))
    }
    to.a -= (e.clientX - hold.x) * 0.0065
    to.b = Math.min(1.25, Math.max(0.12, to.b - (e.clientY - hold.y) * 0.005))
    hold = { x: e.clientX, y: e.clientY }
  }
  const up = () => (hold = null)
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', drag)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)

  const ro = new ResizeObserver(fit)
  ro.observe(host)
  const io = new IntersectionObserver(([e]) => {
    const on = e.isIntersecting
    if (on === visible) return
    visible = on
    last = 0
    dirty = true
    if (on) raf = requestAnimationFrame(frame)
  })
  io.observe(host)
  fit()

  return {
    show,
    look: (i) => {
      focus = i
      if (i !== null) top = false
      touched = touched || i !== null
      aim()
    },
    above: (on) => {
      top = on
      focus = null
      aim()
    },
    zoom: (step) => {
      zoomK = Math.min(1.5, Math.max(0.45, zoomK * step))
      aim()
    },
    dispose: () => {
      ask++
      visible = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      drop()
      box.dispose()
      renderer.dispose()
      canvas.remove()
    },
  }
}
