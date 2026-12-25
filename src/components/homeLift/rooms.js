/*
 * Pushpo: the building of the home design "Ride the lift". Every section of the page is one
 * floor, cut open at the front. All furniture is made here in code; there are no model files.
 * three.js r128 (global THREE) is loaded by LiftEngine.tsx before this runs.
 *
 * Units are metres. One floor is 4 high; its front edge is at z = 0, the back wall at -BACK.
 */
/* global THREE */

const H = 4
const SLAB = 0.24
const BACK = 3.5
const FOV = 15

export const buildHouse = (canvas, names, small) => {
  const T = THREE
  const lin = (c) => new T.Color(c).convertSRGBToLinear()
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const trash = []

  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  renderer.outputEncoding = T.sRGBEncoding
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene()
  renderer.autoClear = false
  renderer.setClearColor('#cfe6ea')
  const camera = new T.PerspectiveCamera(FOV, 1, 1, 260)

  scene.add(new T.HemisphereLight(lin('#ffffff'), lin('#d9cfb8'), 0.66))
  const sun = new T.DirectionalLight(lin('#fff2dc'), 0.62)
  sun.position.set(-9, 9, 15)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048)
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, near: 1, far: 50 })
  sun.shadow.bias = -0.0008
  sun.shadow.normalBias = 0.02
  sun.shadow.radius = 5
  scene.add(sun)

  /* ---------- colours, drawings ---------- */
  const mats = new Map()
  const mat = (color, more = {}) => {
    const key = color + JSON.stringify(more)
    if (!mats.has(key))
      mats.set(key, new T.MeshStandardMaterial({ color: lin(color), roughness: 0.85, ...more }))
    return mats.get(key)
  }
  const glow = (color, power = 1) =>
    new T.MeshStandardMaterial({ color: 0, emissive: lin(color), emissiveIntensity: power })
  const draw = (w, h, paint, repeat) => {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    paint(c.getContext('2d'), w, h)
    const t = new T.CanvasTexture(c)
    t.encoding = T.sRGBEncoding
    t.anisotropy = 4
    if (repeat) {
      t.wrapS = t.wrapT = T.RepeatWrapping
      t.repeat.set(...repeat)
    }
    trash.push(t)
    return t
  }
  const paper = (texture, more) => new T.MeshStandardMaterial({ map: texture, roughness: 0.9, ...more })

  /* ---------- pieces ---------- */
  const shadows = (m) => {
    m.castShadow = m.receiveShadow = true
    return m
  }
  const boxes = new Map()
  /** A box with soft edges. x / z = middle, y = bottom. */
  const box = (g, w, h, d, m, x, y, z, turn = 0, r = 0.02) => {
    const key = [w, h, d, r].join()
    if (!boxes.has(key)) {
      const k = Math.min(r, w / 2.1, h / 2.1, d / 2.1)
      const s = new T.Shape()
      const a = w / 2 - k
      const b = h / 2 - k
      s.moveTo(-a, -b).lineTo(a, -b).lineTo(a, b).lineTo(-a, b).closePath()
      const e = new T.ExtrudeGeometry(s, {
        depth: Math.max(0.001, d - 2 * k),
        bevelEnabled: true,
        bevelThickness: k,
        bevelSize: k,
        bevelSegments: k > 0.03 ? 5 : 2,
      })
      e.translate(0, h / 2, -d / 2 + k)
      boxes.set(key, e)
    }
    const mesh = shadows(new T.Mesh(boxes.get(key), typeof m === 'string' ? mat(m) : m))
    mesh.position.set(x, y, z)
    mesh.rotation.y = turn
    g.add(mesh)
    return mesh
  }
  const tube = (g, r1, r2, h, m, x, y, z, n = 24) => {
    const mesh = shadows(
      new T.Mesh(new T.CylinderGeometry(r1, r2, h, n), typeof m === 'string' ? mat(m) : m),
    )
    mesh.position.set(x, y + h / 2, z)
    g.add(mesh)
    return mesh
  }
  const ball = (g, r, m, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const mesh = shadows(
      new T.Mesh(new T.SphereGeometry(r, 20, 14), typeof m === 'string' ? mat(m) : m),
    )
    mesh.position.set(x, y, z)
    mesh.scale.set(sx, sy, sz)
    g.add(mesh)
    return mesh
  }
  const stick = (g, a, b, r, m) => {
    const p = new T.Vector3(...a)
    const q = new T.Vector3(...b)
    const mesh = tube(g, r, r, p.distanceTo(q), m, 0, 0, 0, 8)
    mesh.position.copy(p.clone().add(q).multiplyScalar(0.5))
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.sub(p).normalize())
    return mesh
  }
  const plane = (g, w, h, m, x, y, z) => {
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), m)
    mesh.position.set(x, y, z)
    mesh.receiveShadow = true
    g.add(mesh)
    return mesh
  }
  const halo = draw(128, 128, (c) => {
    const k = c.createRadialGradient(64, 64, 2, 64, 64, 64)
    k.addColorStop(0, 'rgba(255,214,140,.5)')
    k.addColorStop(0.4, 'rgba(255,200,120,.17)')
    k.addColorStop(1, 'rgba(255,190,110,0)')
    c.fillStyle = k
    c.fillRect(0, 0, 128, 128)
  })
  const light = (g, x, y, z, size) => {
    const m = plane(
      g,
      size,
      size,
      new T.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
      x,
      y,
      z,
    )
    m.receiveShadow = false
  }

  const leafShape = new T.Shape()
  leafShape.moveTo(0, 0)
  leafShape.quadraticCurveTo(0.16, 0.24, 0, 0.62)
  leafShape.quadraticCurveTo(-0.16, 0.24, 0, 0)
  const leaf = new T.ShapeGeometry(leafShape, 8)
  {
    const p = leaf.attributes.position
    for (let i = 0; i < p.count; i++) p.setZ(i, -0.5 * p.getY(i) ** 2 + 0.6 * Math.abs(p.getX(i)))
    leaf.computeVertexNormals()
  }
  const GREENS = ['#3f7d3b', '#5c9a3f', '#2f6a45', '#7fb545']
  const moving = []
  const plant = (g, x, y, z, size, count = 16, tilt = 0.75) => {
    const p = new T.Group()
    for (let i = 0; i < count; i++) {
      const l = shadows(
        new T.Mesh(leaf, mat(GREENS[Math.floor(rnd() * 4)], { side: T.DoubleSide })),
      )
      l.rotation.order = 'YXZ'
      l.rotation.y = i * 2.4 + rnd()
      l.rotation.x = 0.12 + (i / count) * tilt + rnd() * 0.14
      l.scale.setScalar(size * (0.8 + rnd() * 0.5))
      l.position.y = (1 - i / count) * size * 0.3
      p.add(l)
    }
    p.position.set(x, y, z)
    g.add(p)
    moving.push({ o: p, k: rnd() * 6, a: 0.025 })
    return p
  }
  const pot = (g, x, y, z, r, color, size, count, tilt) => {
    tube(g, r, r * 0.76, r * 1.7, color, x, y, z)
    tube(g, r * 0.92, r * 0.92, 0.02, '#4b3a2c', x, y + r * 1.69, z)
    plant(g, x, y + r * 1.7, z, size, count, tilt)
  }

  const skyline = draw(1024, 640, (c, w, h) => {
    const k = c.createLinearGradient(0, 0, 0, h)
    k.addColorStop(0, '#9fd0e6')
    k.addColorStop(0.7, '#e7f3ea')
    c.fillStyle = k
    c.fillRect(0, 0, w, h)
    ;[
      ['#c3dcd9', 0.44, 46],
      ['#9fc4bd', 0.56, 60],
      ['#7dab9f', 0.68, 74],
    ].forEach(([color, base, step], row) => {
      for (let x = -20; x < w; x += step * (0.6 + rnd() * 0.5)) {
        const top = h * (base + rnd() * 0.18)
        const bw = step * (0.55 + rnd() * 0.5)
        c.fillStyle = color
        c.fillRect(x, top, bw, h)
        c.fillStyle = 'rgba(255,255,255,.35)'
        for (let y = top + 9; y < h; y += 15)
          for (let q = x + 6; q < x + bw - 7; q += 12) if (rnd() > 0.35 + row * 0.05) c.fillRect(q, y, 5, 7)
      }
    })
    c.fillStyle = '#5a9a55'
    for (let x = 0; x < w; x += 26) {
      c.beginPath()
      c.arc(x, h - 12 - rnd() * 14, 30 + rnd() * 16, 0, 7)
      c.fill()
    }
  })
  const windowAt = (g, x, y, w, h, panes = 3, frame = '#ffffff') => {
    const t = skyline.clone()
    t.needsUpdate = true
    t.repeat.set(Math.min(1, w / 4.2), Math.min(1, h / 2.6))
    t.offset.set(rnd() * (1 - t.repeat.x), 0.12)
    trash.push(t)
    const view = plane(g, w, h, new T.MeshBasicMaterial({ map: t }), x, y + h / 2, -BACK + 0.012)
    view.receiveShadow = false
    const f = mat(frame)
    const z = -BACK + 0.05
    box(g, w + 0.16, 0.08, 0.14, f, x, y - 0.08, z)
    box(g, w + 0.16, 0.08, 0.1, f, x, y + h, z)
    for (let i = 0; i <= panes; i++) box(g, 0.06, h, 0.08, f, x - w / 2 + (w * i) / panes, y, z)
  }
  const curtain = (g, x, y, w, h, color) => {
    const geo = new T.PlaneGeometry(w, h, 40, 1)
    const p = geo.attributes.position
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / w) * 34) * 0.05)
    geo.computeVertexNormals()
    const m = shadows(new T.Mesh(geo, mat(color, { side: T.DoubleSide })))
    m.position.set(x, y + h / 2, -BACK + 0.2)
    g.add(m)
  }
  const pendant = (g, x, z, drop, color) => {
    stick(g, [x, H, z], [x, H - drop, z], 0.008, '#333')
    const shade = shadows(
      new T.Mesh(new T.CylinderGeometry(0.05, 0.27, 0.24, 28, 1, true), mat(color, { side: T.DoubleSide })),
    )
    shade.position.set(x, H - drop - 0.12, z)
    g.add(shade)
    const b = ball(g, 0.075, glow('#ffdf9a'), x, H - drop - 0.18, z)
    b.castShadow = false
    light(g, x, H - drop - 0.2, z + 0.1, 1.7)
  }

  /* ---------- the shell of a floor ---------- */
  const wallPaint = (color, kind) =>
    draw(512, 512, (c, w, h) => {
      c.fillStyle = color
      c.fillRect(0, 0, w, h)
      if (kind === 'tiles') {
        c.strokeStyle = 'rgba(13,95,81,.13)'
        c.lineWidth = 2
        for (let i = 0; i <= 8; i++) {
          c.strokeRect(-2, (i * h) / 8, w + 4, h / 8)
          for (let j = 0; j < 8; j++) c.strokeRect((j * w) / 8 + (i % 2) * 32, (i * h) / 8, w / 8, h / 8)
        }
      }
      if (kind === 'concrete')
        for (let i = 0; i < 2600; i++) {
          c.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '80,76,66'},${rnd() * 0.07})`
          const s = 2 + rnd() * 26
          c.fillRect(rnd() * w, rnd() * h, s, s * 0.5)
        }
    }, [8, 1])
  const planks = (a, b) =>
    draw(512, 512, (c, w, h) => {
      for (let i = 0; i < 8; i++) {
        c.fillStyle = i % 2 ? a : b
        c.fillRect(0, (i * h) / 8, w, h / 8)
        c.fillStyle = 'rgba(70,45,20,.2)'
        c.fillRect(0, (i * h) / 8, w, 2)
        c.fillRect(rnd() * w, (i * h) / 8, 3, h / 8)
      }
    }, [6, 2])
  const check = (a, b) =>
    draw(256, 256, (c) => {
      c.fillStyle = a
      c.fillRect(0, 0, 256, 256)
      c.fillStyle = b
      c.fillRect(0, 0, 128, 128)
      c.fillRect(128, 128, 128, 128)
    }, [22, 3])
  const W = 46
  const shell = (g, wall, floor, slab = '#f7f8f3', ceiling = '#ece8da') => {
    if (wall) plane(g, W, H - SLAB, paper(wall), 0, SLAB + (H - SLAB) / 2, -BACK)
    const f = plane(g, W, BACK, paper(floor, { roughness: 0.7 }), 0, SLAB, -BACK / 2)
    f.rotation.x = -Math.PI / 2
    if (ceiling) {
      const c = plane(g, W, BACK, new T.MeshBasicMaterial({ color: new T.Color(ceiling) }), 0, H - 0.002, -BACK / 2)
      c.rotation.x = Math.PI / 2
      c.receiveShadow = false
    }
    const s = box(g, W, SLAB, 0.1, slab, 0, 0, -0.04, 0, 0.004)
    s.castShadow = false
    // a soft dark line where wall, floor and ceiling meet
    const edge = draw(4, 128, (c) => {
      const k = c.createLinearGradient(0, 0, 0, 128)
      k.addColorStop(0, 'rgba(40,36,20,.24)')
      k.addColorStop(0.2, 'rgba(40,36,20,0)')
      k.addColorStop(0.82, 'rgba(40,36,20,0)')
      k.addColorStop(1, 'rgba(40,36,20,.22)')
      c.fillStyle = k
      c.fillRect(0, 0, 4, 128)
    })
    if (wall)
      plane(
        g,
        W,
        H - SLAB,
        new T.MeshBasicMaterial({ map: edge, transparent: true, depthWrite: false }),
        0,
        SLAB + (H - SLAB) / 2,
        -BACK + 0.004,
      ).receiveShadow = false
  }
  const skirting = (g, color) => box(g, W, 0.13, 0.04, color, 0, SLAB, -BACK + 0.02, 0, 0.004)

  const WOOD = '#b98350'
  const DARK = '#0d5f51'
  const LIME = '#8cc540'
  const F = SLAB

  const chair = (g, x, z, turn, color, seat = LIME) => {
    const c = new T.Group()
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
      stick(c, [a * 0.2, 0, b * 0.2], [a * 0.17, 0.45, b * 0.17], 0.018, color)
    box(c, 0.46, 0.06, 0.46, seat, 0, 0.45, 0, 0, 0.025)
    box(c, 0.44, 0.34, 0.04, color, 0, 0.62, -0.2, 0, 0.018)
    stick(c, [-0.17, 0.5, -0.19], [-0.17, 0.7, -0.2], 0.016, color)
    stick(c, [0.17, 0.5, -0.19], [0.17, 0.7, -0.2], 0.016, color)
    c.position.set(x, F, z)
    c.rotation.y = turn
    g.add(c)
  }
  const books = (g, x, y, z, w) => {
    const colors = [DARK, LIME, '#e8b84a', '#d9694b', '#f1ede0', '#2f7f78']
    for (let q = 0; q < w; ) {
      const t = 0.03 + rnd() * 0.035
      box(g, t, 0.2 + rnd() * 0.1, 0.17, colors[Math.floor(rnd() * 6)], x + q, y, z, 0, 0.004)
      q += t + 0.004
    }
  }

  /* ---------- the floors ---------- */
  const FLOORS = {
    roof(g) {
      const back = plane(g, 130, 40, new T.MeshBasicMaterial({ map: draw(8, 512, (c) => {
        const k = c.createLinearGradient(0, 0, 0, 512)
        k.addColorStop(0, '#8cc8e0')
        k.addColorStop(0.45, '#cfe9ec')
        k.addColorStop(0.62, '#fbf4d9')
        c.fillStyle = k
        c.fillRect(0, 0, 8, 512)
      }) }), 0, 6, -60)
      back.receiveShadow = false
      // the city behind, lighter with the distance
      ;[
        [-48, '#cfe5e2', 9],
        [-36, '#b2d4cc', 7],
        [-25, '#8dbdb0', 4.6],
      ].forEach(([z, color, tall]) => {
        const m = new T.MeshBasicMaterial({ color: new T.Color(color) })
        for (let x = -34; x < 34; x += 1.3 + rnd() * 1.6) {
          const w = 1.2 + rnd() * 1.8
          const b = new T.Mesh(new T.BoxGeometry(w, 14, 1), m)
          b.position.set(x, -8.4 + tall * (0.3 + rnd() * 0.55), z)
          g.add(b)
        }
      })
      shell(g, null, planks('#d8b48a', '#cfa87c'), '#f7f8f3', null)
      // parapet
      box(g, W, 0.62, 0.16, '#f7f8f3', 0, F, -BACK + 0.1, 0, 0.01)
      for (let x = -9; x < 10; x += 0.16) stick(g, [x, F + 0.6, -BACK + 0.1], [x, F + 1.02, -BACK + 0.1], 0.009, DARK)
      box(g, W, 0.05, 0.07, DARK, 0, F + 1.02, -BACK + 0.1, 0, 0.01)
      // pergola with small lights
      for (const [x, z] of [[1.0, -2.9], [3.7, -2.9], [1.0, -0.9], [3.7, -0.9]]) box(g, 0.1, 2.35, 0.1, WOOD, x, F, z)
      box(g, 3.1, 0.12, 0.1, WOOD, 2.35, F + 2.35, -2.9)
      box(g, 3.1, 0.12, 0.1, WOOD, 2.35, F + 2.35, -0.9)
      for (let i = 0; i < 9; i++) box(g, 0.06, 0.08, 2.5, WOOD, 1.05 + i * 0.325, F + 2.47, -1.9)
      for (let i = 0; i <= 12; i++) {
        const k = i / 12
        const y = F + 2.34 - Math.sin(k * Math.PI * 3) ** 2 * 0.2
        ball(g, 0.035, glow('#ffe2a0', 1.1), 1.05 + k * 2.6, y, -0.86).castShadow = false
      }
      for (let i = 0; i < 26; i++) {
        const l = shadows(new T.Mesh(leaf, mat(GREENS[i % 4], { side: T.DoubleSide })))
        l.position.set(0.95 + rnd() * 2.8, F + 2.6 - rnd() * 0.12, -2.9 + rnd() * 2.1)
        l.rotation.set(2 + rnd(), rnd() * 6, rnd())
        l.scale.setScalar(0.36 + rnd() * 0.3)
        g.add(l)
      }
      // table, chairs, tea
      tube(g, 0.42, 0.42, 0.04, '#ffffff', 2.3, F + 0.68, -1.75)
      tube(g, 0.03, 0.03, 0.68, DARK, 2.3, F, -1.75)
      tube(g, 0.22, 0.24, 0.03, DARK, 2.3, F, -1.75)
      chair(g, 1.62, -1.75, Math.PI / 2, DARK)
      chair(g, 2.98, -1.75, -Math.PI / 2, DARK)
      tube(g, 0.045, 0.035, 0.07, '#d9694b', 2.16, F + 0.72, -1.65)
      tube(g, 0.045, 0.035, 0.07, '#d9694b', 2.45, F + 0.72, -1.8)
      // planters
      for (const [x, z, s] of [[0.25, -3.0, 0.75], [4.3, -2.7, 1], [3.9, -0.5, 0.7]]) pot(g, x, F, z, 0.24 * s + 0.06, s > 0.9 ? '#d9694b' : '#f3efe2', 1.1 * s, 20)
      box(g, 1.7, 0.34, 0.36, WOOD, -1.1, F, -3.05)
      for (let i = 0; i < 7; i++) plant(g, -1.8 + i * 0.23, F + 0.3, -3.05, 0.5, 9, 0.9)
      for (let i = 0; i < 9; i++) ball(g, 0.04, i % 2 ? '#e9574b' : '#f0b53f', -1.8 + rnd() * 1.4, F + 0.45 + rnd() * 0.2, -2.86)
      // kites, as on every roof in Dhaka
      ;[[0.9, 3.4, -9, '#e9574b'], [2.7, 4.5, -16, '#f0b53f']].forEach(([x, y, z, color], i) => {
        const s = new T.Shape()
        s.moveTo(0, 0.4).lineTo(0.32, 0).lineTo(0, -0.42).lineTo(-0.32, 0).closePath()
        const k = new T.Mesh(new T.ShapeGeometry(s), new T.MeshBasicMaterial({ color: new T.Color(color), side: T.DoubleSide }))
        k.position.set(x, y, z)
        g.add(k)
        moving.push({ o: k, k: i * 3, a: 0.3, kite: [x, y] })
      })
    },

    living(g) {
      shell(g, wallPaint('#f6f2e4'), planks('#d9ad7c', '#d1a270'))
      skirting(g, '#ffffff')
      windowAt(g, 2.55, F + 0.85, 1.9, 2.15, 2)
      curtain(g, 1.42, F + 0.1, 0.42, 3.15, LIME)
      curtain(g, 3.68, F + 0.1, 0.42, 3.15, LIME)
      stick(g, [1.1, F + 3.26, -BACK + 0.2], [4, F + 3.26, -BACK + 0.2], 0.018, WOOD)
      const rug = tube(g, 1.55, 1.55, 0.02, '#e9efd9', 2.2, F, -1.5, 60)
      rug.scale.z = 0.62
      const r2 = tube(g, 1.3, 1.3, 0.022, '#cfe2ac', 2.2, F, -1.5, 60)
      r2.scale.z = 0.62
      // sofa
      const sofa = (x, z, w) => {
        box(g, w, 0.28, 0.86, DARK, x, F + 0.14, z, 0, 0.06)
        box(g, w, 0.56, 0.22, DARK, x, F + 0.32, z - 0.33, 0, 0.09)
        for (const s of [-1, 1]) box(g, 0.2, 0.46, 0.86, DARK, x + (s * (w - 0.2)) / 2, F + 0.14, z, 0, 0.08)
        const n = 2
        for (let i = 0; i < n; i++) box(g, (w - 0.46) / n, 0.17, 0.66, '#14705f', x + (i - 0.5) * ((w - 0.44) / n), F + 0.4, z + 0.07, 0, 0.07)
        for (const [a, b] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) stick(g, [x + a * (w / 2 - 0.14), F, z + b * 0.32], [x + a * (w / 2 - 0.16), F + 0.16, z + b * 0.3], 0.022, WOOD)
      }
      sofa(2.45, -2.45, 2.15)
      const c1 = box(g, 0.44, 0.42, 0.14, '#f0b53f', 1.78, F + 0.58, -2.42, 0.3, 0.07)
      c1.rotation.x = -0.24
      const c2 = box(g, 0.44, 0.42, 0.14, '#f7f4e8', 3.1, F + 0.58, -2.42, -0.25, 0.07)
      c2.rotation.x = -0.24
      tube(g, 0.42, 0.42, 0.045, WOOD, 2.25, F + 0.34, -1.25, 40)
      for (const a of [0.4, 2.5, 4.6]) stick(g, [2.25 + Math.cos(a) * 0.3, F, -1.25 + Math.sin(a) * 0.3], [2.25 + Math.cos(a) * 0.18, F + 0.35, -1.25 + Math.sin(a) * 0.18], 0.02, WOOD)
      tube(g, 0.07, 0.05, 0.18, '#ffffff', 2.34, F + 0.385, -1.3)
      plant(g, 2.34, F + 0.54, -1.3, 0.34, 9, 0.5)
      box(g, 0.26, 0.03, 0.18, '#d9694b', 2.06, F + 0.385, -1.18, 0.3)
      pot(g, 4.05, F, -2.6, 0.2, '#f7f4e8', 1.25, 18, 0.6)
      // cat on the carpet
      const cat = '#e09a4b'
      ball(g, 0.17, cat, 3.25, F + 0.14, -1.05, 1.35, 0.8, 0.9)
      ball(g, 0.095, cat, 3.0, F + 0.26, -0.98)
      for (const s of [-1, 1]) {
        const e = tube(g, 0.001, 0.035, 0.07, cat, 3.0 + s * 0.05, F + 0.325, -0.98, 4)
        e.rotation.z = -s * 0.2
      }
      stick(g, [3.44, F + 0.08, -1.05], [3.62, F + 0.1, -0.86], 0.024, cat)
    },

    bedroom(g) {
      shell(g, wallPaint('#0d5f51'), planks('#cfa06d', '#c79763'))
      skirting(g, '#ffffff')
      windowAt(g, 3.7, F + 1.05, 1.1, 1.7, 1)
      curtain(g, 3.02, F + 0.5, 0.34, 2.6, '#f7f4e8')
      // bed, its head at the wall
      const x = 2.0
      box(g, 1.75, 1.15, 0.12, WOOD, x, F, -BACK + 0.14, 0, 0.05)
      box(g, 1.75, 0.3, 2.05, WOOD, x, F + 0.08, -2.35, 0, 0.03)
      box(g, 1.66, 0.24, 1.98, '#ffffff', x, F + 0.36, -2.33, 0, 0.09)
      box(g, 1.76, 0.2, 1.3, LIME, x, F + 0.44, -1.98, 0, 0.09)
      box(g, 1.78, 0.21, 0.3, '#f7f4e8', x, F + 0.45, -2.62, 0, 0.09)
      for (const s of [-1, 1]) {
        const p = box(g, 0.66, 0.2, 0.42, '#ffffff', x + s * 0.4, F + 0.6, -3.05, 0, 0.09)
        p.rotation.x = 0.5
        box(g, 0.42, 0.46, 0.38, '#f7f4e8', x + s * 1.16, F, -3.2, 0, 0.03)
        tube(g, 0.02, 0.07, 0.24, '#f0b53f', x + s * 1.16, F + 0.46, -3.2)
        const l = tube(g, 0.09, 0.15, 0.2, new T.MeshStandardMaterial({ color: lin('#fff3d6'), emissive: lin('#ffcf80'), emissiveIntensity: 0.8 }), x + s * 1.16, F + 0.68, -3.2)
        l.castShadow = false
        light(g, x + s * 1.16, F + 0.85, -BACK + 0.05, 2)
      }
      // pictures
      ;[[1.55, '#f0b53f', '#d9694b'], [2.3, LIME, '#f7f4e8']].forEach(([px, a, b]) => {
        box(g, 0.56, 0.7, 0.04, '#ffffff', px, F + 1.6, -BACK + 0.03, 0, 0.01)
        plane(g, 0.44, 0.58, paper(draw(128, 170, (c) => {
          c.fillStyle = '#f7f4e8'
          c.fillRect(0, 0, 128, 170)
          c.fillStyle = a
          c.beginPath()
          c.arc(74, 58, 34, 0, 7)
          c.fill()
          c.fillStyle = b === '#f7f4e8' ? DARK : b
          c.beginPath()
          c.moveTo(0, 170)
          c.lineTo(0, 110)
          c.quadraticCurveTo(60, 70, 128, 120)
          c.lineTo(128, 170)
          c.fill()
        })), px, F + 1.95, -BACK + 0.056)
      })
      // toys on the floor
      const rug = tube(g, 0.8, 0.8, 0.02, '#f7f4e8', 3.3, F, -1.0, 50)
      rug.scale.z = 0.6
      box(g, 0.17, 0.17, 0.17, '#e9574b', 3.05, F + 0.02, -1.0, 0.4)
      box(g, 0.17, 0.17, 0.17, '#f0b53f', 3.27, F + 0.02, -0.92, -0.2)
      box(g, 0.17, 0.17, 0.17, '#2f7f78', 3.17, F + 0.19, -0.96, 0.7)
      ball(g, 0.13, '#e9574b', 3.75, F + 0.15, -1.05)
      pendant(g, 2.0, -1.5, 0.75, '#f7f4e8')
    },

    kitchen(g) {
      shell(g, wallPaint('#f3f6ec', 'tiles'), check('#e9efe0', '#a9c99a'))
      const z = -BACK + 0.32
      const front = '#1b7463'
      for (let i = 0; i < 4; i++) {
        const x = 0.62 + i * 0.62
        box(g, 0.6, 0.78, 0.58, front, x, F + 0.1, z, 0, 0.012)
        box(g, 0.2, 0.025, 0.03, '#f0b53f', x, F + 0.74, z + 0.3)
      }
      box(g, 2.5, 0.09, 0.62, '#22594f', 1.55, F, z - 0.03, 0, 0.004)
      box(g, 2.62, 0.05, 0.66, '#fbfaf4', 1.55, F + 0.88, z, 0, 0.012)
      // cooker
      box(g, 0.56, 0.02, 0.44, '#222222', 1.9, F + 0.93, z)
      for (const s of [-1, 1]) tube(g, 0.09, 0.09, 0.02, '#555555', 1.9 + s * 0.14, F + 0.945, z)
      tube(g, 0.13, 0.12, 0.15, '#d9694b', 1.76, F + 0.965, z)
      tube(g, 0.135, 0.135, 0.02, '#b9533a', 1.76, F + 1.115, z)
      stick(g, [2.0, F + 0.99, z + 0.05], [2.32, F + 1.0, z + 0.2], 0.013, '#222222')
      tube(g, 0.12, 0.1, 0.045, '#333333', 2.04, F + 0.965, z)
      // hood and wall cupboards
      const hood = shadows(new T.Mesh(new T.CylinderGeometry(0.14, 0.42, 0.3, 4, 1), mat('#e8ebe4', { metalness: 0.2, roughness: 0.4 })))
      hood.rotation.y = Math.PI / 4
      hood.position.set(1.9, F + 1.95, z - 0.03)
      g.add(hood)
      box(g, 0.2, 1.4, 0.2, '#e8ebe4', 1.9, F + 2.08, z - 0.12)
      for (const x of [0.62, 1.2]) {
        box(g, 0.56, 0.74, 0.34, LIME, x, F + 1.72, -BACK + 0.18, 0, 0.012)
        box(g, 0.025, 0.2, 0.03, '#ffffff', x + (x < 1 ? 0.2 : -0.2), F + 1.8, -BACK + 0.37)
      }
      box(g, 1.1, 0.04, 0.24, WOOD, 0.9, F + 1.46, -BACK + 0.13)
      for (let i = 0; i < 5; i++) tube(g, 0.045, 0.045, 0.12, ['#f0b53f', '#ffffff', '#d9694b', '#ffffff', LIME][i], 0.52 + i * 0.18, F + 1.5, -BACK + 0.13)
      tube(g, 0.15, 0.09, 0.09, '#ffffff', 0.86, F + 0.93, z)
      for (const [a, b, col] of [[0, 0, '#e9574b'], [0.09, 0.02, '#f0b53f'], [-0.07, 0.05, LIME]]) ball(g, 0.06, col, 0.86 + a, F + 1.05, z + b)
      // fridge
      box(g, 0.74, 1.86, 0.66, '#fbfaf4', 3.25, F + 0.03, z + 0.03, 0, 0.05)
      box(g, 0.7, 0.012, 0.01, '#cfd5c8', 3.25, F + 1.22, z + 0.365)
      for (const y of [0.8, 1.32]) box(g, 0.03, 0.3, 0.04, '#9aa79f', 2.98, F + y, z + 0.38)
      plane(g, 0.2, 0.26, mat('#fff3b8'), 3.36, F + 1.55, z + 0.368).rotation.z = 0.06
      plane(g, 0.16, 0.16, mat('#ffffff'), 3.18, F + 1.48, z + 0.368).rotation.z = -0.08
      pot(g, 3.25, F + 1.89, z, 0.1, '#d9694b', 0.5, 12, 1.1)
      // table in front
      box(g, 1.5, 0.05, 0.72, WOOD, 2.6, F + 0.72, -1.05, 0, 0.02)
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) stick(g, [2.6 + a * 0.66, F, -1.05 + b * 0.28], [2.6 + a * 0.62, F + 0.73, -1.05 + b * 0.26], 0.028, WOOD)
      chair(g, 2.2, -1.62, 0.1, '#f7f4e8')
      chair(g, 3.0, -1.62, -0.1, '#f7f4e8')
      for (const x of [2.2, 3.0]) {
        tube(g, 0.13, 0.11, 0.015, '#ffffff', x, F + 0.77, -1.05)
        tube(g, 0.04, 0.032, 0.09, LIME, x + 0.22, F + 0.77, -1.12)
      }
      tube(g, 0.07, 0.05, 0.16, DARK, 2.6, F + 0.77, -1.1)
      plant(g, 2.6, F + 0.92, -1.1, 0.4, 10, 0.5)
      pendant(g, 2.25, -1.05, 1.0, '#f0b53f')
      pendant(g, 2.95, -1.05, 1.0, '#f0b53f')
    },

    site(g) {
      const raw = wallPaint('#d5d0c2', 'concrete')
      shell(g, null, raw, '#c4beaf', '#cdc7b8')
      // open at the back: the city, columns and a brick wall that is not finished
      const v = skyline.clone()
      v.needsUpdate = true
      trash.push(v)
      const view = plane(g, 9.5, 3.76, new T.MeshBasicMaterial({ map: v }), 4.65, F + 1.88, -BACK - 0.6)
      view.receiveShadow = false
      plane(g, 23, H - SLAB, paper(raw), -11.6, SLAB + (H - SLAB) / 2, -BACK)
      const brick = ['#b9583c', '#c5674a', '#ad4f35', '#cb7352']
      const bw = 0.25
      const bh = 0.115
      for (let r = 0; r < 24; r++) {
        const until = r < 9 ? 14 : 14 - (r - 9) * 0.95
        for (let i = 0; i < until; i++) {
          if (r > 9 && i > until - 1.6 && rnd() > 0.6) continue
          box(g, bw - 0.018, bh - 0.016, 0.12, brick[Math.floor(rnd() * 4)], 0.08 + i * bw + (r % 2) * 0.12, F + r * bh, -BACK + 0.06, 0, 0.006)
        }
      }
      for (const x of [-0.12, 3.95]) {
        box(g, 0.32, H - SLAB, 0.32, '#c9c3b4', x, F, -BACK + 0.1, 0, 0.01)
      }
      // steel bars waiting for the next column
      for (const [a, b] of [[0, 0], [0.16, 0], [0, 0.16], [0.16, 0.16]]) stick(g, [3.3 + a, F, -2.35 + b], [3.3 + a + 0.02, F + 1.9, -2.35 + b], 0.012, '#7c4a33')
      for (let i = 0; i < 8; i++) box(g, 0.21, 0.012, 0.21, '#7c4a33', 3.38, F + 0.2 + i * 0.22, -2.27, 0, 0.004)
      // bamboo
      const bam = '#d9b25f'
      for (const x of [0.9, 1.9, 2.9]) stick(g, [x, F, -2.55], [x + 0.04, F + 3.7, -2.6], 0.035, bam)
      stick(g, [0.5, F + 1.42, -2.52], [3.3, F + 1.48, -2.52], 0.032, bam)
      stick(g, [0.5, F + 2.9, -2.52], [3.3, F + 2.84, -2.52], 0.032, bam)
      stick(g, [0.9, F + 0.1, -2.5], [1.94, F + 2.8, -2.5], 0.028, bam)
      box(g, 2.7, 0.045, 0.42, WOOD, 1.9, F + 1.5, -2.75)
      tube(g, 0.13, 0.1, 0.22, '#f0b53f', 1.35, F + 1.545, -2.72)
      ball(g, 0.12, '#f0b53f', 2.3, F + 1.56, -2.72, 1, 0.8, 1.1)
      tube(g, 0.17, 0.17, 0.012, '#f0b53f', 2.3, F + 1.545, -2.7)
      // ladder
      for (const s of [0, 0.36]) stick(g, [2.35 + s, F, -1.75], [2.35 + s, F + 2.05, -2.4], 0.026, WOOD)
      for (let i = 1; i < 7; i++) stick(g, [2.35, F + i * 0.29, -1.75 - i * 0.092], [2.71, F + i * 0.29, -1.75 - i * 0.092], 0.018, WOOD)
      // bricks, cement bags, bucket, barrow
      for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) box(g, 0.24, 0.1, 0.12, brick[(r + i + k) % 4], 0.75 + i * 0.25, F + r * 0.105, -1.25 + k * 0.14, 0, 0.006)
      ;[[3.62, 0, 0.1], [4.05, 0, -0.15], [3.83, 0.2, 0.25]].forEach(([x, y, t]) => box(g, 0.56, 0.21, 0.34, '#ece6d4', x, F + y, -1.55, t, 0.09))
      tube(g, 0.15, 0.11, 0.27, DARK, 2.05, F, -1.15)
      stick(g, [2.05, F + 0.2, -1.15], [2.34, F + 0.62, -1.3], 0.014, WOOD)
      pendant(g, 1.4, -1.6, 0.9, '#3a3a36')
    },

    study(g) {
      shell(g, wallPaint('#e4edcf'), planks('#c99c69', '#c09160'))
      skirting(g, '#ffffff')
      // shelves with files and books
      const x0 = 2.45
      box(g, 0.05, 2.7, 0.34, WOOD, x0 - 0.8, F, -BACK + 0.19)
      box(g, 0.05, 2.7, 0.34, WOOD, x0 + 0.8, F, -BACK + 0.19)
      for (let i = 0; i < 6; i++) box(g, 1.62, 0.04, 0.34, WOOD, x0, F + 0.08 + i * 0.52, -BACK + 0.19)
      books(g, x0 - 0.7, F + 1.68, -BACK + 0.2, 0.75)
      books(g, x0 - 0.1, F + 1.16, -BACK + 0.2, 0.8)
      books(g, x0 - 0.7, F + 2.2, -BACK + 0.2, 0.5)
      for (let i = 0; i < 8; i++) box(g, 0.08, 0.34, 0.25, i % 3 ? DARK : '#f0b53f', x0 - 0.7 + i * 0.092, F + 0.64, -BACK + 0.2, 0, 0.008)
      pot(g, x0 + 0.5, F + 1.68, -BACK + 0.2, 0.09, '#ffffff', 0.42, 10, 1.1)
      pot(g, x0 - 0.45, F + 1.16, -BACK + 0.2, 0.08, '#d9694b', 0.34, 9, 0.9)
      box(g, 0.42, 0.28, 0.24, '#f7f4e8', x0 + 0.45, F + 0.64, -BACK + 0.2, 0, 0.02)
      box(g, 0.5, 0.3, 0.26, '#d9b25f', x0 + 0.4, F + 0.12, -BACK + 0.2, 0, 0.02)
      // desk with the papers
      box(g, 1.9, 0.06, 0.8, '#ffffff', 2.55, F + 0.74, -1.5, 0, 0.02)
      for (const s of [-1, 1]) {
        stick(g, [2.55 + s * 0.84, F, -1.8], [2.55 + s * 0.8, F + 0.75, -1.62], 0.026, WOOD)
        stick(g, [2.55 + s * 0.84, F, -1.2], [2.55 + s * 0.8, F + 0.75, -1.38], 0.026, WOOD)
      }
      chair(g, 2.5, -2.2, 0, WOOD, DARK)
      const sheet = paper(draw(256, 180, (c) => {
        c.fillStyle = '#fbfdf7'
        c.fillRect(0, 0, 256, 180)
        c.strokeStyle = DARK
        c.lineWidth = 4
        c.strokeRect(20, 18, 150, 130)
        c.beginPath()
        c.moveTo(94, 18)
        c.lineTo(94, 92)
        c.lineTo(20, 92)
        c.moveTo(94, 70)
        c.lineTo(170, 70)
        c.stroke()
        c.fillStyle = LIME
        for (let i = 0; i < 5; i++) c.fillRect(186, 24 + i * 22, 50 - (i % 2) * 16, 6)
        c.beginPath()
        c.arc(212, 146, 16, 0, 7)
        c.fill()
      }))
      for (const [x, z, t, w] of [[2.2, -1.42, 0.12, 0.62], [2.75, -1.5, -0.1, 0.5]]) {
        const p = plane(g, w, w * 0.7, sheet, x, F + 0.806, z)
        p.rotation.set(-Math.PI / 2, 0, t)
      }
      tube(g, 0.035, 0.05, 0.1, DARK, 3.12, F + 0.8, -1.32)
      ball(g, 0.036, WOOD, 3.12, F + 0.93, -1.32)
      tube(g, 0.1, 0.11, 0.03, DARK, 3.3, F + 0.8, -1.65)
      stick(g, [3.3, F + 0.82, -1.65], [3.42, F + 1.2, -1.7], 0.012, DARK)
      stick(g, [3.42, F + 1.2, -1.7], [3.12, F + 1.42, -1.6], 0.012, DARK)
      const s = shadows(new T.Mesh(new T.ConeGeometry(0.13, 0.16, 24, 1, true), mat(LIME, { side: T.DoubleSide })))
      s.position.set(3.08, F + 1.38, -1.6)
      s.rotation.z = -0.5
      g.add(s)
      light(g, 3.0, F + 1.2, -1.5, 1.1)
      pot(g, 3.95, F, -2.7, 0.22, '#f7f4e8', 1.5, 20, 0.55)
      tube(g, 0.33, 0.33, 0.04, '#ffffff', 1.05, F + 2.2, -BACK + 0.03, 48).rotation.x = Math.PI / 2
      for (const [a, l] of [[0.6, 0.15], [2.2, 0.21]]) stick(g, [1.05, F + 2.22, -BACK + 0.07], [1.05 + Math.sin(a) * l, F + 2.22 + Math.cos(a) * l, -BACK + 0.07], 0.012, DARK)
    },

    lobby(g) {
      shell(g, wallPaint('#eef3e4'), check('#fbfaf4', '#dfe7d2'))
      // lift
      box(g, 1.3, 2.55, 0.1, '#ffffff', 1.05, F, -BACK + 0.05, 0, 0.01)
      const steel = mat('#c9d3cd', { metalness: 0.55, roughness: 0.32 })
      box(g, 0.52, 2.2, 0.06, steel, 0.78, F, -BACK + 0.1, 0, 0.006)
      box(g, 0.52, 2.2, 0.06, steel, 1.32, F, -BACK + 0.1, 0, 0.006)
      box(g, 0.34, 0.13, 0.03, DARK, 1.05, F + 2.3, -BACK + 0.11)
      box(g, 0.09, 0.07, 0.01, glow('#c9f07f', 1.2), 1.05, F + 2.33, -BACK + 0.13).castShadow = false
      box(g, 0.1, 0.22, 0.03, DARK, 1.86, F + 1.05, -BACK + 0.02)
      // glass front with the street
      windowAt(g, 3.35, F, 2.1, 2.9, 3, DARK)
      for (const s of [-1, 1]) box(g, 0.03, 0.5, 0.05, '#f0b53f', 3.35 + s * 0.12, F + 0.9, -BACK + 0.14)
      // desk
      box(g, 1.7, 1.02, 0.5, DARK, 2.75, F, -1.75, 0, 0.03)
      box(g, 1.8, 0.05, 0.6, '#ffffff', 2.75, F + 1.02, -1.75, 0, 0.02)
      for (let i = 0; i < 15; i++) box(g, 0.05, 0.86, 0.03, '#14705f', 1.98 + i * 0.11, F + 0.08, -1.49, 0, 0.008)
      pot(g, 3.4, F + 1.07, -1.75, 0.09, '#ffffff', 0.46, 12, 0.8)
      box(g, 0.34, 0.22, 0.03, '#333333', 2.55, F + 1.1, -1.8, 0.2)
      tube(g, 0.045, 0.06, 0.05, '#f0b53f', 2.98, F + 1.07, -1.62)
      // bench, plants, umbrellas
      pot(g, 0.12, F, -2.95, 0.24, '#ffffff', 1.5, 20, 0.6)
      pot(g, 4.15, F, -1.5, 0.26, '#d9694b', 1.5, 20, 0.6)
      const mat1 = tube(g, 0.75, 0.75, 0.015, LIME, 1.1, F, -2.4, 50)
      mat1.scale.z = 0.5
      pendant(g, 1.9, -1.9, 0.7, '#f0b53f')
      pendant(g, 2.75, -1.9, 0.95, '#f0b53f')
      pendant(g, 3.6, -1.9, 0.7, '#f0b53f')
    },

    parking(g) {
      shell(g, wallPaint('#0a453b', 'concrete'), wallPaint('#33564e', 'concrete'), '#083c33', '#0a4238')
      const stripe = draw(256, 32, (c) => {
        c.fillStyle = '#f0b53f'
        c.fillRect(0, 0, 256, 32)
        c.fillStyle = '#12312b'
        for (let i = -1; i < 9; i++) {
          c.beginPath()
          c.moveTo(i * 32, 32)
          c.lineTo(i * 32 + 16, 32)
          c.lineTo(i * 32 + 32, 0)
          c.lineTo(i * 32 + 16, 0)
          c.fill()
        }
      }, [3, 1])
      plane(g, 4.4, 0.24, paper(stripe), 3.7, F + 0.6, -BACK + 0.02)
      for (const x of [-4, 4.4]) box(g, 0.5, H, 0.5, '#0f5a4c', x, F, -2.6)
      // a small car
      const c = new T.Group()
      const body = '#e9574b'
      box(c, 2.5, 0.42, 1.15, body, 0, 0.24, 0, 0, 0.16)
      box(c, 1.42, 0.42, 1.0, '#ffffff', -0.12, 0.62, 0, 0, 0.17)
      box(c, 1.3, 0.28, 1.015, '#274b52', -0.12, 0.67, 0, 0, 0.1)
      box(c, 0.07, 0.4, 1.03, '#ffffff', -0.12, 0.62, 0)
      for (const [x, z] of [[-0.78, 0.55], [0.78, 0.55], [-0.78, -0.55], [0.78, -0.55]]) {
        const w = tube(c, 0.25, 0.25, 0.18, '#1f2624', x, 0.02, z)
        w.rotation.x = Math.PI / 2
        w.position.y = 0.25
        const h = tube(c, 0.12, 0.12, 0.19, '#e8ebe4', x, 0, z)
        h.rotation.x = Math.PI / 2
        h.position.y = 0.25
      }
      for (const z of [-0.36, 0.36]) ball(c, 0.09, glow('#fff0bf', 1.3), 1.22, 0.48, z, 0.5, 1, 1).castShadow = false
      c.position.set(2.35, F, -1.75)
      c.rotation.y = 0.12
      g.add(c)
      light(g, 3.75, F + 0.5, -1.2, 1.6)
      // lamps
      for (const x of [-3, 0.4, 3.6]) {
        box(g, 1.1, 0.05, 0.1, glow('#eaffd0', 1), x, H - 0.09, -1.9).castShadow = false
        light(g, x, H - 0.2, -1.8, 2.4)
      }
    },
  }

  const anchors = []
  const floors = names.map((name) => {
    const g = new T.Group()
    ;(FLOORS[name] || FLOORS.living)(g)
    scene.add(g)
    // Walls and slabs stay, furniture moves with the width of the screen
    const inside = new T.Group()
    for (const o of [...g.children]) {
      const wide = o.geometry?.parameters?.width >= 40 || o.geometry?.boundingBox?.max.x > 20
      if (!o.geometry || !wide) {
        o.geometry?.computeBoundingBox()
        const b = o.geometry?.boundingBox
        if (!b || b.max.x - b.min.x < 40) inside.add(o)
      }
    }
    g.add(inside)
    anchors.push(inside)
    return g
  })

  let view = { w: 1, h: 1 }
  let unit = 0.005
  let mx = 0
  let my = 0
  let cx = 0
  let cy = 0
  const size = (w, h) => {
    view = { w, h }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.6 : 1.5))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
  }

  return {
    size,
    point: (x, y) => {
      mx = x
      my = y
    },
    set: (tops, stage, time) => {
      unit = H / stage
      const high = view.h * unit
      const half = (view.w * unit) / 2
      const dist = high / 2 / Math.tan((FOV * Math.PI) / 360)
      cx += (mx - cx) * 0.05
      cy += (my - cy) * 0.05
      camera.position.set(cx * 0.55, cy * -0.22, dist)
      camera.lookAt(cx * 0.12, 0, 0)
      camera.updateProjectionMatrix()
      // On a phone the middle of the furniture is the middle of the screen
      const shift = half < 2.2 ? -2.2 : half - 3.62
      let any = false
      floors.forEach((g, i) => {
        const y = high / 2 - tops[i] * unit - H
        g.visible = y < high / 2 + 0.6 && y + H > -high / 2 - 0.6
        g.position.y = y
        anchors[i].position.x = shift
        any = any || g.visible
      })
      if (!any) return
      for (const m of moving) {
        const s = Math.sin(time * 1.1 + m.k)
        if (m.kite) {
          m.o.position.x = m.kite[0] + Math.sin(time * 0.4 + m.k) * 0.5
          m.o.position.y = m.kite[1] + Math.sin(time * 0.7 + m.k) * 0.18
          m.o.rotation.z = s * m.a
        } else if (m.x) m.o.rotation.x = 0.06 + s * m.a
        else m.o.rotation.z = s * m.a
      }
      // Floor by floor, so nothing throws a shadow on the floor below
      const shown = floors.filter((g) => g.visible)
      renderer.clear()
      for (const one of shown) {
        shown.forEach((g) => (g.visible = g === one))
        sun.position.set(-9, one.position.y + 11, 15)
        sun.target.position.set(0, one.position.y + 2, 0)
        sun.target.updateMatrixWorld()
        renderer.render(scene, camera)
      }
    },
    destroy: () => {
      scene.traverse((o) => {
        o.geometry?.dispose()
        if (o.material) o.material.dispose()
      })
      trash.forEach((t) => t.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
