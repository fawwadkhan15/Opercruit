import { Suspense, useCallback, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { LOGO_W, LOGO_H, PIECES } from '../lib/logoPieces'
import { gsap } from '../lib/motion'

const ease = (t) => 1 - Math.pow(1 - t, 3)
const AR = LOGO_W / LOGO_H            // official logo aspect ratio (public/logo.png)
const W = 4.2, H = W / AR

const clamp = (x) => Math.min(1, Math.max(0, x))
const backOut = (t) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) }
const SC = W / LOGO_W
const TINTS = ['#0a1c40', '#12306b', '#1b4a95']

// One character of the official logo (cropped from logo.png, pixels untouched). It stands up from below,
// flips into place and settles. Three dark copies sit behind it to give the character real thickness.
function Piece({ p, tex, prog, i }) {
  const g = useRef(), mats = useRef([])
  const w = p.w * SC, h = p.h * SC
  const x = (p.x + p.w / 2) * SC - W / 2, y = H / 2 - (p.y + p.h / 2) * SC
  const start = 0.1 + i * 0.038, dur = 0.26
  useFrame(() => {
    const raw = clamp((prog.current.v - start) / dur), k = backOut(raw), mark = p.kind === 'mark'
    g.current.position.set(x, y - (1 - k) * 2.1, 0.17 + Math.max(0, 1 - k) * 0.9)
    g.current.rotation.set(mark ? 0 : -(1 - k) * 1.3, mark ? (1 - k) * Math.PI * 2 : 0, 0)
    g.current.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * Math.min(1, k)))
    const o = clamp(raw * 2.5); mats.current.forEach((m) => m && (m.opacity = o))
  })
  return (
    <group ref={g} position={[x, y, 0.17]} scale={0.001}>
      {[...TINTS.keys()].map((j) => (
        <mesh key={j} position={[0, 0, -0.016 * (TINTS.length - j)]} renderOrder={1 + j}>
          <planeGeometry args={[w, h]} /><meshBasicMaterial ref={(m) => (mats.current[j] = m)} map={tex} color={TINTS[j]} transparent opacity={0} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
      <mesh renderOrder={6}><planeGeometry args={[w, h]} /><meshBasicMaterial ref={(m) => (mats.current[3] = m)} map={tex} transparent opacity={0} depthWrite={false} toneMapped={false} /></mesh>
    </group>
  )
}

// Solid, bold white block + the characters building the full official logo on it.
function LogoAssembly({ prog }) {
  const texs = useLoader(THREE.TextureLoader, PIECES.map((p) => '/logo-pieces/' + p.f))
  useMemo(() => texs.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8 }), [texs])
  const { size } = useThree()
  const root = useRef(), plate = useRef(), sheen = useRef(), glow = useRef(), l1 = useRef()
  const SW = W + 1.1, SH = H + 0.9
  const glowTex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, 'rgba(120,200,255,.55)'); g.addColorStop(0.5, 'rgba(22,119,255,.18)'); g.addColorStop(1, 'rgba(22,119,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c)
  }, [])
  const sheenTex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 8; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 64, 0)
    g.addColorStop(0, 'rgba(120,190,255,0)'); g.addColorStop(0.5, 'rgba(120,190,255,.55)'); g.addColorStop(1, 'rgba(120,190,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 8); return new THREE.CanvasTexture(c)
  }, [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, v = prog.current.v, pk = ease(clamp(v / 0.22))
    const fit = Math.min(1.1, (4.97 * (size.width / size.height) * 0.88) / (SW + 0.2))
    root.current.scale.setScalar(fit)
    root.current.rotation.y = Math.sin(t * 0.6) * 0.12 * pk; root.current.rotation.x = Math.sin(t * 0.45) * 0.04 * pk
    plate.current.scale.setScalar(0.8 + 0.2 * pk); plate.current.position.y = (1 - pk) * -0.6; plate.current.rotation.x = (1 - pk) * 0.9
    glow.current.material.opacity = 0.9 * pk
    const sh = (v - 0.86) / 0.14
    sheen.current.position.x = sh > 0 && sh < 1 ? -SW / 2 + sh * SW : 99; sheen.current.material.opacity = Math.sin(Math.PI * clamp(sh)) * 0.8
    l1.current.position.set(Math.cos(t * 0.8) * 4, 2 + Math.sin(t * 0.6), 4)
  })
  return (
    <group ref={root}>
      <pointLight ref={l1} intensity={30} color="#ffffff" />
      <mesh ref={glow} position={[0, 0, -0.5]} scale={[SW * 1.9, SH * 2.4, 1]}><planeGeometry /><meshBasicMaterial map={glowTex} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
      <group ref={plate}>
        <RoundedBox args={[SW + 0.12, SH + 0.12, 0.14]} radius={0.06} smoothness={5} position={[0, 0, -0.08]}><meshBasicMaterial color="#38D9FF" toneMapped={false} /></RoundedBox>
        <RoundedBox args={[SW, SH, 0.22]} radius={0.16} smoothness={5}><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.55} roughness={0.35} metalness={0} envMapIntensity={0.5} /></RoundedBox>
      </group>
      {PIECES.map((p, i) => <Piece key={p.f} p={p} tex={texs[i]} prog={prog} i={i} />)}
      <mesh ref={sheen} position={[99, 0, 0.45]} rotation={[0, 0, 0.3]}><planeGeometry args={[0.8, SH + 0.6]} /><meshBasicMaterial map={sheenTex} transparent opacity={0} blending={THREE.NormalBlending} depthWrite={false} toneMapped={false} /></mesh>
    </group>
  )
}

function World({ prog, lite }) {
  const beam = useRef(), parts = useRef()
  const pts = useMemo(() => { const n = lite ? 300 : 900, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([(Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 12 - 2], i * 3); return a }, [lite])
  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime
    beam.current.material.opacity = 0.3 * Math.min(1, prog.current.v * 2)
    parts.current.position.y = (t * 0.15) % 2 - 1
    camera.position.z = 6 - prog.current.cam * 6.5
  })
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 3, 4]} intensity={90} color="#38D9FF" />
      <pointLight position={[-4, -2, 3]} intensity={60} color="#1677FF" />
      <mesh ref={beam} position={[0, 2.5, -1]}><coneGeometry args={[2.2, 7, 32, 1, true]} /><meshBasicMaterial color="#38D9FF" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
      <group ref={parts}><points><bufferGeometry><bufferAttribute attach="attributes-position" count={pts.length / 3} array={pts} itemSize={3} /></bufferGeometry><pointsMaterial size={0.035} color="#38D9FF" transparent opacity={0.8} sizeAttenuation depthWrite={false} /></points></group>
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={4} color="#dff1ff" position={[0, 5, 4]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={3} color="#38D9FF" position={[-6, 0, 3]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={3} color="#1677FF" position={[6, 0, 3]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
      </Environment>
      <Suspense fallback={null}><LogoAssembly prog={prog} /></Suspense>
      {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[0, 0, -2 - i * 2.2]}><torusGeometry args={[2.8 + i * 0.2, 0.022, 8, 64]} /><meshBasicMaterial color="#1677FF" transparent opacity={Math.max(0, 1 - i * 0.14)} /></mesh>)}
    </>
  )
}

export default function Intro({ onDone, lite }) {
  const prog = useRef({ v: 0, cam: 0 })
  const root = useRef(), tl = useRef()
  const finish = useCallback(() => { sessionStorage.setItem('opercruit-intro', '1'); onDone() }, [onDone])
  useEffect(() => {
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ onComplete: finish })
        .to(prog.current, { v: 1, duration: 3.8, ease: 'none' })
        .from('.intro-sub', { opacity: 0, y: 12, duration: 0.6 }, 3.3)
        .to(prog.current, { cam: 1, duration: 1.4, ease: 'power3.in' }, 5)
        .to(root.current, { opacity: 0, duration: 0.8 }, 5.7)
    }, root)
    return () => ctx.revert()
  }, [finish])
  const skip = () => { tl.current && tl.current.kill(); gsap.to(root.current, { opacity: 0, duration: 0.4, onComplete: finish }) }
  return (
    <div className="intro" ref={root} role="dialog" aria-label="Opercruit Global introduction">
      <Canvas flat dpr={lite ? 1 : [1, 1.75]} camera={{ position: [0, 0, 6], fov: 45 }}><World prog={prog} lite={lite} /></Canvas>
      <div className="intro-text"><div className="intro-sub">Global Talent. Shared Growth.</div></div>
      <button className="skip" onClick={skip}>Skip intro</button>
    </div>
  )
}
