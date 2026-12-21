import React, { useState, useMemo, useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine, LineChart, Line
} from 'recharts'
import {
  Activity, Flame, Gauge, Wind, Droplet, Sliders, FileText, Box,
  Play, Pause, AlertTriangle, CheckCircle2, Cpu, Server, Layers
} from 'lucide-react'
import { FEA_PALETTE, ANALYSIS_MODES, sampleFEAColor, generatePipeProfile } from './cadData'
import { AcceleratorBoardModel } from '../BoltAccelerator3D'
import { ControlCenterDataCenterScene } from '../ControlCenter'

// ─── Helper: Compute normalized contour value [0..1] for any pipe station u ∈ [0..1] ───
function evaluatePipeValue(u, analysisMode, pressureMult, heatLoadKw, branchBias = 0) {
  let raw = u
  if (analysisMode === 'stress_ratio' || analysisMode === 'von_mises') {
    raw = 0.08 + 0.88 * Math.pow(u, 1.35) + branchBias * 0.14
    raw *= 0.86 + (pressureMult - 1.0) * 0.35 + (heatLoadKw - 320) / 2400
  } else if (analysisMode === 'fluid_velocity') {
    raw = 0.18 + 0.75 * Math.sin(Math.min(1, u) * Math.PI * 0.88) + branchBias * 0.2
    raw *= 0.9 + (pressureMult - 1.0) * 0.25
  } else if (analysisMode === 'thermal') {
    raw = 0.05 + 0.92 / (1 + Math.exp(-(u - 0.45) * 7)) + branchBias * 0.08
    raw *= 0.75 + (heatLoadKw / 320) * 0.25
  } else if (analysisMode === 'pressure') {
    raw = (1.0 - u * 0.85) * (0.9 + (pressureMult - 1.0) * 0.3) - branchBias * 0.08
  }
  return Math.max(0.02, Math.min(1.0, raw))
}

// ─── Floating Red ANSYS "Max" Callout Tag ───
function MaxFlag({ position, text }) {
  return (
    <Html position={position} center zIndexRange={[10, 0]}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
      }}>
        <div style={{
          background: '#dc2626',
          color: '#fff',
          fontWeight: 700,
          fontSize: '10px',
          fontFamily: 'Inter, system-ui, sans-serif',
          padding: '2px 7px 2px 6px',
          borderRadius: '2px 0 0 2px',
          whiteSpace: 'nowrap',
          letterSpacing: '0.02em',
        }}>
          {text}
        </div>
        <div style={{
          width: 0,
          height: 0,
          borderTop: '8px solid transparent',
          borderBottom: '8px solid transparent',
          borderLeft: '8px solid #dc2626',
        }} />
      </div>
    </Html>
  )
}

// ─── Animated Coolant Flow Particles along a CatmullRomCurve3 ───
function FlowParticles({ curve, count = 16, speed = 0.22, color = '#ffffff', size = 0.06, active = true }) {
  const groupRef = useRef()
  const initialOffsets = useMemo(
    () => Array.from({ length: count }, (_, i) => i / count),
    [count]
  )

  useFrame(({ clock }) => {
    if (!active || !groupRef.current) return
    const elapsed = clock.elapsedTime * speed
    groupRef.current.children.forEach((mesh, i) => {
      const t = (initialOffsets[i] + elapsed) % 1
      const p = curve.getPointAt(t)
      mesh.position.copy(p)
    })
  })

  if (!active) return null
  return (
    <group ref={groupRef}>
      {initialOffsets.map((t, i) => {
        const pt = curve.getPointAt(t)
        return (
          <mesh key={i} position={[pt.x, pt.y, pt.z]}>
            <sphereGeometry args={[size, 8, 8]} />
            <meshBasicMaterial color={color} />
          </mesh>
        )
      })}
    </group>
  )
}

// ─── Discretized FEA Colored Pipe Segments along a Curve ───
function FEAColoredPipe({
  points,
  radius = 0.08,
  segments = 32,
  analysisMode,
  pressureMult,
  heatLoadKw,
  branchBias = 0,
  discrete = true,
  reverseGradient = false,
  showParticles = false,
  animate = true,
  onSegmentClick,
  segmentPrefix = 'PIPE',
}) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))),
    [points]
  )

  const pieces = useMemo(() => {
    const arr = []
    for (let i = 0; i < segments; i++) {
      const t0 = i / segments
      const t1 = (i + 1) / segments
      const p0 = curve.getPointAt(t0)
      const p1 = curve.getPointAt(t1)
      const mid = new THREE.Vector3().addVectors(p0, p1).multiplyScalar(0.5)
      const dir = new THREE.Vector3().subVectors(p1, p0)
      const len = dir.length()
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        dir.clone().normalize()
      )
      const u = reverseGradient ? 1 - (t0 + t1) / 2 : (t0 + t1) / 2
      const valNorm = evaluatePipeValue(u, analysisMode, pressureMult, heatLoadKw, branchBias)
      const color = sampleFEAColor(valNorm, discrete)
      arr.push({ idx: i, mid, quat, len: len * 1.08, color, valNorm, u })
    }
    return arr
  }, [curve, segments, analysisMode, pressureMult, heatLoadKw, branchBias, discrete, reverseGradient])

  return (
    <group>
      {pieces.map(seg => (
        <mesh
          key={seg.idx}
          position={seg.mid}
          quaternion={seg.quat}
          onClick={e => {
            e.stopPropagation()
            onSegmentClick?.({
              nodeId: `${segmentPrefix}-${seg.idx + 1}`,
              u: seg.u,
              valNorm: seg.valNorm,
              color: seg.color,
            })
          }}
        >
          <cylinderGeometry args={[radius, radius, seg.len, 10]} />
          <meshStandardMaterial color={seg.color} roughness={0.35} metalness={0.2} />
        </mesh>
      ))}
      {showParticles && (
        <FlowParticles
          curve={curve}
          count={14}
          speed={0.18 + pressureMult * 0.08}
          color="#ffffff"
          size={radius * 0.55}
          active={animate}
        />
      )}
    </group>
  )
}

// ─── LEFT: Classic ANSYS Meshed Floor + Vertical Riser Pipe ───
function RiserFEAMeshScene({ analysisMode, pressureMult, heatLoadKw, showMesh, showParticles, animate, onSegmentClick }) {
  const riserPoints = useMemo(() => [
    [-3.2, 0.06, 0.0],
    [-1.4, 0.06, 0.0],
    [-0.1, 0.06, 0.0],
    [0.65, 0.25, 0.0],
    [1.15, 0.95, 0.0],
    [1.45, 2.05, 0.0],
    [1.62, 3.25, 0.0],
    [1.70, 4.35, 0.0],
  ], [])

  return (
    <group position={[-0.2, -1.65, 0]}>
      <mesh position={[-0.1, 0, 0]}>
        <boxGeometry args={[6.8, 0.06, 2.8]} />
        <meshStandardMaterial color="#000ca8" roughness={0.75} metalness={0.1} />
      </mesh>
      {showMesh && (
        <mesh position={[-0.1, 0.036, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[6.8, 2.8, 26, 12]} />
          <meshBasicMaterial color="#0ea5e9" wireframe transparent opacity={0.36} />
        </mesh>
      )}
      <mesh position={[-2.25, 0.11, 0.32]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      <FEAColoredPipe
        points={riserPoints}
        radius={0.075}
        segments={40}
        analysisMode={analysisMode}
        pressureMult={pressureMult}
        heatLoadKw={heatLoadKw}
        discrete={true}
        showParticles={showParticles}
        animate={animate}
        onSegmentClick={onSegmentClick}
        segmentPrefix="RISER-EL"
      />
    </group>
  )
}

// ─── Coolant Microchannel Loop Overlay on the Real BOLT-1420 GPU Card ───
function GPUCardFluidOverlay({ analysisMode, pressureMult, heatLoadKw, showParticles, animate, onSegmentClick, maxLabel }) {
  // Serpentine direct-to-chip coolant supply/return path passing over the exact BOLT-1420 die
  const loopPath = useMemo(() => [
    [-2.8, 0.55, 1.35],
    [-1.4, 0.55, 1.15],
    [-0.5, 0.62, 0.6],
    [0.0, 0.68, 0.0],
    [0.45, 0.64, -0.5],
    [1.15, 0.56, -0.95],
    [2.55, 0.52, -1.15],
  ], [])

  const secondaryBranch = useMemo(() => [
    [-2.6, 0.55, -0.95],
    [-0.85, 0.6, -0.6],
    [0.0, 0.68, 0.0],
    [0.9, 0.6, 0.72],
    [2.5, 0.52, 1.1],
  ], [])

  return (
    <group rotation={[-0.32, 0.46, 0.12]}>
      <FEAColoredPipe
        points={loopPath}
        radius={0.09}
        segments={28}
        analysisMode={analysisMode}
        pressureMult={pressureMult}
        heatLoadKw={heatLoadKw}
        discrete={true}
        showParticles={showParticles}
        animate={animate}
        onSegmentClick={onSegmentClick}
        segmentPrefix="GPU-LOOP-A"
      />
      <FEAColoredPipe
        points={secondaryBranch}
        radius={0.07}
        segments={22}
        analysisMode={analysisMode}
        pressureMult={pressureMult}
        heatLoadKw={heatLoadKw}
        branchBias={0.14}
        discrete={true}
        showParticles={showParticles}
        animate={animate}
        onSegmentClick={onSegmentClick}
        segmentPrefix="GPU-LOOP-B"
      />
      {/* Translucent stress halo ring around the BOLT-1420 die hotspot */}
      <mesh position={[0, 0.7, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.35, 1.05, 32]} />
        <meshBasicMaterial
          color={sampleFEAColor(evaluatePipeValue(0.88, analysisMode, pressureMult, heatLoadKw), true)}
          transparent
          opacity={0.34}
          side={THREE.DoubleSide}
        />
      </mesh>
      <MaxFlag position={[0.15, 1.18, 0.0]} text={maxLabel} />
    </group>
  )
}

// ─── Coolant Riser & Stress Contour Overlay on the Real Control Center Data Center ───
function DCFluidStressOverlay({ analysisMode, pressureMult, heatLoadKw, showParticles, animate, onSegmentClick, maxLabel }) {
  // Primary chilled water loop curving from right chiller plant across GPU hall racks
  const mainLoop = useMemo(() => [
    [13.8, 0.9, 0],
    [12.0, 2.8, 0],
    [10.2, 5.4, 0],
    [4.0, 5.4, -0.5],
    [-1.5, 5.4, -0.5],
    [-3.0, 4.2, 0.0],
    [-4.5, 2.2, 0.0],
    [-4.5, 1.2, -3.6],
  ], [])

  const returnLoop = useMemo(() => [
    [-4.5, 1.2, 3.6],
    [-3.0, 3.8, 2.0],
    [-1.5, 5.9, 1.2],
    [6.0, 5.9, 1.2],
    [12.0, 5.9, 1.2],
    [14.0, 3.8, 0.5],
  ], [])

  return (
    <group>
      <FEAColoredPipe
        points={mainLoop}
        radius={0.22}
        segments={36}
        analysisMode={analysisMode}
        pressureMult={pressureMult}
        heatLoadKw={heatLoadKw}
        discrete={true}
        showParticles={showParticles}
        animate={animate}
        onSegmentClick={onSegmentClick}
        segmentPrefix="DC-SUP"
      />
      <FEAColoredPipe
        points={returnLoop}
        radius={0.20}
        segments={32}
        analysisMode={analysisMode}
        pressureMult={pressureMult}
        heatLoadKw={heatLoadKw}
        branchBias={0.18}
        discrete={true}
        reverseGradient={analysisMode === 'pressure'}
        showParticles={showParticles}
        animate={animate}
        onSegmentClick={onSegmentClick}
        segmentPrefix="DC-RET"
      />
      <MaxFlag position={[-3.0, 4.85, 0.0]} text={maxLabel} />
    </group>
  )
}

export default function FluidStressView({ activePart, onOpenDiagram, onOpenCAD }) {
  const [analysisMode, setAnalysisMode] = useState('stress_ratio')
  const [sceneFocus, setSceneFocus] = useState('both') // 'both' | 'dc' | 'gpu'
  const [pressureMult, setPressureMult] = useState(1.0)
  const [heatLoadKw, setHeatLoadKw] = useState(320)
  const [gpuExplode, setGpuExplode] = useState(0)
  const [gpuSelectedPart, setGpuSelectedPart] = useState('asic')
  const [dcSelectedRack, setDcSelectedRack] = useState(null)
  const [showMesh, setShowMesh] = useState(true)
  const [showParticles, setShowParticles] = useState(true)
  const [showOverlayPipes, setShowOverlayPipes] = useState(true)
  const [showShell, setShowShell] = useState(false) // Cutaway by default to see inside like Image 1/2
  const [animate, setAnimate] = useState(true)
  const [selectedNode, setSelectedNode] = useState(null)

  const mode = ANALYSIS_MODES[analysisMode]

  const scaledMin = useMemo(() => {
    const f = analysisMode === 'pressure' ? pressureMult : analysisMode === 'thermal' ? (0.94 + heatLoadKw / 5200) : (0.92 + pressureMult * 0.08)
    return mode.min * f
  }, [mode, analysisMode, pressureMult, heatLoadKw])

  const scaledMax = useMemo(() => {
    const f = analysisMode === 'pressure' ? pressureMult : analysisMode === 'thermal' ? (0.78 + heatLoadKw / 1450) : (0.85 + pressureMult * 0.15)
    return Math.min(mode.scaleMax * 0.99, mode.max * f)
  }, [mode, analysisMode, pressureMult, heatLoadKw])

  const maxFlagText = `Max (${scaledMax.toFixed(mode.decimals)}${mode.unit})`

  const legendTicks = useMemo(() => {
    const steps = 11
    return Array.from({ length: steps + 1 }, (_, k) => {
      const i = steps - k
      return Number((scaledMin + (mode.scaleMax - scaledMin) * (i / steps)).toFixed(mode.decimals))
    })
  }, [scaledMin, mode])

  const profileData = useMemo(
    () => generatePipeProfile(activePart, analysisMode, pressureMult, heatLoadKw),
    [activePart, analysisMode, pressureMult, heatLoadKw]
  )

  const safetyFactor = useMemo(() => {
    return Math.max(1.05, activePart.stress.safetyFactor / (0.85 + pressureMult * 0.15))
  }, [activePart, pressureMult])

  const timestamp = useMemo(() => {
    return new Date().toLocaleString('en-US', {
      month: 'numeric', day: 'numeric', year: 'numeric',
      hour: 'numeric', minute: '2-digit', hour12: true,
    })
  }, [])

  const gpuViewMode = showMesh && (analysisMode === 'stress_ratio' || analysisMode === 'von_mises')
    ? 'thermal'
    : analysisMode === 'thermal'
    ? 'thermal'
    : showMesh
    ? 'normal'
    : 'normal'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* ─── TOP ANALYSIS & MODEL SELECTOR BAR ─── */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.65rem',
        padding: '0.75rem 1rem',
        background: 'var(--card-bg)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
      }}>
        {/* Model Source Switcher: Real Control Center DC + Real 3D Accelerator GPU */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', marginRight: '0.15rem' }}>
            MODEL:
          </span>
          {[
            { id: 'both', label: 'GPU Card + Data Center', icon: Layers },
            { id: 'dc', label: 'Data Center (Control Center)', icon: Server },
            { id: 'gpu', label: 'GPU Card (BOLT-1420)', icon: Cpu },
          ].map(opt => {
            const Icon = opt.icon
            const active = sceneFocus === opt.id
            return (
              <button
                key={opt.id}
                onClick={() => setSceneFocus(opt.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.35rem',
                  padding: '0.38rem 0.68rem',
                  borderRadius: '6px',
                  border: active ? '1px solid #0284c7' : '1px solid var(--border)',
                  background: active ? 'rgba(2, 132, 199, 0.14)' : 'var(--gray)',
                  color: active ? '#0284c7' : 'var(--text-secondary)',
                  fontSize: '0.73rem',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                }}
              >
                <Icon size={13} />
                {opt.label}
              </button>
            )
          })}
        </div>

        {/* Analysis Mode Pill Switcher */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
          {Object.values(ANALYSIS_MODES).map(m => {
            const active = analysisMode === m.id
            const Icon = m.id === 'stress_ratio' ? Activity
              : m.id === 'von_mises' ? Gauge
              : m.id === 'fluid_velocity' ? Wind
              : m.id === 'thermal' ? Flame
              : Droplet
            return (
              <button
                key={m.id}
                onClick={() => setAnalysisMode(m.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.35rem',
                  padding: '0.36rem 0.62rem',
                  borderRadius: '6px',
                  border: active ? '1px solid var(--accent)' : '1px solid var(--border)',
                  background: active ? 'var(--accent-dim)' : 'var(--gray)',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  fontSize: '0.72rem',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                }}
              >
                <Icon size={12} />
                {m.shortLabel}
              </button>
            )
          })}
        </div>
      </div>

      {/* ─── SECONDARY SLIDERS & OVERLAY TOGGLES ─── */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.8rem',
        padding: '0.55rem 0.9rem',
        background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px',
        fontSize: '0.72rem', color: 'var(--text-secondary)',
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.1rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Sliders size={12} />
            <span>Load: <strong style={{ color: 'var(--text-primary)' }}>{(pressureMult * 100).toFixed(0)}%</strong></span>
            <input type="range" min="0.7" max="1.35" step="0.05" value={pressureMult}
              onChange={e => setPressureMult(parseFloat(e.target.value))}
              style={{ width: '74px', accentColor: 'var(--accent)' }} />
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Flame size={12} />
            <span>IT Load: <strong style={{ color: 'var(--text-primary)' }}>{heatLoadKw} kW</strong></span>
            <input type="range" min="140" max="500" step="20" value={heatLoadKw}
              onChange={e => setHeatLoadKw(parseInt(e.target.value))}
              style={{ width: '74px', accentColor: 'var(--accent)' }} />
          </label>
          {sceneFocus !== 'dc' && (
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Cpu size={12} />
              <span>GPU Explode: <strong style={{ color: 'var(--text-primary)' }}>{Math.round(gpuExplode * 100)}%</strong></span>
              <input type="range" min="0" max="1" step="0.05" value={gpuExplode}
                onChange={e => setGpuExplode(parseFloat(e.target.value))}
                style={{ width: '70px', accentColor: '#0284c7' }} />
            </label>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          <button onClick={() => setShowOverlayPipes(p => !p)} style={toggleBtn(showOverlayPipes)}>
            Stress/Fluid Pipes
          </button>
          <button onClick={() => setShowMesh(p => !p)} style={toggleBtn(showMesh)}>
            Thermal / FEA Field
          </button>
          <button onClick={() => setShowShell(p => !p)} style={toggleBtn(showShell)}>
            Room Walls
          </button>
          <button
            onClick={() => { setShowParticles(p => !p); if (!showParticles) setAnimate(true) }}
            style={{ ...toggleBtn(showParticles), display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            {animate ? <Pause size={11} /> : <Play size={11} />} Flow Particles
          </button>
        </div>
      </div>

      {/* ─── MAIN ANSYS SPLIT LAYOUT (EXACT REAL MODELS FROM TABS + LEGEND) ─── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(300px, 1.05fr) 205px minmax(340px, 1.25fr)',
        background: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(15, 23, 42, 0.08)',
        minHeight: '500px',
      }}>
        {/* ── LEFT VIEWPORT (Blue Gradient Background) ── */}
        <div style={{
          position: 'relative',
          background: 'linear-gradient(180deg, #6d94dc 0%, #9ab7e8 48%, #dce6f7 100%)',
          borderRight: '1px solid #e2e8f0',
          minHeight: '500px',
        }}>
          <div style={{
            position: 'absolute', top: '10px', left: '12px', zIndex: 5,
            background: 'rgba(255,255,255,0.88)', color: '#0f172a',
            padding: '3px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 700,
          }}>
            {sceneFocus === 'dc'
              ? `ANSYS FEA MESH • ${activePart.shortName.toUpperCase()}`
              : sceneFocus === 'gpu'
              ? 'BOLT-1420 GPU • WIREFRAME / FEA MESH'
              : 'BOLT-1420 GPU CARD (FROM 3D ACCELERATOR TAB)'}
          </div>
          <div style={{
            position: 'absolute', bottom: '8px', left: '10px', zIndex: 5,
            fontSize: '9px', color: '#1e293b', fontWeight: 600, opacity: 0.85,
            background: 'rgba(255,255,255,0.55)', padding: '2px 6px', borderRadius: '3px',
          }}>
            {sceneFocus === 'dc'
              ? 'Drag to orbit • Scroll to zoom • Click pipe element'
              : `Selected: ${gpuSelectedPart.toUpperCase()} • Drag to orbit • Click GPU part`}
          </div>

          <Suspense fallback={<div style={{ padding: '2rem', color: '#1e3a8a', fontSize: '12px' }}>Loading 3D Model...</div>}>
            <Canvas
              camera={sceneFocus === 'dc' ? { position: [-0.2, 2.6, 8.8], fov: 36 } : { position: [0.4, 3.2, 7.6], fov: 38 }}
              dpr={[1, 1.5]}
            >
              <ambientLight intensity={0.85} />
              <directionalLight position={[6, 10, 6]} intensity={1.0} />
              <directionalLight position={[-6, 4, -5]} intensity={0.5} />

              {sceneFocus === 'dc' ? (
                <RiserFEAMeshScene
                  analysisMode={analysisMode}
                  pressureMult={pressureMult}
                  heatLoadKw={heatLoadKw}
                  showMesh={showMesh}
                  showParticles={showParticles}
                  animate={animate}
                  onSegmentClick={setSelectedNode}
                />
              ) : (
                <group scale={0.92}>
                  <AcceleratorBoardModel
                    exploded={gpuExplode}
                    viewMode={sceneFocus === 'gpu' ? 'wireframe' : gpuViewMode}
                    selectedPart={gpuSelectedPart}
                    onSelect={setGpuSelectedPart}
                    activeSignalFlow={animate}
                  />
                  {showOverlayPipes && (
                    <GPUCardFluidOverlay
                      analysisMode={analysisMode}
                      pressureMult={pressureMult}
                      heatLoadKw={heatLoadKw}
                      showParticles={showParticles}
                      animate={animate}
                      onSegmentClick={setSelectedNode}
                      maxLabel={maxFlagText}
                    />
                  )}
                </group>
              )}

              <OrbitControls enablePan={true} minDistance={2.5} maxDistance={16} />
            </Canvas>
          </Suspense>
        </div>

        {/* ── CENTER: Exact Vertical Discrete ANSYS Contour Legend Bar ── */}
        <div style={{
          background: '#ffffff',
          color: '#0f172a',
          padding: '18px 14px 14px 14px',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: 'Arial, Helvetica, sans-serif',
          borderRight: '1px solid #f1f5f9',
        }}>
          <div style={{ fontSize: '10px', fontWeight: 700, lineHeight: 1.32, color: '#0f172a', marginBottom: '2px' }}>
            {mode.headerPrefix}
          </div>
          <div style={{ fontSize: '9.5px', lineHeight: 1.32, color: '#1e293b' }}>
            <div>{mode.label}</div>
            <div>Expression: {mode.expression}</div>
            <div>Time: {mode.time}</div>
            <div style={{ color: '#475569' }}>{timestamp}</div>
          </div>

          <div style={{ display: 'flex', flex: 1, marginTop: '14px', alignItems: 'stretch', minHeight: '320px' }}>
            <div style={{
              width: '22px',
              display: 'flex',
              flexDirection: 'column',
              border: '1px solid #1e293b',
              flexShrink: 0,
            }}>
              {[...FEA_PALETTE].reverse().map((hex, idx) => (
                <div key={idx} style={{
                  flex: 1,
                  background: hex,
                  borderBottom: idx < FEA_PALETTE.length - 1 ? '1px solid rgba(0,0,0,0.28)' : 'none',
                }} />
              ))}
            </div>

            <div style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              paddingLeft: '7px',
              fontSize: '9.5px',
              fontWeight: 600,
              color: '#0f172a',
              fontVariantNumeric: 'tabular-nums',
            }}>
              {legendTicks.map((val, idx) => {
                const isFirst = idx === 0
                const isLast = idx === legendTicks.length - 1
                const isMaxBand = idx === 2
                return (
                  <div key={idx} style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    fontWeight: (isLast || isMaxBand) ? 800 : 500,
                    color: isLast ? '#000080' : isMaxBand ? '#b91c1c' : '#1e293b',
                  }}>
                    <span style={{ display: 'inline-block', width: '5px', height: '1px', background: '#0f172a' }} />
                    <span>
                      {isMaxBand
                        ? `${scaledMax.toFixed(mode.decimals)} Max`
                        : isLast
                        ? `${scaledMin.toFixed(mode.decimals)} Min`
                        : isFirst
                        ? `${mode.scaleMax.toFixed(mode.decimals === 4 ? 0 : mode.decimals)}`
                        : val}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={{
            marginTop: '10px',
            padding: '5px 7px',
            borderRadius: '4px',
            background: safetyFactor >= 1.5 ? '#ecfdf5' : '#fef2f2',
            border: `1px solid ${safetyFactor >= 1.5 ? '#a7f3d0' : '#fecaca'}`,
            display: 'flex', alignItems: 'center', gap: '5px',
            fontSize: '9.5px', fontWeight: 700,
            color: safetyFactor >= 1.5 ? '#065f46' : '#991b1b',
          }}>
            {safetyFactor >= 1.5 ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
            <span>{safetyFactor >= 1.5 ? 'CODE PASS' : 'CHECK MARGIN'} • SF {safetyFactor.toFixed(2)}×</span>
          </div>
        </div>

        {/* ── RIGHT VIEWPORT (White Cutaway Background — REAL Control Center Data Center OR Real GPU Card) ── */}
        <div style={{ position: 'relative', background: '#ffffff', minHeight: '500px' }}>
          <div style={{
            position: 'absolute', top: '10px', right: '12px', zIndex: 5,
            display: 'flex', gap: '6px',
          }}>
            <button
              onClick={onOpenCAD}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                padding: '4px 8px', fontSize: '10px', fontWeight: 700,
                background: '#f8fafc', color: '#0f172a', border: '1px solid #cbd5e1',
                borderRadius: '4px', cursor: 'pointer',
              }}
            >
              <Box size={11} /> 3D CAD Structure
            </button>
            <button
              onClick={onOpenDiagram}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                padding: '4px 8px', fontSize: '10px', fontWeight: 700,
                background: '#0f172a', color: '#ffffff', border: '1px solid #0f172a',
                borderRadius: '4px', cursor: 'pointer',
              }}
            >
              <FileText size={11} /> Diagram Sheet
            </button>
          </div>
          <div style={{
            position: 'absolute', top: '10px', left: '12px', zIndex: 5,
            fontSize: '10px', fontWeight: 700, color: '#334155',
            background: 'rgba(248,250,252,0.92)', padding: '3px 8px', borderRadius: '4px', border: '1px solid #e2e8f0',
          }}>
            {sceneFocus === 'gpu'
              ? 'BOLT-1420 GPU • FLUID & THERMAL CUTAWAY'
              : 'CONTROL CENTER DATA CENTER • LIVE FLUID & STRESS'}
          </div>

          <Suspense fallback={<div style={{ padding: '2rem', color: '#334155', fontSize: '12px' }}>Loading Data Center Model...</div>}>
            <Canvas
              camera={sceneFocus === 'gpu' ? { position: [0.6, 3.2, 7.6], fov: 38 } : { position: [16, 13, 24], fov: 38 }}
              dpr={[1, 1.5]}
            >
              <color attach="background" args={['#f4f7fb']} />
              <ambientLight intensity={0.85} />
              <directionalLight position={[14, 16, 10]} intensity={1.0} />
              <directionalLight position={[-12, 8, -8]} intensity={0.5} />

              {sceneFocus === 'gpu' ? (
                <group scale={0.95}>
                  <AcceleratorBoardModel
                    exploded={gpuExplode}
                    viewMode={showMesh ? 'thermal' : 'normal'}
                    selectedPart={gpuSelectedPart}
                    onSelect={setGpuSelectedPart}
                    activeSignalFlow={animate}
                  />
                  {showOverlayPipes && (
                    <GPUCardFluidOverlay
                      analysisMode={analysisMode}
                      pressureMult={pressureMult}
                      heatLoadKw={heatLoadKw}
                      showParticles={showParticles}
                      animate={animate}
                      onSegmentClick={setSelectedNode}
                      maxLabel={maxFlagText}
                    />
                  )}
                </group>
              ) : (
                <group>
                  <ControlCenterDataCenterScene
                    isDarkMode={false}
                    showThermal={showMesh}
                    showPipelines={true}
                    showShell={showShell}
                    showCeiling={false}
                    heatScale={(heatLoadKw / 320) * (0.85 + pressureMult * 0.15)}
                    stressMode={pressureMult > 1.08 || heatLoadKw > 380}
                    selectedRack={dcSelectedRack}
                    onSelectRack={rack => setDcSelectedRack(rack.id === dcSelectedRack ? null : rack.id)}
                  />
                  {showOverlayPipes && (
                    <DCFluidStressOverlay
                      analysisMode={analysisMode}
                      pressureMult={pressureMult}
                      heatLoadKw={heatLoadKw}
                      showParticles={showParticles}
                      animate={animate}
                      onSegmentClick={setSelectedNode}
                      maxLabel={maxFlagText}
                    />
                  )}
                </group>
              )}

              <OrbitControls makeDefault enablePan={true} minDistance={2.5} maxDistance={48} target={[0, sceneFocus === 'gpu' ? 0 : 2, 0]} />
            </Canvas>
          </Suspense>

          {/* Clicked Node Probe Readout */}
          {(selectedNode || dcSelectedRack) && (
            <div style={{
              position: 'absolute', bottom: '12px', left: '12px', right: '12px', zIndex: 6,
              background: 'rgba(15, 23, 42, 0.92)', color: '#f8fafc',
              borderRadius: '6px', padding: '8px 12px',
              display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px',
              fontSize: '11px',
            }}>
              {selectedNode ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: selectedNode.color, border: '1px solid #fff' }} />
                    <strong>Node {selectedNode.nodeId}</strong>
                    <span style={{ color: '#94a3b8' }}>Station {(selectedNode.u * 100).toFixed(0)}%</span>
                  </div>
                  <div style={{ display: 'flex', gap: '14px', fontVariantNumeric: 'tabular-nums' }}>
                    <span>{mode.shortLabel}: <strong>{(scaledMin + (scaledMax - scaledMin) * selectedNode.valNorm).toFixed(mode.decimals)} {mode.unit}</strong></span>
                    <span>ΔP: <strong>{(activePart.fluid.deltaPBar * pressureMult).toFixed(2)} bar</strong></span>
                    <span>Temp: <strong>{(18.2 + selectedNode.valNorm * 28.5 * (heatLoadKw / 320)).toFixed(1)} °C</strong></span>
                  </div>
                </>
              ) : (
                <div>
                  <strong>Selected Rack: {dcSelectedRack}</strong> • Live IT Load: <strong>{heatLoadKw} kW</strong> • Stress Ratio: <strong>{(activePart.stress.ratioMax * (0.85 + pressureMult * 0.15)).toFixed(3)}</strong>
                </div>
              )}
              <button
                onClick={() => { setSelectedNode(null); setDcSelectedRack(null) }}
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '11px' }}
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ─── KPI SUMMARY METRICS STRIP ─── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '0.65rem',
      }}>
        {[
          { label: 'Peak Stress Ratio', value: `${(activePart.stress.ratioMax * (0.85 + pressureMult * 0.15)).toFixed(3)}`, sub: 'ASME B31.3 (< 1.0)', color: '#dc2626' },
          { label: 'Peak Von Mises', value: `${(activePart.stress.vonMisesMpa * (0.85 + pressureMult * 0.15)).toFixed(1)} MPa`, sub: `Yield: ${activePart.stress.yieldMpa} MPa`, color: '#ea580c' },
          { label: 'Safety Factor', value: `${safetyFactor.toFixed(2)}×`, sub: activePart.stress.maxLocation, color: '#059669' },
          { label: 'Coolant Flow Rate', value: `${(activePart.fluid.flowLpm * pressureMult).toFixed(1)} L/min`, sub: activePart.fluid.coolant, color: '#0284c7' },
          { label: 'Pressure Drop (ΔP)', value: `${(activePart.fluid.deltaPBar * pressureMult).toFixed(2)} bar`, sub: `Vel: ${(activePart.fluid.velocityMs * pressureMult).toFixed(2)} m/s`, color: '#2563eb' },
          { label: 'Reynolds Number', value: activePart.fluid.reynolds.toLocaleString(), sub: `HTC: ${activePart.fluid.htc.toLocaleString()} W/m²K`, color: '#7c3aed' },
          { label: 'FEA Mesh Density', value: `${(activePart.stress.elements / 1000).toFixed(1)}k elem`, sub: `${activePart.stress.nodes.toLocaleString()} nodes`, color: '#475569' },
        ].map((kpi, i) => (
          <div key={i} style={{
            padding: '0.7rem 0.85rem',
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderLeft: `3px solid ${kpi.color}`,
            borderRadius: '6px',
          }}>
            <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              {kpi.label}
            </div>
            <div style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.15rem', fontVariantNumeric: 'tabular-nums' }}>
              {kpi.value}
            </div>
            <div style={{ fontSize: '0.66rem', color: 'var(--text-secondary)', marginTop: '0.1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {kpi.sub}
            </div>
          </div>
        ))}
      </div>

      {/* ─── DUAL ENGINEERING PROFILE CHARTS ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '0.85rem' }}>
        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '0.9rem 1rem',
        }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            {mode.label} vs. Loop Station Distance
          </div>
          <div style={{ height: '190px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={profileData}>
                <defs>
                  <linearGradient id="feaAreaGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0044ff" stopOpacity={0.65} />
                    <stop offset="45%" stopColor="#00cc66" stopOpacity={0.55} />
                    <stop offset="80%" stopColor="#ffbb00" stopOpacity={0.65} />
                    <stop offset="100%" stopColor="#ee1100" stopOpacity={0.78} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="station" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} width={40} />
                <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border)', fontSize: '11px', borderRadius: '6px' }} />
                <ReferenceLine y={Number((mode.scaleMax * 0.92).toFixed(mode.decimals))} stroke="#dc2626" strokeDasharray="4 4" label={{ value: 'Allowable', fontSize: 9, fill: '#dc2626', position: 'insideTopRight' }} />
                <Area type="monotone" dataKey="value" stroke="#1d4ed8" strokeWidth={2} fill="url(#feaAreaGrad)" name={mode.shortLabel} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '0.9rem 1rem',
        }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            Coupled Thermal (°C) & Static Pressure (bar) Along Fluid Path
          </div>
          <div style={{ height: '190px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={profileData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="station" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <YAxis yAxisId="t" tick={{ fontSize: 10, fill: '#ea580c' }} width={38} />
                <YAxis yAxisId="p" orientation="right" tick={{ fontSize: 10, fill: '#0284c7' }} width={38} />
                <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border)', fontSize: '11px', borderRadius: '6px' }} />
                <Line yAxisId="t" type="monotone" dataKey="tempC" stroke="#ea580c" strokeWidth={2} dot={false} name="Coolant Temp (°C)" />
                <Line yAxisId="p" type="monotone" dataKey="pressureBar" stroke="#0284c7" strokeWidth={2} dot={false} name="Pressure (bar)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

function toggleBtn(active) {
  return {
    padding: '0.32rem 0.62rem',
    borderRadius: '5px',
    fontSize: '0.7rem',
    cursor: 'pointer',
    border: active ? '1px solid var(--accent)' : '1px solid var(--border)',
    background: active ? 'var(--accent-dim)' : 'var(--gray)',
    color: active ? 'var(--accent)' : 'var(--text-muted)',
    fontWeight: 600,
  }
}
