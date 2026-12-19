import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { backdrop } from '../lib/backdrop'

const R = 2
const mouse = { x: 0, y: 0 }
const view = { sc: 0 }   // cached scroll progress (never read layout inside the render loop)
const ll = (lat, lon, r = R) => {
  const p = ((90 - lat) * Math.PI) / 180, t = ((lon + 180) * Math.PI) / 180
  return new THREE.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t))
}
const CITIES = [[40.7, -74], [51.5, 0], [28.6, 77.2], [31.5, 74.3], [1.3, 103.8], [35.7, 139.7], [-33.9, 151.2], [25.2, 55.3], [-23.5, -46.6], [-1.3, 36.8], [37.8, -122.4], [52.5, 13.4]].map(([a, b]) => ll(a, b))
const PAIRS = [[0, 1], [1, 2], [2, 4], [4, 5], [5, 6], [3, 7], [7, 9], [0, 10], [10, 5], [8, 0], [11, 2], [1, 9], [3, 1]]

function Pulse({ p, i }) {
  const m = useRef()
  useFrame(({ clock }) => {
    const k = (clock.elapsedTime * 0.7 + i * 0.31) % 1
    m.current.scale.setScalar(1 + k * 3); m.current.material.opacity = 0.6 * (1 - k)
  })
  return (
    <group position={p}>
      <mesh><sphereGeometry args={[0.045, 12, 12]} /><meshBasicMaterial color="#ffffff" /></mesh>
      <mesh ref={m}><sphereGeometry args={[0.05, 12, 12]} /><meshBasicMaterial color="#38D9FF" transparent /></mesh>
    </group>
  )
}

function Arc({ a, b, delay }) {
  const s = useRef()
  const { line, curve } = useMemo(() => {
    const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R * (1.25 + a.distanceTo(b) * 0.1))
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)), new THREE.LineBasicMaterial({ color: '#1677FF', transparent: true, opacity: 0.6 }))
    return { line, curve }
  }, [a, b])
  useFrame(({ clock }) => s.current.position.copy(curve.getPoint((clock.elapsedTime * 0.22 + delay) % 1)))
  return (
    <>
      <primitive object={line} />
      <mesh ref={s}><sphereGeometry args={[0.03, 8, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
    </>
  )
}

function Globe({ home, lite, reduced }) {
  const lay = useRef(null), tick = useRef(0), wrap = useRef(), outer = useRef(), spin = useRef(), orbit = useRef()
  const target = useMemo(() => new THREE.Vector3(), [])
  const dots = useMemo(() => {
    const n = lite ? 700 : 1800, a = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), t = i * 2.399963; a.set([Math.cos(t) * r * R, y * R, Math.sin(t) * r * R], i * 3) }
    return a
  }, [lite])
  const dust = useMemo(() => {
    const n = lite ? 150 : 500, a = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(3 + Math.random() * 6); a.set([v.x, v.y, v.z], i * 3) }
    return a
  }, [lite])

  useFrame((s, delta) => {
    const dt = Math.min(delta, 0.05)
    const sc = view.sc
    const wide = s.size.width > 900
    // Wide screens, every page: centre the globe in the free space to the right of the hero text,
    // so the gap from the text to the globe equals the gap from the globe to the screen edge.
    const side = wide
    const W = s.size.width, Hh = s.size.height
    if (side && tick.current++ % 8 === 0) {
      const hi = document.querySelector('.route .hero-in'), hero = document.querySelector('.route .hero')
      if (hi && hero) {
        const r = hi.getBoundingClientRect()
        let right = r.left
        const rg = document.createRange()   // measure where the text actually ends, not the wider box around it
        hi.querySelectorAll('h1,.lead').forEach((e) => { rg.selectNodeContents(e); right = Math.max(right, rg.getBoundingClientRect().right) })
        lay.current = { right, cy: r.top + scrollY + r.height / 2, h: hero.offsetHeight }
      }
    }
    const L = lay.current
    const dist = s.camera.position.z + 1.5
    const halfH = Math.tan(THREE.MathUtils.degToRad(s.camera.fov / 2)) * dist, halfW = halfH * W / Hh
    let tx = 0, ty = 0, k = 1
    if (side && L) {
      const free = W - L.right, ppu = Hh / (2 * halfH)       // pixels per world unit at the globe's depth
      k = Math.min(0.95, Math.max(0.45, Math.min(free * 0.72, L.h * 0.8) / (2 * 1.13 * R * ppu)))
      // a sphere off to the side projects slightly further out than its centre point, so pull it back by that amount
      tx = ((L.right + free / 2) / W * 2 - 1) * halfW / (1 + (R * k / dist) ** 2)
      ty = (1 - 2 * L.cy / Hh) * halfH
    }
    outer.current.position.lerp(target.set(0, side ? 0 : home ? 0 : -0.3, side || home ? -1.5 : -4.5), 0.05)
    // the wrapper carries the offset and squeezes x slightly to cancel the wide-angle stretch away from screen centre
    const w = wrap.current, wx = w.position.x
    w.position.x = wx + (tx - wx) * 0.05
    w.position.y += (ty - w.position.y) * 0.05
    w.scale.set(w.scale.y * Math.cos(Math.atan(Math.abs(wx) / dist)), w.scale.y + (k - w.scale.y) * 0.05, w.scale.y)
    if (!reduced) spin.current.rotation.y += dt * 0.12
    orbit.current.rotation.z += reduced ? 0 : dt * 0.2
    outer.current.rotation.y += (sc * Math.PI * 2 - outer.current.rotation.y) * 0.05
    outer.current.rotation.x += (mouse.y * -0.25 + sc * 0.4 - outer.current.rotation.x) * 0.05
    const cam = s.camera
    cam.position.x += (Math.sin(sc * Math.PI) * 2.5 + mouse.x * 0.5 - cam.position.x) * 0.04
    cam.position.z += (7 - sc * 1.5 - cam.position.z) * 0.04
    cam.position.y += (-sc * 1.2 - cam.position.y) * 0.04
    cam.lookAt(0, 0, 0)
  })

  return (
    <group ref={wrap}><group ref={outer}>
      <group ref={spin} rotation={[0.3, 0, 0.2]}>
        <mesh><sphereGeometry args={[R * 0.985, 48, 48]} /><meshPhysicalMaterial color="#081D3D" roughness={0.35} metalness={0.6} transparent opacity={0.96} /></mesh>
        <mesh scale={1.12}><sphereGeometry args={[R, 32, 32]} /><meshBasicMaterial color="#38D9FF" transparent opacity={0.07} side={THREE.BackSide} /></mesh>
        <points>
          <bufferGeometry><bufferAttribute attach="attributes-position" count={dots.length / 3} array={dots} itemSize={3} /></bufferGeometry>
          <pointsMaterial size={0.022} color="#38D9FF" transparent opacity={0.85} sizeAttenuation depthWrite={false} />
        </points>
        {CITIES.map((p, i) => <Pulse key={i} p={p} i={i} />)}
        {PAIRS.slice(0, lite ? 7 : PAIRS.length).map(([a, b], i) => <Arc key={i} a={CITIES[a]} b={CITIES[b]} delay={i * 0.17} />)}
      </group>
      <group ref={orbit} rotation={[1.2, 0.2, 0]}>
        <mesh><torusGeometry args={[R * 1.45, 0.008, 8, 128]} /><meshBasicMaterial color="#1677FF" transparent opacity={0.6} /></mesh>
        <mesh position={[R * 1.45, 0, 0]}><sphereGeometry args={[0.07, 16, 16]} /><meshBasicMaterial color="#ffffff" /></mesh>
      </group>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={dust.length / 3} array={dust} itemSize={3} /></bufferGeometry>
        <pointsMaterial size={0.03} color="#B8C7DA" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
      </points>
    </group></group>
  )
}


const mk = (n, sx, sy, z0, z1) => { const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([(Math.random() - 0.5) * sx, (Math.random() - 0.5) * sy, -(z0 + Math.random() * (z1 - z0))], i * 3); return a }
const Pts = ({ arr, size, color, opacity, map, matRef }) => (
  <points><bufferGeometry><bufferAttribute attach="attributes-position" count={arr.length / 3} array={arr} itemSize={3} /></bufferGeometry>
    <pointsMaterial ref={matRef} size={size} color={color} map={map} transparent opacity={opacity} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} /></points>
)

// Full-viewport layered environment: particles (3 depths), network, light trails, orbs, geometry, grid.
function Layers({ lite, reduced }) {
  const near = useRef(), mid = useRef(), far = useRef(), net = useRef(), geo = useRef(), orbs = useRef(), lines = useRef(), grid = useRef(), trails = useRef([])
  const d = useMemo(() => ({ near: mk(lite ? 70 : 180, 26, 16, 1, 5), mid: mk(lite ? 100 : 260, 40, 24, 6, 14), far: mk(lite ? 140 : 380, 70, 40, 16, 32), orbs: mk(7, 30, 14, 6, 14) }), [lite])
  const network = useMemo(() => {
    const p = Array.from({ length: lite ? 20 : 34 }, () => new THREE.Vector3((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 17, -4 - Math.random() * 6))
    const seg = []; p.forEach((a, i) => p.slice(i + 1).forEach((b) => { if (a.distanceTo(b) < 5.2) seg.push(a.x, a.y, a.z, b.x, b.y, b.z) }))
    return { nodes: new Float32Array(p.flatMap((v) => [v.x, v.y, v.z])), lines: new Float32Array(seg) }
  }, [lite])
  const glow = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, 'rgba(56,217,255,.9)'); g.addColorStop(0.4, 'rgba(22,119,255,.35)'); g.addColorStop(1, 'rgba(22,119,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c)
  }, [])
  const gridObj = useMemo(() => { const g = new THREE.GridHelper(60, 40, '#1677FF', '#0b2a5c'); g.material.transparent = true; g.material.opacity = 0.3; return g }, [])
  const shapes = useMemo(() => Array.from({ length: lite ? 3 : 6 }, (_, i) => ({ p: [(Math.random() - 0.5) * 22, (Math.random() - 0.5) * 12, -3 - Math.random() * 8], k: i % 4 })), [lite])
  const tr = useMemo(() => Array.from({ length: lite ? 3 : 6 }, () => ({ x: (Math.random() - 0.5) * 36, y: (Math.random() - 0.5) * 14, z: -3 - Math.random() * 6, v: 1.5 + Math.random() * 3, l: 2 + Math.random() * 3 })), [lite])

  useFrame((s, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = s.clock.elapsedTime, k = reduced ? 0 : 1
    const sc = view.sc
    const lay = (r, px, sp) => { r.current.position.x += (mouse.x * px - r.current.position.x) * 0.04; r.current.position.y += (mouse.y * px * 0.6 - sc * sp - r.current.position.y) * 0.04 }
    lay(near, 1.1, 2.2); lay(mid, 0.6, 1.2); lay(far, 0.25, 0.5); lay(net, 0.8, 1.6)
    near.current.rotation.z += dt * 0.012 * k; mid.current.rotation.z -= dt * 0.008 * k; far.current.rotation.z += dt * 0.004 * k
    net.current.rotation.y = Math.sin(t * 0.1) * 0.08 * k
    lines.current.material.opacity = 0.2 + 0.1 * Math.sin(t * 0.8) * k
    geo.current.children.forEach((m, i) => { m.rotation.x += dt * 0.2 * k; m.rotation.y += dt * 0.3 * k; m.position.y += Math.sin(t * 0.5 + i) * 0.003 * k })
    orbs.current.opacity = 0.7 + 0.3 * Math.sin(t * 0.8) * k
    grid.current.position.z = -10 + ((t * k) % 1.5)
    trails.current.forEach((m, i) => { if (!m) return; const o = tr[i]; o.x += o.v * dt * k; if (o.x > 20) o.x = -20; m.position.set(o.x, o.y - o.x * 0.35, o.z) })
  })
  return (
    <>
      <group ref={far}><Pts arr={d.far} size={0.07} color="#38D9FF" opacity={0.4} /></group>
      <group ref={mid}><Pts arr={d.mid} size={0.05} color="#1677FF" opacity={0.7} /></group>
      <group ref={near}><Pts arr={d.near} size={0.06} color="#B8C7DA" opacity={0.6} /></group>
      <group ref={net}>
        <Pts arr={network.nodes} size={0.12} color="#38D9FF" opacity={0.9} />
        <lineSegments ref={lines}><bufferGeometry><bufferAttribute attach="attributes-position" count={network.lines.length / 3} array={network.lines} itemSize={3} /></bufferGeometry><lineBasicMaterial color="#1677FF" transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} /></lineSegments>
      </group>
      <Pts arr={d.orbs} size={6} color="#ffffff" opacity={0.8} map={glow} matRef={orbs} />
      <group ref={geo}>
        {shapes.map((o, i) => (
          <mesh key={i} position={o.p}>
            {o.k === 0 ? <icosahedronGeometry args={[0.6]} /> : o.k === 1 ? <octahedronGeometry args={[0.55]} /> : o.k === 2 ? <torusGeometry args={[0.5, 0.06, 8, 32]} /> : <boxGeometry args={[0.7, 0.7, 0.7]} />}
            <meshBasicMaterial color={i % 2 ? '#38D9FF' : '#1677FF'} wireframe transparent opacity={0.35} />
          </mesh>
        ))}
      </group>
      {tr.map((o, i) => <mesh key={i} ref={(m) => (trails.current[i] = m)} rotation={[0, 0, -0.34]}><planeGeometry args={[o.l, 0.025]} /><meshBasicMaterial color={i % 2 ? '#38D9FF' : '#1677FF'} transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>)}
      <primitive ref={grid} object={gridObj} position={[0, -8, -10]} />
    </>
  )
}

function Ticker({ fps, paused }) {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => { if (paused) return; const id = setInterval(() => !document.hidden && !backdrop.covered && invalidate(), 1000 / fps); return () => clearInterval(id) }, [fps, paused, invalidate])
  return null
}

export default function Scene({ home, lite, reduced, paused }) {
  useEffect(() => {
    const upd = () => { view.sc = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight) }
    upd(); addEventListener('scroll', upd, { passive: true }); const ro = new ResizeObserver(upd); ro.observe(document.body)
    return () => { removeEventListener('scroll', upd); ro.disconnect() }
  }, [])
  useEffect(() => {
    const f = (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = -((e.clientY / innerHeight) * 2 - 1) }
    addEventListener('pointermove', f, { passive: true }); return () => removeEventListener('pointermove', f)
  }, [])
  return (
    <div className="scene" aria-hidden="true">
      <Canvas frameloop="demand" dpr={lite ? 1 : [1, 1.25]} camera={{ position: [0, 0, 7], fov: 45 }} gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}>
        <Ticker fps={lite ? 30 : 40} paused={paused} />
        <fog attach="fog" args={['#06152E', 10, 45]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 4, 5]} intensity={80} color="#38D9FF" />
        <pointLight position={[-6, -3, -2]} intensity={50} color="#1677FF" />
        <Layers lite={lite} reduced={reduced} />
        <Globe home={home} lite={lite} reduced={reduced} />
      </Canvas>
    </div>
  )
}
