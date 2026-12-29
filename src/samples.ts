// Built-in sample images, drawn procedurally on canvas so the studio works
// instantly with no network assets. Original artwork code for ASCII Studio.

export interface Sample {
  id: string
  name: string
  make: () => HTMLCanvasElement
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D unavailable')
  return [c, ctx]
}

function sunset(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(640, 420)
  const sky = ctx.createLinearGradient(0, 0, 0, 420)
  sky.addColorStop(0, '#1a1033')
  sky.addColorStop(0.45, '#7b2d8b')
  sky.addColorStop(0.7, '#e85d3d')
  sky.addColorStop(1, '#f7b733')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 640, 420)
  // sun
  const sun = ctx.createRadialGradient(320, 250, 10, 320, 250, 90)
  sun.addColorStop(0, '#fff7cc')
  sun.addColorStop(0.4, '#ffd76a')
  sun.addColorStop(1, 'rgba(255,150,60,0)')
  ctx.fillStyle = sun
  ctx.beginPath()
  ctx.arc(320, 250, 90, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#ffe9a8'
  ctx.beginPath()
  ctx.arc(320, 250, 42, 0, Math.PI * 2)
  ctx.fill()
  // mountains
  ctx.fillStyle = '#2a1745'
  ctx.beginPath()
  ctx.moveTo(0, 300)
  ctx.lineTo(120, 180)
  ctx.lineTo(240, 300)
  ctx.lineTo(360, 210)
  ctx.lineTo(480, 300)
  ctx.lineTo(560, 230)
  ctx.lineTo(640, 300)
  ctx.lineTo(640, 420)
  ctx.lineTo(0, 420)
  ctx.closePath()
  ctx.fill()
  // water
  ctx.fillStyle = '#3a1c5e'
  ctx.fillRect(0, 300, 640, 120)
  ctx.fillStyle = 'rgba(255,200,100,0.55)'
  for (let i = 0; i < 26; i++) {
    const y = 312 + i * 4
    const w = 60 + Math.sin(i * 1.7) * 40 + i * 2
    ctx.fillRect(320 - w / 2, y, w, 2)
  }
  // birds
  ctx.strokeStyle = '#1a1033'
  ctx.lineWidth = 2
  for (const [bx, by] of [[140, 110], [180, 90], [470, 130], [510, 100]] as const) {
    ctx.beginPath()
    ctx.moveTo(bx - 8, by)
    ctx.quadraticCurveTo(bx - 3, by - 6, bx, by)
    ctx.quadraticCurveTo(bx + 3, by - 6, bx + 8, by)
    ctx.stroke()
  }
  return c
}

function bloom(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(640, 420)
  const bg = ctx.createLinearGradient(0, 0, 640, 420)
  bg.addColorStop(0, '#0d2818')
  bg.addColorStop(1, '#05130c')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 640, 420)
  const cx = 320
  const cy = 200
  const petals = 12
  for (let i = 0; i < petals; i++) {
    const ang = (i / petals) * Math.PI * 2
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(ang)
    const grad = ctx.createLinearGradient(0, 0, 0, -150)
    grad.addColorStop(0, i % 2 === 0 ? '#ff5e8a' : '#ff8fb0')
    grad.addColorStop(1, '#c2185b')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.ellipse(0, -95, 42, 95, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  const center = ctx.createRadialGradient(cx - 10, cy - 10, 5, cx, cy, 55)
  center.addColorStop(0, '#fff3b0')
  center.addColorStop(0.6, '#ffb703')
  center.addColorStop(1, '#fb8500')
  ctx.fillStyle = center
  ctx.beginPath()
  ctx.arc(cx, cy, 52, 0, Math.PI * 2)
  ctx.fill()
  // stem + leaves
  ctx.strokeStyle = '#2d9d4e'
  ctx.lineWidth = 10
  ctx.beginPath()
  ctx.moveTo(cx, cy + 52)
  ctx.quadraticCurveTo(cx - 20, 320, cx + 10, 420)
  ctx.stroke()
  ctx.fillStyle = '#2d9d4e'
  ctx.beginPath()
  ctx.ellipse(250, 340, 60, 22, -0.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(400, 360, 60, 22, 0.5, 0, Math.PI * 2)
  ctx.fill()
  // fireflies
  ctx.fillStyle = 'rgba(255,255,180,0.9)'
  const spots: [number, number][] = [[90, 90], [540, 80], [580, 200], [70, 220], [500, 330], [130, 340]]
  for (const [x, y] of spots) {
    ctx.beginPath()
    ctx.arc(x, y, 3, 0, Math.PI * 2)
    ctx.fill()
  }
  return c
}

function city(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(640, 420)
  const sky = ctx.createLinearGradient(0, 0, 0, 420)
  sky.addColorStop(0, '#050914')
  sky.addColorStop(0.6, '#0e1a3a')
  sky.addColorStop(1, '#274b7a')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 640, 420)
  // stars
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  const stars: [number, number][] = [[40, 40], [120, 70], [220, 30], [300, 80], [420, 45], [520, 90], [590, 40], [180, 120], [350, 130], [470, 150]]
  for (const [x, y] of stars) ctx.fillRect(x, y, 2, 2)
  // moon
  ctx.fillStyle = '#f4f1de'
  ctx.beginPath()
  ctx.arc(520, 80, 34, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#d9d4b8'
  ctx.beginPath()
  ctx.arc(510, 72, 8, 0, Math.PI * 2)
  ctx.arc(530, 90, 6, 0, Math.PI * 2)
  ctx.fill()
  // buildings
  const buildings: [number, number, number][] = [
    [0, 220, 90], [70, 150, 110], [150, 250, 80], [210, 120, 130],
    [310, 260, 70], [360, 170, 120], [450, 230, 90], [520, 140, 120],
  ]
  for (const [x, w, h] of buildings) {
    const g = ctx.createLinearGradient(x, 420 - h, x, 420)
    g.addColorStop(0, '#131c33')
    g.addColorStop(1, '#05070f')
    ctx.fillStyle = g
    ctx.fillRect(x, 420 - h, w, h)
    // windows
    for (let wy = 420 - h + 14; wy < 400; wy += 22) {
      for (let wx = x + 10; wx < x + w - 12; wx += 18) {
        if ((wx * 7 + wy * 13) % 5 < 2) {
          ctx.fillStyle = (wx + wy) % 3 === 0 ? '#ffd166' : '#8ecae6'
          ctx.fillRect(wx, wy, 8, 10)
        }
      }
    }
  }
  // street
  ctx.fillStyle = '#0a0d16'
  ctx.fillRect(0, 400, 640, 20)
  ctx.fillStyle = '#ffd166'
  for (let x = 10; x < 640; x += 46) ctx.fillRect(x, 408, 24, 3)
  return c
}

function tropical(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(960, 640)
  // lush dark teal-to-indigo backdrop
  const bg = ctx.createLinearGradient(0, 0, 960, 640)
  bg.addColorStop(0, '#07333d')
  bg.addColorStop(0.5, '#0a2547')
  bg.addColorStop(1, '#1c1040')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 960, 640)
  // warm out-of-focus bokeh lights
  const bokeh: [number, number, number, string][] = [
    [90, 80, 46, '255,190,80'], [860, 70, 60, '255,120,160'], [820, 560, 52, '255,210,100'],
    [60, 540, 40, '120,220,180'], [470, 40, 34, '255,150,90'], [700, 330, 26, '255,255,255'],
    [180, 300, 22, '255,110,140'], [930, 300, 30, '90,200,255'], [330, 600, 36, '255,170,60'],
    [560, 590, 24, '255,120,180'],
  ]
  for (const [x, y, r, col] of bokeh) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(${col},0.55)`)
    g.addColorStop(1, `rgba(${col},0)`)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  // leaves
  const leaf = (x: number, y: number, rot: number, len: number, wid: number, col: string) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rot)
    ctx.fillStyle = col
    ctx.beginPath()
    ctx.ellipse(0, 0, wid / 2, len / 2, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  leaf(120, 500, 0.7, 260, 110, '#0b6e4f')
  leaf(830, 480, -0.6, 240, 100, '#0a5c40')
  leaf(480, 620, 0.1, 220, 90, '#2d9d4e')
  leaf(60, 180, 1.1, 200, 90, '#0b6e4f')
  leaf(920, 160, -1.0, 210, 95, '#12805a')
  // one big flower: gradient petals, bright centre, red-tipped stamens
  const flower = (
    cx: number, cy: number, R: number,
    petalCols: [string, string], centerCols: [string, string], petals = 6,
  ) => {
    for (let i = 0; i < petals; i++) {
      const ang = (i / petals) * Math.PI * 2 + 0.3
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(ang)
      const g = ctx.createLinearGradient(0, -R * 0.25, 0, -R)
      g.addColorStop(0, petalCols[0])
      g.addColorStop(1, petalCols[1])
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.ellipse(0, -R * 0.62, R * 0.42, R * 0.62, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(0,0,0,0.18)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(0, -R * 0.2)
      ctx.lineTo(0, -R * 0.95)
      ctx.stroke()
      ctx.restore()
    }
    const cg = ctx.createRadialGradient(cx - R * 0.1, cy - R * 0.1, 2, cx, cy, R * 0.34)
    cg.addColorStop(0, centerCols[0])
    cg.addColorStop(1, centerCols[1])
    ctx.fillStyle = cg
    ctx.beginPath()
    ctx.arc(cx, cy, R * 0.32, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#fff3b0'
    ctx.lineWidth = 3
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2
      const x1 = cx + Math.cos(a) * R * 0.3
      const y1 = cy + Math.sin(a) * R * 0.3
      const x2 = cx + Math.cos(a) * R * 0.52
      const y2 = cy + Math.sin(a) * R * 0.52
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
      ctx.fillStyle = '#ff5e3a'
      ctx.beginPath()
      ctx.arc(x2, y2, 5, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  flower(700, 250, 185, ['#ff7ab8', '#d81b74'], ['#ffe66d', '#fb8500'])
  flower(230, 220, 150, ['#ffb26b', '#ff5e3a'], ['#fff3b0', '#ff9e00'])
  flower(430, 480, 130, ['#ffe66d', '#f77f00'], ['#fff8d6', '#e85d04'])
  return c
}

function auroraPeaks(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(640, 420)
  const sky = ctx.createLinearGradient(0, 0, 0, 420)
  sky.addColorStop(0, '#020617')
  sky.addColorStop(0.5, '#0a2e3f')
  sky.addColorStop(1, '#134e5e')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 640, 420)
  // aurora ribbons
  const ribbons: [string, number, number][] = [
    ['rgba(0,255,170,0.55)', 60, 0.9], ['rgba(120,220,255,0.45)', 110, 1.2], ['rgba(180,120,255,0.4)', 160, 0.7],
  ]
  for (const [col, y0, amp] of ribbons) {
    ctx.fillStyle = col
    ctx.beginPath()
    ctx.moveTo(0, y0)
    for (let x = 0; x <= 640; x += 16) {
      ctx.lineTo(x, y0 + Math.sin(x * 0.012 + amp) * 26 * amp)
    }
    for (let x = 640; x >= 0; x -= 16) {
      ctx.lineTo(x, y0 + 46 + Math.sin(x * 0.012 + amp) * 26 * amp)
    }
    ctx.closePath()
    ctx.fill()
  }
  // stars
  ctx.fillStyle = 'rgba(255,255,255,0.9)'
  for (let i = 0; i < 60; i++) {
    const x = (i * 97) % 640
    const y = (i * 53) % 180
    ctx.fillRect(x, y, 1.6, 1.6)
  }
  // mountains
  ctx.fillStyle = '#0b1e2e'
  ctx.beginPath()
  ctx.moveTo(0, 320)
  ctx.lineTo(110, 190)
  ctx.lineTo(210, 320)
  ctx.lineTo(330, 170)
  ctx.lineTo(450, 320)
  ctx.lineTo(540, 230)
  ctx.lineTo(640, 320)
  ctx.lineTo(640, 420)
  ctx.lineTo(0, 420)
  ctx.closePath()
  ctx.fill()
  // snow caps
  ctx.fillStyle = 'rgba(240,248,255,0.9)'
  for (const [px, py] of [[110, 190], [330, 170]] as const) {
    ctx.beginPath()
    ctx.moveTo(px - 26, py + 34)
    ctx.lineTo(px, py)
    ctx.lineTo(px + 26, py + 34)
    ctx.lineTo(px + 12, py + 26)
    ctx.lineTo(px, py + 36)
    ctx.lineTo(px - 12, py + 26)
    ctx.closePath()
    ctx.fill()
  }
  // lake reflection
  const lake = ctx.createLinearGradient(0, 320, 0, 420)
  lake.addColorStop(0, '#0e3a4d')
  lake.addColorStop(1, '#04121f')
  ctx.fillStyle = lake
  ctx.fillRect(0, 320, 640, 100)
  ctx.fillStyle = 'rgba(0,255,170,0.25)'
  for (let i = 0; i < 18; i++) {
    const y = 330 + i * 5
    ctx.fillRect(280 - i * 3, y, 90 + i * 6, 2)
  }
  return c
}

function neonGrid(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(640, 420)
  const sky = ctx.createLinearGradient(0, 0, 0, 420)
  sky.addColorStop(0, '#12002b')
  sky.addColorStop(0.55, '#3b0a6e')
  sky.addColorStop(0.8, '#ff2a6d')
  sky.addColorStop(1, '#ff9e00')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 640, 420)
  // sun with slats
  const sun = ctx.createLinearGradient(0, 120, 0, 260)
  sun.addColorStop(0, '#ffe66d')
  sun.addColorStop(1, '#ff2a6d')
  ctx.fillStyle = sun
  ctx.beginPath()
  ctx.arc(320, 210, 78, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#12002b'
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(232, 200 + i * 13, 176, 3 + i * 1.5)
  }
  // stars
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  for (let i = 0; i < 40; i++) {
    ctx.fillRect((i * 151) % 640, (i * 71) % 110, 2, 2)
  }
  // grid floor
  ctx.strokeStyle = 'rgba(0,255,200,0.75)'
  ctx.lineWidth = 1.5
  const horizon = 260
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath()
    ctx.moveTo(320 + i * 14, horizon)
    ctx.lineTo(320 + i * 130, 420)
    ctx.stroke()
  }
  for (let i = 0; i < 7; i++) {
    const y = horizon + Math.pow(i / 6, 2) * 160
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(640, y)
    ctx.stroke()
  }
  // mountains silhouette
  ctx.fillStyle = '#0d0121'
  ctx.beginPath()
  ctx.moveTo(0, 260)
  ctx.lineTo(90, 190)
  ctx.lineTo(180, 260)
  ctx.lineTo(470, 260)
  ctx.lineTo(560, 180)
  ctx.lineTo(640, 260)
  ctx.closePath()
  ctx.fill()
  return c
}

const sampleCache = new Map<string, HTMLCanvasElement>()

function cached(id: string, fn: () => HTMLCanvasElement): () => HTMLCanvasElement {
  return () => {
    const existing = sampleCache.get(id)
    if (existing) return existing
    const created = fn()
    sampleCache.set(id, created)
    return created
  }
}

/**
 * Raymarched / volumetric Black Hole Accretion Disk ("Event Horizon 3D"):
 * Relativistic Doppler-shifted fiery plasma, gravitational lensing Einstein halo,
 * polar plasma jets, and deep-space starfield — engineered for dramatic chiaroscuro
 * in ASCII, Braille, Thermal, Matrix Rain, and CRT renderers.
 */
function singularity(): HTMLCanvasElement {
  const W = 960
  const H = 640
  const [c, ctx] = makeCanvas(W, H)
  const img = ctx.createImageData(W, H)
  const data = img.data
  const cx = W * 0.5
  const cy = H * 0.5
  const scale = H * 0.42

  for (let py = 0; py < H; py++) {
    const ny = (py - cy) / scale
    for (let px = 0; px < W; px++) {
      const nx = (px - cx) / scale
      // Slight cinematic tilt (-14 deg)
      const tx = nx * 0.97 + ny * 0.24
      const ty = -nx * 0.24 + ny * 0.97
      const r = Math.hypot(tx, ty)
      const ang = Math.atan2(ty, tx)

      // Event horizon shadow core
      const horizonR = 0.42
      let cr = 4
      let cg = 5
      let cb = 12

      // Deep space nebula backdrop
      const neb = Math.sin(tx * 2.1 + Math.cos(ty * 1.9)) * 0.5 + 0.5
      cr += neb * 10
      cg += neb * 14
      cb += neb * 32

      // Polar relativistic cyan energy jets
      const jetSpread = Math.abs(tx) / (Math.abs(ty) * 0.28 + 0.08)
      if (r > horizonR * 0.92 && Math.abs(ty) > 0.22) {
        const jet = Math.exp(-jetSpread * jetSpread * 0.9) * Math.exp(-Math.abs(ty) * 0.65)
        cr += jet * 42
        cg += jet * 195
        cb += jet * 255
      }

      // Gravitational lensing photon ring (bent upper & lower arches of back disk)
      const ringDist = Math.abs(r - 0.53)
      const photonRing = Math.exp(-ringDist * ringDist * 130)
      const lensedHalo = Math.exp(-Math.pow(r - 0.62, 2) * 18) * (0.45 + 0.55 * Math.pow(Math.abs(Math.sin(ang)), 1.2))
      const doppler = 0.65 + 0.55 * Math.cos(ang + 0.35) // relativistic beaming brighter on left

      cr += (photonRing * 255 + lensedHalo * 235) * doppler
      cg += (photonRing * 215 + lensedHalo * 125) * doppler
      cb += (photonRing * 145 + lensedHalo * 52) * doppler

      // Main tilted elliptical accretion disk (sweeps across front of black hole)
      const diskY = ty * 3.55
      const diskR = Math.hypot(tx, diskY)
      if (diskR > 0.44 && diskR < 2.25) {
        const spiral = Math.sin(diskR * 15 - ang * 3.0) * 0.5 + 0.5
        const spiral2 = Math.sin(diskR * 27 + ang * 2.0) * 0.5 + 0.5
        const radialEnv = Math.exp(-Math.pow((diskR - 0.85) / 0.62, 2))
        const thickness = Math.exp(-Math.pow(ty * 4.2, 2))
        const beam = 0.55 + 0.7 * (1 - (tx + 1.5) / 3.0)
        const frontMask = 0.45 + 0.55 / (1 + Math.exp(-(ty + 0.1) * 14))
        const energy = radialEnv * thickness * (0.55 + 0.32 * spiral + 0.18 * spiral2) * beam * frontMask

        // Hot white-gold inner edge -> molten orange mid -> deep crimson/violet outer
        const heat = Math.max(0, Math.min(1, 1.35 - (diskR - 0.45) * 0.75))
        cr += energy * (255)
        cg += energy * (65 + heat * 180)
        cb += energy * (18 + heat * heat * 165)
      }

      // Crisp dark event horizon silhouette (front disk still passes across lower front!)
      const frontDiskCut = ty > 0.02 && Math.abs(ty) < 0.24 ? Math.exp(-Math.pow((ty - 0.09) * 14, 2)) : 0
      if (r < horizonR) {
        const edgeFade = Math.max(0, (r - (horizonR - 0.04)) / 0.04)
        const shadowMask = Math.min(1, edgeFade + frontDiskCut * 0.92)
        cr *= shadowMask
        cg *= shadowMask
        cb *= shadowMask
      }

      // Filmic tone-curve highlight rolloff
      const idx = (py * W + px) * 4
      data[idx] = Math.min(255, Math.max(0, Math.round(255 * (1 - Math.exp(-cr / 180)))))
      data[idx + 1] = Math.min(255, Math.max(0, Math.round(255 * (1 - Math.exp(-cg / 180)))))
      data[idx + 2] = Math.min(255, Math.max(0, Math.round(255 * (1 - Math.exp(-cb / 180)))))
      data[idx + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)

  // Crisp pinpoint starfield & subtle lens flares
  for (let i = 0; i < 120; i++) {
    const sx = ((i * 397 + 71) % W)
    const sy = ((i * 223 + 43) % H)
    const dist = Math.hypot(sx - cx, sy - cy)
    if (dist < scale * 0.56) continue
    const size = i % 9 === 0 ? 2.2 : 1.2
    ctx.fillStyle = i % 5 === 0 ? 'rgba(130, 235, 255, 0.9)' : i % 7 === 0 ? 'rgba(255, 210, 150, 0.9)' : 'rgba(255, 255, 255, 0.75)'
    ctx.beginPath()
    ctx.arc(sx, sy, size, 0, Math.PI * 2)
    ctx.fill()
  }
  return c
}

/**
 * Sculpted 3D Cyberpunk Helmet & Holographic Visor ("Cyber Visor 3D"):
 * Dual-key neon cyan & molten orange rim-lit 3D helmet silhouette with glowing
 * visor scanline reflection, rain bokeh, and dramatic high-contrast studio shading.
 */
function cyberHelm(): HTMLCanvasElement {
  const W = 960
  const H = 640
  const [c, ctx] = makeCanvas(W, H)

  // Deep atmospheric neon studio backdrop
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 40, W * 0.5, H * 0.5, W * 0.7)
  bg.addColorStop(0, '#10142a')
  bg.addColorStop(0.55, '#070814')
  bg.addColorStop(1, '#020206')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Cyan & magenta ambient studio light washes
  const leftGlow = ctx.createRadialGradient(W * 0.22, H * 0.35, 10, W * 0.22, H * 0.35, 360)
  leftGlow.addColorStop(0, 'rgba(5, 217, 232, 0.42)')
  leftGlow.addColorStop(1, 'rgba(5, 217, 232, 0)')
  ctx.fillStyle = leftGlow
  ctx.fillRect(0, 0, W, H)

  const rightGlow = ctx.createRadialGradient(W * 0.78, H * 0.38, 10, W * 0.78, H * 0.38, 360)
  rightGlow.addColorStop(0, 'rgba(255, 42, 109, 0.38)')
  rightGlow.addColorStop(1, 'rgba(255, 42, 109, 0)')
  ctx.fillStyle = rightGlow
  ctx.fillRect(0, 0, W, H)

  // Subtle holographic HUD target rings behind helmet
  ctx.save()
  ctx.strokeStyle = 'rgba(5, 217, 232, 0.22)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(W * 0.5, H * 0.47, 245, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([12, 10])
  ctx.strokeStyle = 'rgba(242, 101, 34, 0.25)'
  ctx.beginPath()
  ctx.arc(W * 0.5, H * 0.47, 275, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()

  // Shoulders / armored collar
  const shGrad = ctx.createLinearGradient(200, 440, 760, 640)
  shGrad.addColorStop(0, '#072a3b')
  shGrad.addColorStop(0.5, '#17192b')
  shGrad.addColorStop(1, '#3b0d24')
  ctx.fillStyle = shGrad
  ctx.beginPath()
  ctx.moveTo(150, 640)
  ctx.quadraticCurveTo(250, 470, 480, 465)
  ctx.quadraticCurveTo(710, 470, 810, 640)
  ctx.closePath()
  ctx.fill()

  // Main helmet dome with realistic 3D metallic dual-rim shading
  const domeX = W * 0.5
  const domeY = H * 0.44
  const domeGrad = ctx.createLinearGradient(domeX - 200, domeY - 180, domeX + 200, domeY + 200)
  domeGrad.addColorStop(0, '#08d9e8')
  domeGrad.addColorStop(0.2, '#1f2b48')
  domeGrad.addColorStop(0.5, '#131626')
  domeGrad.addColorStop(0.8, '#3b1530')
  domeGrad.addColorStop(1, '#ff4d6d')
  ctx.fillStyle = domeGrad
  ctx.beginPath()
  ctx.moveTo(domeX - 182, domeY + 35)
  ctx.bezierCurveTo(domeX - 196, domeY - 165, domeX - 110, domeY - 228, domeX, domeY - 228)
  ctx.bezierCurveTo(domeX + 110, domeY - 228, domeX + 196, domeY - 165, domeX + 182, domeY + 35)
  ctx.bezierCurveTo(domeX + 168, domeY + 145, domeX + 108, domeY + 220, domeX, domeY + 232)
  ctx.bezierCurveTo(domeX - 108, domeY + 220, domeX - 168, domeY + 145, domeX - 182, domeY + 35)
  ctx.closePath()
  ctx.fill()

  // Crown specular ridge highlight
  const crown = ctx.createRadialGradient(domeX - 38, domeY - 148, 8, domeX - 20, domeY - 120, 145)
  crown.addColorStop(0, 'rgba(230, 250, 255, 0.92)')
  crown.addColorStop(0.45, 'rgba(80, 220, 255, 0.35)')
  crown.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = crown
  ctx.beginPath()
  ctx.ellipse(domeX - 18, domeY - 135, 130, 62, -0.15, 0, Math.PI * 2)
  ctx.fill()

  // Glowing holographic wrap-around visor
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(domeX - 158, domeY - 28)
  ctx.quadraticCurveTo(domeX, domeY - 92, domeX + 158, domeY - 28)
  ctx.quadraticCurveTo(domeX + 150, domeY + 86, domeX, domeY + 102)
  ctx.quadraticCurveTo(domeX - 150, domeY + 86, domeX - 158, domeY - 28)
  ctx.closePath()
  const visGrad = ctx.createLinearGradient(domeX - 160, domeY - 50, domeX + 160, domeY + 80)
  visGrad.addColorStop(0, '#00f5ff')
  visGrad.addColorStop(0.32, '#4361ee')
  visGrad.addColorStop(0.66, '#f72585')
  visGrad.addColorStop(1, '#ff9e00')
  ctx.fillStyle = visGrad
  ctx.fill()
  ctx.clip()

  // Visor reflection city horizon & specular sweep
  const horizon = ctx.createLinearGradient(0, domeY - 40, 0, domeY + 100)
  horizon.addColorStop(0, 'rgba(255, 255, 255, 0.72)')
  horizon.addColorStop(0.28, 'rgba(255, 255, 255, 0.08)')
  horizon.addColorStop(0.55, 'rgba(5, 8, 22, 0.75)')
  horizon.addColorStop(1, 'rgba(255, 165, 60, 0.65)')
  ctx.fillStyle = horizon
  ctx.fillRect(domeX - 170, domeY - 95, 340, 210)

  // Glowing neon cyber eyes / telemetry bar inside visor
  ctx.shadowColor = '#00f5ff'
  ctx.shadowBlur = 24
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(domeX - 96, domeY + 2, 68, 12)
  ctx.fillRect(domeX + 28, domeY + 2, 68, 12)
  ctx.shadowBlur = 0

  // Specular streak across glass visor
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)'
  ctx.beginPath()
  ctx.moveTo(domeX - 120, domeY - 75)
  ctx.lineTo(domeX - 45, domeY - 75)
  ctx.lineTo(domeX - 105, domeY + 95)
  ctx.lineTo(domeX - 155, domeY + 95)
  ctx.closePath()
  ctx.fill()
  ctx.restore()

  // Visor bezel rim highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(domeX - 158, domeY - 28)
  ctx.quadraticCurveTo(domeX, domeY - 92, domeX + 158, domeY - 28)
  ctx.stroke()

  // Jaw respirator vents & neon accent bars
  ctx.fillStyle = '#0a0c16'
  ctx.beginPath()
  ctx.moveTo(domeX - 75, domeY + 132)
  ctx.lineTo(domeX + 75, domeY + 132)
  ctx.lineTo(domeX + 52, domeY + 206)
  ctx.lineTo(domeX - 52, domeY + 206)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#00f5ff'
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(domeX - 46 + i * 26, domeY + 150, 14, 38)
  }

  // Atmospheric cyber rain streaks & neon bokeh
  for (let i = 0; i < 55; i++) {
    const rx = (i * 197 + 31) % W
    const ry = (i * 131 + 19) % H
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(5, 217, 232, 0.35)' : 'rgba(255, 90, 140, 0.32)'
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.moveTo(rx, ry)
    ctx.lineTo(rx - 6, ry + 34)
    ctx.stroke()
  }
  return c
}

/**
 * Ray-Shaded 3D Iridescent Twisted Torus ("Liquid Chrome 3D"):
 * Analytic 3D parametric surface with Blinn-Phong specular highlights, chromatic
 * Fresnel edge reflection, and dark studio mirror floor.
 */
function chromeTorus(): HTMLCanvasElement {
  const W = 960
  const H = 640
  const [c, ctx] = makeCanvas(W, H)

  // Deep obsidian studio backdrop with subtle warm/cool spotlight
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 30, W * 0.5, H * 0.5, W * 0.65)
  bg.addColorStop(0, '#181326')
  bg.addColorStop(0.55, '#090912')
  bg.addColorStop(1, '#020205')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Render dense Z-sorted 3D torus knot tube with Fresnel iridescence
  const segments = 260
  const slices = 18
  interface Quad { z: number; x: number; y: number; r: number; col: string }
  const dots: Quad[] = []
  const cx = W * 0.5
  const cy = H * 0.47
  const scale = 128

  for (let i = 0; i < segments; i++) {
    const u = (i / segments) * Math.PI * 2
    // (2, 3) trefoil torus knot centerline
    const q = 3 * u
    const p = 2 * u
    const rc = Math.cos(q) + 2.15
    const x0 = rc * Math.cos(p)
    const y0 = rc * Math.sin(p)
    const z0 = -Math.sin(q) * 1.15

    // Approximate tangent for Frenet frame
    const du = 0.01
    const rc2 = Math.cos(3 * (u + du)) + 2.15
    const tx = rc2 * Math.cos(2 * (u + du)) - x0
    const ty = rc2 * Math.sin(2 * (u + du)) - y0
    const tz = -Math.sin(3 * (u + du)) * 1.15 - z0
    const tl = Math.hypot(tx, ty, tz) || 1
    const Tx = tx / tl, Ty = ty / tl, Tz = tz / tl
    // Arbitrary binormal
    let bx = -Ty, by = Tx, bz = 0
    const bl = Math.hypot(bx, by, bz) || 1
    bx /= bl; by /= bl
    const nx = Ty * bz - Tz * by
    const ny = Tz * bx - Tx * bz
    const nz = Tx * by - Ty * bx

    const tubeR = 0.48
    for (let j = 0; j < slices; j++) {
      const v = (j / slices) * Math.PI * 2
      const cv = Math.cos(v), sv = Math.sin(v)
      const sNx = nx * cv + bx * sv
      const sNy = ny * cv + by * sv
      const sNz = nz * cv + bz * sv

      const wx = x0 + sNx * tubeR
      const wy = y0 + sNy * tubeR
      const wz = z0 + sNz * tubeR

      // Tilt camera nicely
      const rotY = 0.45
      const rotX = 0.55
      const x1 = wx * Math.cos(rotY) + wz * Math.sin(rotY)
      const z1 = -wx * Math.sin(rotY) + wz * Math.cos(rotY)
      const y2 = wy * Math.cos(rotX) - z1 * Math.sin(rotX)
      const z2 = wy * Math.sin(rotX) + z1 * Math.cos(rotX)

      const nX1 = sNx * Math.cos(rotY) + sNz * Math.sin(rotY)
      const nZ1 = -sNx * Math.sin(rotY) + sNz * Math.cos(rotY)
      const nY2 = sNy * Math.cos(rotX) - nZ1 * Math.sin(rotX)
      const nZ2 = sNy * Math.sin(rotX) + nZ1 * Math.cos(rotX)
      if (nZ2 < -0.15) continue

      const persp = 5.6 / (5.6 - z2)
      const sx = cx + x1 * scale * persp
      const sy = cy + y2 * scale * persp

      // Dual colored studio lights + strong Fresnel chrome rim
      const l1 = Math.max(0, nX1 * -0.6 + nY2 * -0.55 + nZ2 * 0.58)
      const l2 = Math.max(0, nX1 * 0.72 + nY2 * 0.3 + nZ2 * 0.62)
      const spec = Math.pow(Math.max(0, nX1 * -0.35 + nY2 * -0.45 + nZ2 * 0.82), 14)
      const fresnel = Math.pow(1 - Math.max(0, nZ2), 2.4)

      const r = Math.min(255, Math.round(25 + l2 * 245 + fresnel * 190 + spec * 255))
      const g = Math.min(255, Math.round(22 + l1 * 225 + l2 * 95 + fresnel * 120 + spec * 245))
      const b = Math.min(255, Math.round(42 + l1 * 255 + fresnel * 245 + spec * 255))

      dots.push({ z: z2, x: sx, y: sy, r: 10.5 * persp, col: `rgb(${r},${g},${b})` })
    }
  }
  dots.sort((a, b) => a.z - b.z)
  for (const d of dots) {
    ctx.fillStyle = d.col
    ctx.beginPath()
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
    ctx.fill()
  }
  return c
}

/**
 * Bioluminescent Deep-Sea Jellyfish ("Bioluminescent"):
 * Luminous cyan-magenta translucent dome, glowing nerve filaments, flowing
 * tentacles, and floating abyssal plankton — gorgeous high-contrast forms.
 */
function bioluminescent(): HTMLCanvasElement {
  const W = 960
  const H = 640
  const [c, ctx] = makeCanvas(W, H)

  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, '#020612')
  bg.addColorStop(0.5, '#040c24')
  bg.addColorStop(1, '#010308')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  const cx = W * 0.5
  const cy = H * 0.34

  // Ambient bioluminescent aura
  const aura = ctx.createRadialGradient(cx, cy, 20, cx, cy, 340)
  aura.addColorStop(0, 'rgba(0, 245, 255, 0.38)')
  aura.addColorStop(0.45, 'rgba(138, 43, 226, 0.22)')
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = aura
  ctx.fillRect(0, 0, W, H)

  // Flowing glowing tentacles
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 16; i++) {
    const spread = (i - 7.5) * 19
    const startX = cx + spread
    const startY = cy + 52 + Math.abs(spread) * 0.1
    const grad = ctx.createLinearGradient(startX, startY, startX, H)
    grad.addColorStop(0, i % 2 === 0 ? 'rgba(0, 245, 255, 0.92)' : 'rgba(255, 65, 165, 0.85)')
    grad.addColorStop(0.55, i % 3 === 0 ? 'rgba(124, 92, 255, 0.65)' : 'rgba(0, 180, 255, 0.55)')
    grad.addColorStop(1, 'rgba(10, 20, 60, 0)')
    ctx.strokeStyle = grad
    ctx.lineWidth = i % 3 === 0 ? 5.5 : 2.6
    ctx.beginPath()
    ctx.moveTo(startX, startY)
    for (let y = startY; y < H - 15; y += 22) {
      const t = (y - startY) / 140
      const wx = startX + Math.sin(t * 2.4 + i * 0.9) * (24 + t * 14) + spread * 0.15 * t
      ctx.lineTo(wx, y)
    }
    ctx.stroke()
  }

  // Translucent bell dome
  const bell = ctx.createRadialGradient(cx, cy - 35, 16, cx, cy + 10, 210)
  bell.addColorStop(0, 'rgba(240, 255, 255, 0.95)')
  bell.addColorStop(0.32, 'rgba(0, 240, 255, 0.78)')
  bell.addColorStop(0.7, 'rgba(155, 50, 255, 0.55)')
  bell.addColorStop(1, 'rgba(255, 42, 130, 0.25)')
  ctx.fillStyle = bell
  ctx.beginPath()
  ctx.moveTo(cx - 185, cy + 56)
  ctx.bezierCurveTo(cx - 195, cy - 125, cx - 92, cy - 178, cx, cy - 178)
  ctx.bezierCurveTo(cx + 92, cy - 178, cx + 195, cy - 125, cx + 185, cy + 56)
  ctx.quadraticCurveTo(cx, cy + 18, cx - 185, cy + 56)
  ctx.closePath()
  ctx.fill()

  // Glowing radial ribs inside the bell
  for (let i = -5; i <= 5; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.65)' : 'rgba(255, 110, 200, 0.6)'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(cx, cy - 165)
    ctx.quadraticCurveTo(cx + i * 28, cy - 45, cx + i * 34, cy + 44)
    ctx.stroke()
  }

  // Floating abyssal bioluminescent particles
  for (let i = 0; i < 65; i++) {
    const px = (i * 283 + 53) % W
    const py = (i * 179 + 37) % H
    const r = (i % 4) + 1.5
    ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 245, 255, 0.8)' : 'rgba(255, 120, 210, 0.75)'
    ctx.beginPath()
    ctx.arc(px, py, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
  return c
}

export const SAMPLES: Sample[] = [
  { id: 'singularity', name: 'Event Horizon 3D', make: cached('singularity', singularity) },
  { id: 'cyberhelm', name: 'Cyber Visor 3D', make: cached('cyberhelm', cyberHelm) },
  { id: 'chrometorus', name: 'Liquid Chrome 3D', make: cached('chrometorus', chromeTorus) },
  { id: 'bioluminescent', name: 'Bioluminescent', make: cached('bioluminescent', bioluminescent) },
  { id: 'tropical', name: 'Tropical Bloom', make: cached('tropical', tropical) },
  { id: 'city', name: 'City Lights', make: cached('city', city) },
  { id: 'aurora', name: 'Aurora Peaks', make: cached('aurora', auroraPeaks) },
  { id: 'neongrid', name: 'Neon Grid', make: cached('neongrid', neonGrid) },
  { id: 'sunset', name: 'Sunset Peaks', make: cached('sunset', sunset) },
  { id: 'bloom', name: 'Night Bloom', make: cached('bloom', bloom) },
]
