import { Component, createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, RoundedBox, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { prefersReduced } from '../lib/motion'

const C = { navy: '#0A2A5E', blue: '#1677FF', cyan: '#38D9FF', silver: '#B8C7DA', deep: '#06152E' }
const BLUE = new THREE.Color(C.blue), CYAN = new THREE.Color(C.cyan)
const Ctx = createContext({ t: 0, s: 1 })      // shared scene clock: speeds up while hovered
const useS = () => useContext(Ctx)

/* ---------- stage ---------- */
function Rig({ hover, children }) {
  const g = useRef(), l1 = useRef(), l2 = useRef(), enter = useRef(0), sc = useRef(0.4), S = useRef({ t: 0, s: 1 }).current
  const reduced = useMemo(prefersReduced, [])
  const { size } = useThree()
  useFrame((st, dt) => {
    S.s += ((1 + hover.current * 1.2) - S.s) * 0.08; S.t += dt * S.s
    enter.current = Math.min(1, enter.current + dt * 0.9)
    const e = 1 - Math.pow(1 - enter.current, 3)
    sc.current += (Math.min(1, size.width / 660, size.height / 380) * (0.35 + 0.65 * e) * (1 + hover.current * 0.06) - sc.current) * 0.1
    g.current.scale.setScalar(sc.current)
    g.current.position.y = (1 - e) * -1.2
    const k = reduced ? 0 : 1
    g.current.rotation.y += ((st.pointer.x * 0.5 * k) - g.current.rotation.y) * 0.06
    g.current.rotation.x += ((-st.pointer.y * 0.22 * k) - g.current.rotation.x) * 0.06
    l1.current.intensity += ((50 + hover.current * 80) - l1.current.intensity) * 0.1
    l2.current.intensity += ((35 + hover.current * 50) - l2.current.intensity) * 0.1
  })
  return (
    <Ctx.Provider value={S}>
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3.5} color="#bfe9ff" position={[0, 5, 3]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={3} color={C.blue} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[7, 3, 1]} />
        <Lightformer form="rect" intensity={3} color={C.cyan} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[7, 3, 1]} />
      </Environment>
      <ambientLight intensity={0.45} />
      <pointLight ref={l1} position={[4, 4, 5]} color={C.cyan} />
      <pointLight ref={l2} position={[-5, 1, 4]} color={C.blue} />
      <group ref={g}>{children}</group>
    </Ctx.Provider>
  )
}

class VizBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <div className="viz-fallback" /> : this.props.children }
}

function Viz({ label, children }) {
  const wrap = useRef(), hover = useRef(0), [vis, setVis] = useState(false)
  useEffect(() => { const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting)); io.observe(wrap.current); return () => io.disconnect() }, [])
  return (
    <div ref={wrap} className="viz" role="img" aria-label={label} onPointerEnter={() => (hover.current = 1)} onPointerLeave={() => (hover.current = 0)}>
      {vis && (
        <VizBoundary>
          <Canvas dpr={[1, 2]} camera={{ position: [0, 1.6, 8.8], fov: 40 }} gl={{ alpha: true, antialias: true }} onCreated={({ camera }) => camera.lookAt(0, 0.3, 0)}>
            <Rig hover={hover}>{children}</Rig>
          </Canvas>
        </VizBoundary>
      )}
    </div>
  )
}

/* ---------- shared parts ---------- */
const radarTex = (() => {
  let t
  return () => {
    if (t) return t
    const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.strokeStyle = 'rgba(56,217,255,.38)'; x.lineWidth = 2
    for (let r = 64; r <= 256; r += 64) { x.beginPath(); x.arc(256, 256, r - 2, 0, 7); x.stroke() }
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; x.beginPath(); x.moveTo(256 + Math.cos(a) * 40, 256 + Math.sin(a) * 40); x.lineTo(256 + Math.cos(a) * 254, 256 + Math.sin(a) * 254); x.stroke() }
    return (t = new THREE.CanvasTexture(c))
  }
})()

function Platform({ y = -1.55, r = 3.5 }) {
  const S = useS(), rip = useRef([]), sweep = useRef(), tex = useMemo(radarTex, [])
  useFrame(() => {
    rip.current.forEach((m, i) => { if (!m) return; const k = (S.t * 0.35 + i / 3) % 1; m.scale.setScalar(r * (0.2 + k * 0.85)); m.material.opacity = 0.7 * (1 - k) })
    sweep.current.rotation.z = -S.t * 0.8
  })
  return (
    <group position={[0, y, 0]} rotation-x={-Math.PI / 2}>
      <mesh><circleGeometry args={[r, 64]} /><meshStandardMaterial color="#061633" metalness={0.7} roughness={0.3} transparent opacity={0.92} /></mesh>
      <mesh position={[0, 0, 0.01]}><circleGeometry args={[r, 64]} /><meshBasicMaterial map={tex} transparent depthWrite={false} /></mesh>
      <mesh ref={sweep} position={[0, 0, 0.015]}><circleGeometry args={[r * 0.98, 32, 0, Math.PI / 3]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.14} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <mesh position={[0, 0, 0.02]}><ringGeometry args={[r - 0.05, r, 96]} /><meshBasicMaterial color={C.cyan} /></mesh>
      {[0, 1, 2].map((i) => <mesh key={i} ref={(m) => (rip.current[i] = m)} position={[0, 0, 0.03]}><ringGeometry args={[0.97, 1, 96]} /><meshBasicMaterial color={C.cyan} transparent side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>)}
    </group>
  )
}

function Stream({ a, b, color = C.cyan, phase = 0, packets = 2, lift = 0.6 }) {
  const S = useS(), refs = useRef([])
  const { line, curve } = useMemo(() => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b)
    const curve = new THREE.QuadraticBezierCurve3(A, A.clone().add(B).multiplyScalar(0.5).add(new THREE.Vector3(0, lift, 0.3)), B)
    return { curve, line: new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)), new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.6 })) }
  }, [a, b, color, lift])
  useFrame(() => refs.current.forEach((m, i) => m && m.position.copy(curve.getPoint((S.t * 0.35 + phase + i / packets) % 1))))
  return (
    <>
      <primitive object={line} />
      {Array.from({ length: packets }, (_, i) => <mesh key={i} ref={(m) => (refs.current[i] = m)}><sphereGeometry args={[0.06, 12, 12]} /><meshBasicMaterial color="#ffffff" /></mesh>)}
    </>
  )
}

function Spin({ speed = 0.12, axis = 'y', tilt = [0, 0, 0], children }) {
  const S = useS(), r = useRef()
  useFrame((_, dt) => { r.current.rotation[axis] += dt * speed * S.s })
  return <group rotation={tilt}><group ref={r}>{children}</group></group>
}
const Check = ({ s = 1 }) => (
  <group scale={s}>
    <mesh position={[-0.03, -0.015, 0.01]} rotation={[0, 0, -0.8]}><boxGeometry args={[0.09, 0.024, 0.01]} /><meshBasicMaterial color={C.deep} /></mesh>
    <mesh position={[0.035, 0.015, 0.01]} rotation={[0, 0, 0.8]}><boxGeometry args={[0.15, 0.024, 0.01]} /><meshBasicMaterial color={C.deep} /></mesh>
  </group>
)
const Glass = ({ emissive = 0.15 }) => <meshPhysicalMaterial color={C.navy} metalness={0.35} roughness={0.12} clearcoat={1} transparent opacity={0.92} emissive={C.blue} emissiveIntensity={emissive} />

/* ================= RPO: talent -> hub -> hired ================= */
function Person({ color, phase }) {
  const S = useS(), scan = useRef(), pin = useRef(), ping = useRef()
  useFrame(() => {
    const k = (S.t * 0.55 + phase) % 1; scan.current.position.y = -0.45 + k * 1.25; scan.current.material.opacity = Math.sin(Math.PI * k) * 0.9
    pin.current.rotation.y = S.t * 2; pin.current.position.y = 1.15 + Math.sin(S.t * 2 + phase * 6) * 0.06
    const q = (S.t * 0.6 + phase) % 1; ping.current.scale.setScalar(0.6 + q * 1.4); ping.current.material.opacity = 0.7 * (1 - q)
  })
  const m = <meshPhysicalMaterial color={color} roughness={0.18} metalness={0.3} clearcoat={1} emissive={color} emissiveIntensity={0.28} />
  return (
    <group>
      <mesh position={[0, 0.62, 0]}><sphereGeometry args={[0.2, 32, 32]} />{m}</mesh>
      <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.07, 0.09, 0.12, 16]} />{m}</mesh>
      <mesh position={[0, 0.2, 0]} scale={[1.2, 0.85, 0.75]}><sphereGeometry args={[0.34, 32, 32]} />{m}</mesh>
      <mesh position={[0, -0.12, 0]}><cylinderGeometry args={[0.24, 0.3, 0.42, 24]} />{m}</mesh>
      <mesh ref={scan} rotation-x={Math.PI / 2}><torusGeometry args={[0.42, 0.014, 8, 48]} /><meshBasicMaterial color="#ffffff" transparent /></mesh>
      <mesh position={[0, -0.55, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[0.4, 0.48, 48]} /><meshBasicMaterial color={C.cyan} side={THREE.DoubleSide} /></mesh>
      <mesh ref={ping} position={[0, -0.54, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[0.4, 0.43, 48]} /><meshBasicMaterial color={C.cyan} transparent side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <mesh ref={pin} position={[0, 1.15, 0]}><octahedronGeometry args={[0.1]} /><meshStandardMaterial color="#ffffff" emissive={C.cyan} emissiveIntensity={1.2} /></mesh>
    </group>
  )
}
const ANG = [0, 1, 2, 3, 4, 5].map((i) => (i / 6) * Math.PI * 2)
const FOOT = ANG.map((a) => [Math.cos(a) * 2.45, -1.0, Math.sin(a) * 2.45])
const HEAD = ANG.map((a) => [Math.cos(a) * 2.45, -0.35, Math.sin(a) * 2.45])
const HUB = [0, 0.25, 0]

function Hub() {
  const S = useS(), wire = useRef(), shell = useRef(), shock = useRef([]), core = useRef()
  const dots = useMemo(() => { const a = new Float32Array(300 * 3); for (let i = 0; i < 300; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(0.95); a.set([v.x, v.y, v.z], i * 3) } return a }, [])
  useFrame((_, dt) => {
    wire.current.rotation.y += dt * 0.4 * S.s; wire.current.rotation.x += dt * 0.2 * S.s; shell.current.rotation.y -= dt * 0.25 * S.s
    core.current.scale.setScalar(1 + Math.sin(S.t * 3) * 0.06)
    shock.current.forEach((m, i) => { const k = (S.t * 0.45 + i * 0.5) % 1; m.scale.setScalar(0.5 + k * 3.2); m.material.opacity = 0.5 * (1 - k) })
  })
  return (
    <group position={HUB}>
      <mesh ref={core}><sphereGeometry args={[0.38, 48, 48]} /><meshStandardMaterial color={C.cyan} emissive={C.cyan} emissiveIntensity={1.3} /></mesh>
      <mesh scale={1.9}><sphereGeometry args={[0.38, 32, 32]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} /></mesh>
      <mesh ref={wire}><icosahedronGeometry args={[0.68, 1]} /><meshBasicMaterial color={C.blue} wireframe transparent opacity={0.9} /></mesh>
      <points ref={shell}><bufferGeometry><bufferAttribute attach="attributes-position" count={300} array={dots} itemSize={3} /></bufferGeometry><pointsMaterial size={0.035} color="#ffffff" transparent opacity={0.85} depthWrite={false} sizeAttenuation /></points>
      {[0, 1].map((i) => <mesh key={i} ref={(m) => (shock.current[i] = m)} rotation-x={Math.PI / 2}><ringGeometry args={[0.97, 1, 64]} /><meshBasicMaterial color={C.cyan} transparent side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>)}
      <mesh position={[0, -0.85, 0]}><cylinderGeometry args={[0.04, 0.6, 1.4, 24, 1, true]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.14} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.95, 0]}><cylinderGeometry args={[0.05, 0.05, 1.2, 12, 1, true]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </group>
  )
}
function HiredBadge() {
  const S = useS(), g = useRef(), ring = useRef()
  useFrame(() => { g.current.position.y = 1.85 + Math.sin(S.t * 1.6) * 0.08; g.current.scale.setScalar(1 + 0.08 * Math.sin(S.t * 3)); g.current.rotation.y = S.t * 1.2; ring.current.rotation.z = S.t * 1.5 })
  return (
    <group ref={g}>
      <mesh><circleGeometry args={[0.32, 40]} /><meshBasicMaterial color={C.cyan} side={THREE.DoubleSide} /></mesh>
      <mesh ref={ring}><torusGeometry args={[0.42, 0.025, 8, 48, Math.PI * 1.5]} /><meshBasicMaterial color="#ffffff" /></mesh>
      <Check s={2} />
      <group rotation-y={Math.PI}><Check s={2} /></group>
    </group>
  )
}
function Card({ color = C.blue, badge = false }) {
  return (
    <group>
      <RoundedBox args={[1.1, 0.66, 0.05]} radius={0.06} smoothness={4}><Glass /></RoundedBox>
      <RoundedBox args={[1.14, 0.7, 0.03]} radius={0.07} smoothness={4} position={[0, 0, -0.025]}><meshBasicMaterial color={C.cyan} transparent opacity={0.3} /></RoundedBox>
      <mesh position={[-0.34, 0.06, 0.035]}><circleGeometry args={[0.13, 24]} /><meshBasicMaterial color={color} /></mesh>
      <mesh position={[0.14, 0.14, 0.035]}><planeGeometry args={[0.52, 0.07]} /><meshBasicMaterial color={C.silver} /></mesh>
      <mesh position={[0.1, 0.02, 0.035]}><planeGeometry args={[0.44, 0.05]} /><meshBasicMaterial color={C.cyan} /></mesh>
      <mesh position={[0, -0.2, 0.035]}><planeGeometry args={[0.9, 0.04]} /><meshBasicMaterial color={C.blue} transparent opacity={0.7} /></mesh>
      {badge && <group position={[0.42, -0.22, 0.05]}><mesh><circleGeometry args={[0.1, 24]} /><meshBasicMaterial color={C.cyan} /></mesh><Check /></group>}
    </group>
  )
}
function OrbitCards() {
  const S = useS(), refs = useRef([])
  useFrame(() => refs.current.forEach((g, i) => { if (!g) return; const a = -S.t * 0.3 + (i * Math.PI * 2) / 4; g.position.set(Math.cos(a) * 3.2, 0.9 + Math.sin(S.t * 0.8 + i) * 0.12, Math.sin(a) * 3.2); g.rotation.y = -a + Math.PI / 2 }))
  return [0, 1, 2, 3].map((i) => <group key={i} ref={(g) => (refs.current[i] = g)}><Card color={i % 2 ? C.cyan : C.blue} badge={i !== 1} /></group>)
}

export function RpoVisual() {
  return (
    <Viz label="3D recruitment hub: talent avatars feed a central talent core that produces a verified hire">
      <Sparkles count={70} scale={[9, 5, 7]} size={3} speed={0.4} color={C.cyan} />
      <Platform />
      <Spin speed={0.12}>
        {FOOT.map((p, i) => <Float key={i} speed={1.4} floatIntensity={0.25} rotationIntensity={0}><group position={p}><Person color={i % 2 ? C.blue : C.cyan} phase={i / 6} /></group></Float>)}
        {HEAD.map((p, i) => <Stream key={'h' + i} a={p} b={HUB} phase={i * 0.17} packets={2} lift={0.5} />)}
        {HEAD.map((p, i) => <Stream key={'n' + i} a={p} b={HEAD[(i + 1) % 6]} color={C.blue} phase={i * 0.3} packets={1} lift={0.15} />)}
      </Spin>
      <Hub />
      <HiredBadge />
      <Spin speed={0.18} tilt={[1.25, 0, 0.1]}><mesh><torusGeometry args={[3.6, 0.012, 8, 128]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.6} /></mesh></Spin>
      <Spin speed={-0.12} tilt={[1.0, 0, -0.3]}><mesh><torusGeometry args={[3.9, 0.01, 8, 128]} /><meshBasicMaterial color={C.blue} transparent opacity={0.6} /></mesh></Spin>
      <OrbitCards />
    </Viz>
  )
}

/* ================= BPO: operations engine ================= */
function Plate({ y, r, speed }) {
  const S = useS(), g = useRef()
  const e = useMemo(() => new THREE.EdgesGeometry(new THREE.CylinderGeometry(r, r, 0.14, 6)), [r])
  useFrame((_, dt) => { g.current.rotation.y += dt * speed * S.s })
  return (
    <group ref={g} position={[0, y, 0]}>
      <mesh><cylinderGeometry args={[r, r, 0.14, 6]} /><meshPhysicalMaterial color="#0d3a7a" metalness={0.55} roughness={0.12} clearcoat={1} transparent opacity={0.85} emissive={C.blue} emissiveIntensity={0.3} /></mesh>
      <lineSegments geometry={e}><lineBasicMaterial color={C.cyan} /></lineSegments>
    </group>
  )
}
const TOP = [0, 1.3, 0]
function Tower() {
  const S = useS(), band = useRef(), top = useRef(), glow = useRef()
  useFrame((_, dt) => {
    band.current.position.y = -1.15 + ((S.t * 0.5) % 1) * 2.4
    top.current.rotation.y += dt * 0.9 * S.s; top.current.rotation.x += dt * 0.5 * S.s; top.current.position.y = 1.3 + Math.sin(S.t * 1.5) * 0.06
    glow.current.scale.setScalar(2.2 + Math.sin(S.t * 2) * 0.25)
  })
  return (
    <group>
      {[0, 1, 2, 3, 4, 5].map((i) => <Plate key={i} y={-1.25 + i * 0.4} r={1.25 - i * 0.1} speed={(0.3 + i * 0.12) * (i % 2 ? -1 : 1)} />)}
      <mesh position={[0, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 2.5, 20]} /><meshStandardMaterial color={C.cyan} emissive={C.cyan} emissiveIntensity={1.4} /></mesh>
      <mesh ref={band} rotation-x={Math.PI / 2}><torusGeometry args={[0.24, 0.022, 8, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>
      <mesh ref={top}><octahedronGeometry args={[0.34]} /><meshStandardMaterial color={C.blue} emissive={C.cyan} emissiveIntensity={0.8} metalness={0.7} roughness={0.12} /></mesh>
      <mesh ref={glow} position={[0, 1.3, 0]}><sphereGeometry args={[0.34, 24, 24]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.1} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </group>
  )
}
function Gear({ pos, r = 0.62, teeth = 12, dir = 1, color = C.blue }) {
  const S = useS(), g = useRef()
  useFrame((_, dt) => { g.current.rotation.z += dt * 0.7 * dir * S.s })
  const mat = <meshPhysicalMaterial color={color} metalness={0.75} roughness={0.22} clearcoat={1} emissive={color} emissiveIntensity={0.18} />
  return (
    <group position={pos}>
      <group ref={g}>
        <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[r, r, 0.18, 32]} />{mat}</mesh>
        {Array.from({ length: teeth }, (_, i) => { const a = (i / teeth) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * (r + 0.06), Math.sin(a) * (r + 0.06), 0]} rotation={[0, 0, a]}><boxGeometry args={[0.16, 0.15, 0.18]} />{mat}</mesh> })}
        <mesh position={[0, 0, 0.1]}><torusGeometry args={[r * 0.5, 0.03, 8, 32]} /><meshBasicMaterial color={C.cyan} /></mesh>
        <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[r * 0.22, r * 0.22, 0.26, 16]} /><meshStandardMaterial color={C.deep} metalness={0.8} roughness={0.2} /></mesh>
      </group>
    </group>
  )
}
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
function Conveyor() {
  const S = useS(), refs = useRef([]), gate = useRef()
  useFrame(() => {
    let flash = 0
    refs.current.forEach((m, i) => {
      if (!m) return
      const a = S.t * 0.5 + (i * Math.PI * 2) / 5, u = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
      m.position.set(Math.cos(a) * 2.4, -1.35, Math.sin(a) * 2.4); m.rotation.y = -a
      m.scale.setScalar(Math.min(1, u / 0.5, (Math.PI * 2 - u) / 0.5))
      m.material.color.lerpColors(BLUE, CYAN, ss(Math.PI - 0.15, Math.PI + 0.15, u)); m.material.emissive.copy(m.material.color)
      flash = Math.max(flash, Math.exp(-Math.pow(u - Math.PI, 2) * 25))
    })
    gate.current.material.opacity = 0.2 + 0.7 * flash; gate.current.scale.setScalar(1 + flash * 0.15)
  })
  return (
    <>
      <mesh position={[0, -1.5, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[2.4, 0.09, 12, 96]} /><meshStandardMaterial color="#0a2a5e" metalness={0.7} roughness={0.25} emissive={C.blue} emissiveIntensity={0.35} /></mesh>
      {[0, 1, 2, 3, 4].map((i) => <mesh key={i} ref={(m) => (refs.current[i] = m)}><boxGeometry args={[0.32, 0.28, 0.32]} /><meshStandardMaterial emissiveIntensity={0.7} metalness={0.4} roughness={0.2} /></mesh>)}
      <mesh ref={gate} position={[-2.4, -1.0, 0]}><torusGeometry args={[0.6, 0.05, 12, 48]} /><meshBasicMaterial color={C.cyan} transparent /></mesh>
      <mesh position={[-2.4, -1.0, 0]}><circleGeometry args={[0.57, 32]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.08} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    </>
  )
}
function Panel({ pos, rot = [0, 0, 0], w = 2.2, h = 1.4, children }) {
  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.5} position={pos} rotation={rot}>
      <group>
        <RoundedBox args={[w, h, 0.06]} radius={0.08} smoothness={4}><Glass /></RoundedBox>
        <RoundedBox args={[w + 0.06, h + 0.06, 0.04]} radius={0.09} smoothness={4} position={[0, 0, -0.03]}><meshBasicMaterial color={C.cyan} transparent opacity={0.32} /></RoundedBox>
        <mesh position={[-w / 2 + 0.3, h / 2 - 0.13, 0.05]}><planeGeometry args={[0.45, 0.06]} /><meshBasicMaterial color={C.silver} /></mesh>
        {[0, 1, 2].map((i) => <mesh key={i} position={[w / 2 - 0.15 - i * 0.12, h / 2 - 0.13, 0.05]}><circleGeometry args={[0.035, 12]} /><meshBasicMaterial color={i === 0 ? C.cyan : C.blue} /></mesh>)}
        <group position={[0, -0.05, 0.05]}>{children}</group>
      </group>
    </Float>
  )
}
function Bars() {
  const S = useS(), r = useRef([])
  useFrame(() => r.current.forEach((m, i) => { const h = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(S.t * 1.2 + i * 0.9)); m.scale.y = h; m.position.y = -0.4 + h / 2 }))
  return <>{[0, 1, 2, 3, 4, 5, 6].map((i) => <mesh key={i} ref={(m) => (r.current[i] = m)} position={[-0.7 + i * 0.23, 0, 0]}><boxGeometry args={[0.14, 1, 0.12]} /><meshStandardMaterial color={i % 2 ? C.cyan : C.blue} emissive={i % 2 ? C.cyan : C.blue} emissiveIntensity={0.55} /></mesh>)}</>
}
function Gauge() {
  const S = useS(), r = useRef(), n = useRef()
  useFrame(() => { r.current.rotation.z = -S.t * 0.9; n.current.scale.setScalar(1 + Math.sin(S.t * 3) * 0.08) })
  return (
    <>
      <mesh><torusGeometry args={[0.42, 0.03, 12, 64]} /><meshBasicMaterial color={C.blue} transparent opacity={0.35} /></mesh>
      <mesh ref={r}><torusGeometry args={[0.42, 0.075, 16, 48, Math.PI * 1.4]} /><meshStandardMaterial color={C.cyan} emissive={C.cyan} emissiveIntensity={0.9} /></mesh>
      <mesh ref={n}><circleGeometry args={[0.16, 24]} /><meshBasicMaterial color="#ffffff" /></mesh>
      {[0, 1].map((i) => <mesh key={i} position={[0, -0.62 - i * 0.1, 0]}><planeGeometry args={[0.9 - i * 0.3, 0.05]} /><meshBasicMaterial color={i ? C.blue : C.silver} /></mesh>)}
    </>
  )
}
function Graph() {
  const S = useS(), dot = useRef()
  const { line, pos } = useMemo(() => { const pos = new Float32Array(28 * 3), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); return { pos, line: new THREE.Line(g, new THREE.LineBasicMaterial({ color: C.cyan })) } }, [])
  useFrame(() => {
    for (let i = 0; i < 28; i++) { pos[i * 3] = (i / 27 - 0.5) * 1.6; pos[i * 3 + 1] = 0.2 * Math.sin(i * 0.45 - S.t * 2) + 0.08 * Math.sin(i * 0.9 - S.t * 3); pos[i * 3 + 2] = 0 }
    line.geometry.attributes.position.needsUpdate = true; dot.current.position.set(pos[81], pos[82], 0.01)
  })
  return <><primitive object={line} /><mesh ref={dot}><circleGeometry args={[0.065, 16]} /><meshBasicMaterial color="#ffffff" /></mesh>{[0, 1, 2].map((i) => <mesh key={i} position={[-0.55 + i * 0.55, -0.32, 0]}><planeGeometry args={[0.4, 0.1]} /><meshBasicMaterial color={i === 1 ? C.cyan : C.blue} /></mesh>)}</>
}
function TaskCubes() {
  const S = useS(), refs = useRef([])
  useFrame(() => refs.current.forEach((m, i) => { const a = S.t * 0.25 + (i * Math.PI * 2) / 8; m.position.set(Math.cos(a) * 3.3, 0.5 + Math.sin(S.t + i) * 0.25, Math.sin(a) * 3.3); m.rotation.x = S.t * 0.6 + i; m.rotation.y = S.t * 0.8 }))
  return <>{Array.from({ length: 8 }, (_, i) => <mesh key={i} ref={(m) => (refs.current[i] = m)}><boxGeometry args={[0.22, 0.22, 0.22]} /><meshBasicMaterial color={i % 2 ? C.cyan : C.blue} wireframe /></mesh>)}</>
}
const P1 = [-2.9, 0.9, -0.9], P2 = [2.9, 0.9, -0.9], P3 = [0, 2.2, -1.7]

export function BpoVisual() {
  return (
    <Viz label="3D operations engine: a processing tower, gears, moving packages and live dashboards">
      <Sparkles count={70} scale={[9, 5, 7]} size={3} speed={0.4} color={C.cyan} />
      <Platform />
      <Tower />
      <Gear pos={[-1.95, -0.5, 0.55]} r={0.62} dir={1} />
      <Gear pos={[1.95, -0.5, 0.55]} r={0.5} teeth={10} dir={-1} color="#0d6ee8" />
      <Conveyor />
      <Panel pos={P1} rot={[0, 0.5, 0]} w={1.6} h={1.6}><Gauge /></Panel>
      <Panel pos={P2} rot={[0, -0.5, 0]} w={1.9} h={1.4}><Bars /></Panel>
      <Panel pos={P3} w={1.9} h={1.1}><Graph /></Panel>
      <Stream a={P1} b={TOP} phase={0.1} packets={3} />
      <Stream a={P2} b={TOP} phase={0.5} packets={3} />
      <Stream a={P3} b={TOP} phase={0.8} packets={2} lift={0.2} />
      <Spin speed={0.3} tilt={[1.2, 0, 0.2]}><mesh position={[0, 0, 0]}><torusGeometry args={[1.6, 0.012, 8, 96]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.7} /></mesh></Spin>
      <TaskCubes />
    </Viz>
  )
}
