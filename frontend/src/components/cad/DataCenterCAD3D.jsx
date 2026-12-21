import React, { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Edges, Html } from '@react-three/drei'
import {
  Box, Eye, EyeOff, FileText, Activity, Layers, Sliders, RotateCcw, Maximize2
} from 'lucide-react'
import { CAD_PARTS } from './cadData'

// Helper: CAD material properties based on shading mode + selection state
function useCADMat(partId, baseColor, selectedId, shadingMode, opacity = 1) {
  const isSelected = selectedId === partId
  const hasSelection = Boolean(selectedId)
  const isXray = shadingMode === 'xray'
  const isWire = shadingMode === 'wireframe'

  return {
    color: isSelected ? '#0ea5e9' : baseColor,
    emissive: isSelected ? '#0284c7' : '#000000',
    emissiveIntensity: isSelected ? 0.28 : 0,
    roughness: isSelected ? 0.25 : 0.48,
    metalness: isSelected ? 0.35 : 0.32,
    wireframe: isWire,
    transparent: isXray || (hasSelection && !isSelected) || opacity < 1,
    opacity: isSelected
      ? 1
      : isXray
      ? 0.26
      : hasSelection
      ? Math.min(opacity, 0.38)
      : opacity,
  }
}

function PartEdge({ show, isSelected }) {
  if (!show) return null
  return <Edges threshold={15} color={isSelected ? '#0369a1' : '#1e293b'} />
}

function DataCenterAssembly({ explode, selectedId, onSelect, shadingMode, hiddenParts, showLabels }) {
  const getOffset = (partId) => {
    const p = CAD_PARTS.find(item => item.id === partId)
    if (!p) return [0, 0, 0]
    return p.explodeOffset.map(v => v * explode)
  }

  const showEdges = shadingMode === 'shaded'
  const isVis = (id) => !hiddenParts[id]

  const matFloor = useCADMat('floor_plenum_riser', '#cbd5e1', selectedId, shadingMode)
  const matFrame = useCADMat('containment_module', '#94a3b8', selectedId, shadingMode, 0.85)
  const matRack = useCADMat('rack_frame', '#475569', selectedId, shadingMode)
  const matTray = useCADMat('nvlink_busbar_tray', '#4f46e5', selectedId, shadingMode)
  const matColdPlate = useCADMat('gpu_cold_plate', '#d97706', selectedId, shadingMode)
  const matCDU = useCADMat('cdu_heat_exchanger', '#0d9488', selectedId, shadingMode)
  const matPump = useCADMat('pump_impeller_housing', '#2563eb', selectedId, shadingMode)
  const matManifold = useCADMat('manifold_riser', '#0284c7', selectedId, shadingMode)
  const matQDC = useCADMat('qdc_coupling', '#64748b', selectedId, shadingMode)
  const matChiller = useCADMat('chiller_header', '#2dd4bf', selectedId, shadingMode)

  const handleClick = (id) => (e) => {
    e.stopPropagation()
    onSelect(id === selectedId ? null : id)
  }

  return (
    <group position={[0, -1.0, 0]}>
      {/* ── 1. RAISED FLOOR STANCHION PEDESTALS & GRID (floor_plenum_riser) ── */}
      {isVis('floor_plenum_riser') && (
        <group position={getOffset('floor_plenum_riser')} onClick={handleClick('floor_plenum_riser')}>
          {/* Structural Slab Base */}
          <mesh position={[0, -0.58, 0]}>
            <boxGeometry args={[9.4, 0.14, 6.2]} />
            <meshStandardMaterial {...matFloor} color={selectedId === 'floor_plenum_riser' ? '#0ea5e9' : '#64748b'} />
            <PartEdge show={showEdges} isSelected={selectedId === 'floor_plenum_riser'} />
          </mesh>
          {/* Steel Pedestal Stanchions (4×3 array) */}
          {[-4.1, -1.4, 1.4, 4.1].map((px, xi) =>
            [-2.5, 0, 2.5].map((pz, zi) => (
              <mesh key={`ped-${xi}-${zi}`} position={[px, -0.25, pz]}>
                <cylinderGeometry args={[0.07, 0.11, 0.56, 8]} />
                <meshStandardMaterial {...matFloor} />
                <PartEdge show={showEdges} isSelected={selectedId === 'floor_plenum_riser'} />
              </mesh>
            ))
          )}
          {/* Raised Floor Tile Deck */}
          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[9.2, 0.08, 6.0]} />
            <meshStandardMaterial {...matFloor} color={selectedId === 'floor_plenum_riser' ? '#38bdf8' : '#e2e8f0'} />
            <PartEdge show={showEdges} isSelected={selectedId === 'floor_plenum_riser'} />
          </mesh>
          <gridHelper args={[9.2, 16, '#94a3b8', '#cbd5e1']} position={[0, 0.09, 0]} scale={[1, 1, 6.0 / 9.2]} />
          {showLabels && (
            <Html position={[-3.9, -0.2, 2.7]} center distanceFactor={14}>
              <span className="cad-tag">20802 • Pedestal</span>
            </Html>
          )}
        </group>
      )}

      {/* ── 2. PORTAL STRUCTURAL FRAME & CONTAINMENT (containment_module) ── */}
      {isVis('containment_module') && (
        <group position={getOffset('containment_module')} onClick={handleClick('containment_module')}>
          {/* 4 Corner Columns */}
          {[[-4.35, -2.75], [4.35, -2.75], [-4.35, 2.75], [4.35, 2.75]].map(([cx, cz], i) => (
            <mesh key={`col-${i}`} position={[cx, 1.55, cz]}>
              <boxGeometry args={[0.14, 3.05, 0.14]} />
              <meshStandardMaterial {...matFrame} />
              <PartEdge show={showEdges} isSelected={selectedId === 'containment_module'} />
            </mesh>
          ))}
          {/* Overhead Longitudinal Beams */}
          {[-2.75, 2.75].map((cz, i) => (
            <mesh key={`beam-l-${i}`} position={[0, 3.05, cz]}>
              <boxGeometry args={[8.85, 0.14, 0.14]} />
              <meshStandardMaterial {...matFrame} />
              <PartEdge show={showEdges} isSelected={selectedId === 'containment_module'} />
            </mesh>
          ))}
          {/* Overhead Cross Pipe Bridge Trusses */}
          {[-4.35, -1.45, 1.45, 4.35].map((cx, i) => (
            <mesh key={`beam-c-${i}`} position={[cx, 3.05, 0]}>
              <boxGeometry args={[0.14, 0.14, 5.65]} />
              <meshStandardMaterial {...matFrame} />
              <PartEdge show={showEdges} isSelected={selectedId === 'containment_module'} />
            </mesh>
          ))}
          {/* Containment Glass Skylight Roof Panels */}
          <mesh position={[0.45, 2.38, 0.4]}>
            <boxGeometry args={[4.4, 0.05, 1.45]} />
            <meshStandardMaterial
              color={selectedId === 'containment_module' ? '#0ea5e9' : '#bae6fd'}
              transparent
              opacity={shadingMode === 'wireframe' ? 0.5 : 0.28}
              wireframe={shadingMode === 'wireframe'}
            />
            <PartEdge show={showEdges} isSelected={selectedId === 'containment_module'} />
          </mesh>
          {showLabels && (
            <Html position={[0, 3.25, 2.6]} center distanceFactor={15}>
              <span className="cad-tag">20901 • DC Structure</span>
            </Html>
          )}
        </group>
      )}

      {/* ── 3. 42U LIQUID-COOLED GPU RACK CHASSIS (rack_frame) ── */}
      {isVis('rack_frame') && (
        <group position={getOffset('rack_frame')} onClick={handleClick('rack_frame')}>
          {[-0.95, 0.45, 1.85].map((rx, ri) => (
            [-0.7, 1.45].map((rz, rzi) => (
              <group key={`rack-${ri}-${rzi}`} position={[rx, 1.15, rz]}>
                {/* Top & Bottom Plinth */}
                <mesh position={[0, -1.02, 0]}>
                  <boxGeometry args={[1.05, 0.1, 0.92]} />
                  <meshStandardMaterial {...matRack} />
                  <PartEdge show={showEdges} isSelected={selectedId === 'rack_frame'} />
                </mesh>
                <mesh position={[0, 1.02, 0]}>
                  <boxGeometry args={[1.05, 0.1, 0.92]} />
                  <meshStandardMaterial {...matRack} />
                  <PartEdge show={showEdges} isSelected={selectedId === 'rack_frame'} />
                </mesh>
                {/* 4 Rack Vertical Posts */}
                {[[-0.48, -0.42], [0.48, -0.42], [-0.48, 0.42], [0.48, 0.42]].map(([px, pz], pi) => (
                  <mesh key={`post-${pi}`} position={[px, 0, pz]}>
                    <boxGeometry args={[0.07, 2.02, 0.07]} />
                    <meshStandardMaterial {...matRack} />
                    <PartEdge show={showEdges} isSelected={selectedId === 'rack_frame'} />
                  </mesh>
                ))}
                {/* Side Bracing Panels */}
                <mesh position={[0, 0, rzi === 0 ? -0.44 : 0.44]}>
                  <boxGeometry args={[0.96, 1.9, 0.03]} />
                  <meshStandardMaterial {...matRack} transparent opacity={shadingMode === 'shaded' ? 0.55 : 0.2} />
                </mesh>
              </group>
            ))
          ))}
          {showLabels && (
            <Html position={[1.85, 2.4, 1.45]} center distanceFactor={14}>
              <span className="cad-tag">20503 • 42U Rack</span>
            </Html>
          )}
        </group>
      )}

      {/* ── 4. 8x GPU SXM SERVER TRAYS & BUSBARS (nvlink_busbar_tray) ── */}
      {isVis('nvlink_busbar_tray') && (
        <group position={getOffset('nvlink_busbar_tray')} onClick={handleClick('nvlink_busbar_tray')}>
          {[-0.95, 0.45, 1.85].map((rx, ri) => (
            [0.45, 0.92, 1.38, 1.82].map((ty, ti) => (
              <mesh key={`tray-${ri}-${ti}`} position={[rx, ty, 1.45]}>
                <boxGeometry args={[0.88, 0.2, 0.78]} />
                <meshStandardMaterial {...matTray} />
                <PartEdge show={showEdges} isSelected={selectedId === 'nvlink_busbar_tray'} />
              </mesh>
            ))
          ))}
          {/* 48V Copper Rear Busbar Strip */}
          <mesh position={[0.45, 1.15, 1.0]}>
            <boxGeometry args={[3.4, 0.08, 0.06]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.7} roughness={0.3} />
          </mesh>
          {showLabels && (
            <Html position={[0.45, 1.55, 1.95]} center distanceFactor={12}>
              <span className="cad-tag">20715 • SXM Tray</span>
            </Html>
          )}
        </group>
      )}

      {/* ── 5. GPU MICROCHANNEL COLD PLATES (gpu_cold_plate) ── */}
      {isVis('gpu_cold_plate') && (
        <group position={getOffset('gpu_cold_plate')} onClick={handleClick('gpu_cold_plate')}>
          {[-0.95, 0.45, 1.85].map((rx, ri) => (
            [-0.22, 0.22].map((ox, oi) => (
              <group key={`cp-${ri}-${oi}`} position={[rx + ox, 1.96, 1.45]}>
                <mesh>
                  <boxGeometry args={[0.3, 0.09, 0.46]} />
                  <meshStandardMaterial {...matColdPlate} metalness={0.55} roughness={0.32} />
                  <PartEdge show={showEdges} isSelected={selectedId === 'gpu_cold_plate'} />
                </mesh>
                {/* Port nozzles */}
                <mesh position={[-0.08, 0.07, -0.14]}>
                  <cylinderGeometry args={[0.03, 0.03, 0.08, 10]} />
                  <meshStandardMaterial color="#0284c7" />
                </mesh>
                <mesh position={[0.08, 0.07, -0.14]}>
                  <cylinderGeometry args={[0.03, 0.03, 0.08, 10]} />
                  <meshStandardMaterial color="#ef4444" />
                </mesh>
              </group>
            ))
          ))}
          {showLabels && (
            <Html position={[0.45, 2.25, 1.45]} center distanceFactor={12}>
              <span className="cad-tag">20218 • Cold Plate</span>
            </Html>
          )}
        </group>
      )}

      {/* ── 6. CDU HEAT EXCHANGER UNIT (cdu_heat_exchanger) ── */}
      {isVis('cdu_heat_exchanger') && (
        <group position={getOffset('cdu_heat_exchanger')} onClick={handleClick('cdu_heat_exchanger')}>
          <group position={[-2.95, 1.12, 1.35]}>
            {/* Main CDU Cabinet */}
            <mesh>
              <boxGeometry args={[1.15, 2.08, 1.1]} />
              <meshStandardMaterial {...matCDU} />
              <PartEdge show={showEdges} isSelected={selectedId === 'cdu_heat_exchanger'} />
            </mesh>
            {/* Brazed Plate Heat Exchanger Core Detail */}
            <mesh position={[0, 0.25, 0.58]}>
              <boxGeometry args={[0.65, 0.92, 0.14]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.6} roughness={0.3} />
              <PartEdge show={showEdges} isSelected={selectedId === 'cdu_heat_exchanger'} />
            </mesh>
          </group>
          {showLabels && (
            <Html position={[-2.95, 2.38, 1.35]} center distanceFactor={14}>
              <span className="cad-tag">20309 • CDU / HEX</span>
            </Html>
          )}
        </group>
      )}

      {/* ── 7. CANNED MOTOR COOLANT PUMPS (pump_impeller_housing) ── */}
      {isVis('pump_impeller_housing') && (
        <group position={getOffset('pump_impeller_housing')} onClick={handleClick('pump_impeller_housing')}>
          {[-0.28, 0.28].map((ox, i) => (
            <group key={`pump-${i}`} position={[-2.95 + ox, 0.38, 2.1]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.32, 18]} />
                <meshStandardMaterial {...matPump} />
                <PartEdge show={showEdges} isSelected={selectedId === 'pump_impeller_housing'} />
              </mesh>
              <mesh position={[0, 0.22, 0]}>
                <cylinderGeometry args={[0.06, 0.06, 0.24, 12]} />
                <meshStandardMaterial color="#1d4ed8" />
              </mesh>
            </group>
          ))}
          {showLabels && (
            <Html position={[-2.95, 0.85, 2.25]} center distanceFactor={12}>
              <span className="cad-tag">20608 • Pump Volute</span>
            </Html>
          )}
        </group>
      )}

      {/* ── 8. MAIN SUPPLY & RETURN RISER MANIFOLDS (manifold_riser) ── */}
      {isVis('manifold_riser') && (
        <group position={getOffset('manifold_riser')} onClick={handleClick('manifold_riser')}>
          {/* Vertical Supply Riser (Blue) */}
          <mesh position={[-2.15, 1.38, 0.55]}>
            <cylinderGeometry args={[0.09, 0.09, 2.55, 14]} />
            <meshStandardMaterial {...matManifold} />
            <PartEdge show={showEdges} isSelected={selectedId === 'manifold_riser'} />
          </mesh>
          {/* Overhead Chilled Supply Header */}
          <mesh position={[0.45, 2.65, 0.55]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 5.25, 14]} />
            <meshStandardMaterial {...matManifold} />
          </mesh>
          {/* Hot Return Vertical Riser (Amber/Red) */}
          <mesh position={[-2.15, 1.38, 0.22]}>
            <cylinderGeometry args={[0.09, 0.09, 2.55, 14]} />
            <meshStandardMaterial color={selectedId === 'manifold_riser' ? '#0ea5e9' : '#f59e0b'} roughness={0.4} metalness={0.35} />
          </mesh>
          {/* Overhead Return Header to Chiller */}
          <mesh position={[0.45, 2.65, 0.22]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 5.25, 14]} />
            <meshStandardMaterial color={selectedId === 'manifold_riser' ? '#0ea5e9' : '#f59e0b'} roughness={0.4} metalness={0.35} />
          </mesh>
          {/* Chiller Feeder Cross Pipes */}
          <mesh position={[-2.15, 2.65, -0.78]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.085, 0.085, 2.75, 14]} />
            <meshStandardMaterial {...matManifold} />
          </mesh>
          <mesh position={[-1.8, 2.65, -0.9]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.085, 0.085, 2.55, 14]} />
            <meshStandardMaterial color={selectedId === 'manifold_riser' ? '#0ea5e9' : '#f59e0b'} />
          </mesh>
          {showLabels && (
            <Html position={[-2.15, 2.9, 0.4]} center distanceFactor={14}>
              <span className="cad-tag">20104 • Riser Manifold</span>
            </Html>
          )}
        </group>
      )}

      {/* ── 9. QDC QUICK-DISCONNECT COUPLING BLOCKS (qdc_coupling) ── */}
      {isVis('qdc_coupling') && (
        <group position={getOffset('qdc_coupling')} onClick={handleClick('qdc_coupling')}>
          {[-0.95, 0.45, 1.85].map((rx, ri) => (
            [0.65, 1.35, 2.0].map((qy, qi) => (
              <group key={`qdc-${ri}-${qi}`} position={[rx + 0.56, qy, 1.15]}>
                <mesh>
                  <boxGeometry args={[0.16, 0.14, 0.16]} />
                  <meshStandardMaterial {...matQDC} />
                  <PartEdge show={showEdges} isSelected={selectedId === 'qdc_coupling'} />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.04, 0.04, 0.28, 12]} />
                  <meshStandardMaterial color="#cbd5e1" metalness={0.65} roughness={0.25} />
                </mesh>
              </group>
            ))
          ))}
          {showLabels && (
            <Html position={[2.45, 1.45, 1.15]} center distanceFactor={12}>
              <span className="cad-tag">20051 • QDC Block</span>
            </Html>
          )}
        </group>
      )}

      {/* ── 10. AIR-COOLED CHILLER V-COIL PLANT (chiller_header) ── */}
      {isVis('chiller_header') && (
        <group position={getOffset('chiller_header')} onClick={handleClick('chiller_header')}>
          <group position={[-0.2, 1.0, -2.05]}>
            {/* Skid Base */}
            <mesh position={[0, -0.78, 0]}>
              <boxGeometry args={[5.4, 0.28, 1.35]} />
              <meshStandardMaterial {...matChiller} color={selectedId === 'chiller_header' ? '#0ea5e9' : '#334155'} />
              <PartEdge show={showEdges} isSelected={selectedId === 'chiller_header'} />
            </mesh>
            {/* V-Coil Housing Body */}
            <mesh position={[0, -0.1, 0]}>
              <boxGeometry args={[5.2, 1.15, 1.25]} />
              <meshStandardMaterial {...matChiller} />
              <PartEdge show={showEdges} isSelected={selectedId === 'chiller_header'} />
            </mesh>
            {/* 4 Top EC Axial Fan Shrouds */}
            {[-1.9, -0.65, 0.65, 1.9].map((fx, i) => (
              <group key={`fan-${i}`} position={[fx, 0.62, 0]}>
                <mesh>
                  <cylinderGeometry args={[0.45, 0.45, 0.28, 18]} />
                  <meshStandardMaterial color="#1e293b" />
                  <PartEdge show={showEdges} isSelected={selectedId === 'chiller_header'} />
                </mesh>
                <mesh position={[0, 0.08, 0]}>
                  <cylinderGeometry args={[0.38, 0.38, 0.06, 12]} />
                  <meshStandardMaterial color="#0f172a" />
                </mesh>
              </group>
            ))}
          </group>
          {showLabels && (
            <Html position={[-0.2, 2.0, -2.05]} center distanceFactor={15}>
              <span className="cad-tag">20412 • Chiller Plant</span>
            </Html>
          )}
        </group>
      )}
    </group>
  )
}

export default function DataCenterCAD3D({ activePart, onSelectPart, onOpenDiagram, onOpenFEA }) {
  const [explode, setExplode] = useState(0)
  const [shadingMode, setShadingMode] = useState('shaded')
  const [hiddenParts, setHiddenParts] = useState({})
  const [showLabels, setShowLabels] = useState(true)

  const toggleHide = (id) => {
    setHiddenParts(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '0.85rem', minHeight: '610px' }}>
      <style>{`
        .cad-tag {
          background: rgba(15, 23, 42, 0.88);
          color: #f8fafc;
          padding: 2px 6px;
          border-radius: 3px;
          font-size: 9px;
          font-weight: 700;
          white-space: nowrap;
          border: 1px solid rgba(56, 189, 248, 0.5);
          pointer-events: none;
          font-family: Inter, system-ui, sans-serif;
        }
      `}</style>

      {/* ─── LEFT: CAD PART TREE / BOM EXPLORER ─── */}
      <div style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        <div style={{
          padding: '0.75rem 0.9rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            <Layers size={14} color="var(--accent)" />
            Assembly Part Tree ({CAD_PARTS.length})
          </div>
          <button
            onClick={() => setHiddenParts({})}
            title="Show All Parts"
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.68rem', cursor: 'pointer', fontWeight: 600 }}
          >
            Show All
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '0.4rem' }}>
          {CAD_PARTS.map(part => {
            const isSel = activePart?.id === part.id
            const isHidden = Boolean(hiddenParts[part.id])
            return (
              <div
                key={part.id}
                onClick={() => onSelectPart(part.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.48rem 0.55rem',
                  borderRadius: '5px',
                  marginBottom: '2px',
                  cursor: 'pointer',
                  background: isSel ? 'var(--accent-dim)' : 'transparent',
                  border: isSel ? '1px solid var(--accent)' : '1px solid transparent',
                  opacity: isHidden ? 0.45 : 1,
                }}
              >
                <span style={{ width: '9px', height: '9px', borderRadius: '2px', background: part.color, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.73rem', fontWeight: isSel ? 700 : 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {part.shortName}
                  </div>
                  <div style={{ fontSize: '0.63rem', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
                    DWG {part.dwgNo} • Qty {part.qty} • {part.massKg} kg
                  </div>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); toggleHide(part.id) }}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px' }}
                  title={isHidden ? 'Show Part' : 'Hide Part'}
                >
                  {isHidden ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            )
          })}
        </div>

        {/* Selected Part Properties Footer */}
        {activePart && (
          <div style={{
            padding: '0.75rem',
            borderTop: '1px solid var(--border)',
            background: 'var(--gray)',
            display: 'flex', flexDirection: 'column', gap: '0.45rem',
          }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '0.03em' }}>
              DWG {activePart.dwgNo} REV {activePart.rev}
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {activePart.name}
            </div>
            <div style={{ fontSize: '0.67rem', color: 'var(--text-secondary)', lineHeight: 1.38 }}>
              <div><strong>Material:</strong> {activePart.material}</div>
              <div><strong>Envelope:</strong> {activePart.dims.length} × {activePart.dims.width}</div>
              <div><strong>Stress Ratio:</strong> {activePart.stress.ratioMax} • SF {activePart.stress.safetyFactor}×</div>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.2rem' }}>
              <button
                onClick={onOpenDiagram}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                  padding: '0.4rem', borderRadius: '5px', fontSize: '0.7rem', fontWeight: 700,
                  background: '#0f172a', color: '#fff', border: 'none', cursor: 'pointer',
                }}
              >
                <FileText size={12} /> Diagram Sheet
              </button>
              <button
                onClick={onOpenFEA}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                  padding: '0.4rem', borderRadius: '5px', fontSize: '0.7rem', fontWeight: 700,
                  background: 'var(--accent)', color: '#000', border: 'none', cursor: 'pointer',
                }}
              >
                <Activity size={12} /> Stress FEA
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── RIGHT: INTERACTIVE 3D CAD VIEWPORT ─── */}
      <div style={{
        background: 'linear-gradient(180deg, #eff4fb 0%, #dce6f4 100%)',
        border: '1px solid #cbd5e1',
        borderRadius: '8px',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '610px',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Viewport CAD Toolbar */}
        <div style={{
          padding: '0.6rem 0.9rem',
          background: 'rgba(255, 255, 255, 0.88)',
          borderBottom: '1px solid #cbd5e1',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem',
          zIndex: 5,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            {['shaded', 'xray', 'wireframe'].map(m => (
              <button
                key={m}
                onClick={() => setShadingMode(m)}
                style={{
                  padding: '0.3rem 0.65rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700,
                  border: '1px solid #cbd5e1', cursor: 'pointer', textTransform: 'capitalize',
                  background: shadingMode === m ? '#0f172a' : '#ffffff',
                  color: shadingMode === m ? '#ffffff' : '#334155',
                }}
              >
                {m === 'shaded' ? 'Shaded + Edges' : m === 'xray' ? 'X-Ray Ghost' : 'Wireframe'}
              </button>
            ))}
            <button
              onClick={() => setShowLabels(p => !p)}
              style={{
                padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 600,
                border: '1px solid #cbd5e1', cursor: 'pointer',
                background: showLabels ? '#e0f2fe' : '#ffffff',
                color: showLabels ? '#0369a1' : '#475569',
              }}
            >
              Part Callouts
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.72rem', color: '#1e293b' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sliders size={13} />
              <span><strong>Explode:</strong> {Math.round(explode * 100)}%</span>
              <input
                type="range" min="0" max="1" step="0.02"
                value={explode}
                onChange={e => setExplode(parseFloat(e.target.value))}
                style={{ width: '110px', accentColor: '#0284c7' }}
              />
            </label>
            <button
              onClick={() => { setExplode(0); onSelectPart(null) }}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 600,
                background: '#f8fafc', border: '1px solid #cbd5e1', color: '#334155', cursor: 'pointer',
              }}
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>
        </div>

        {/* Three.js CAD Canvas */}
        <div style={{ flex: 1, position: 'relative' }}>
          <Suspense fallback={<div style={{ padding: '2rem', color: '#334155' }}>Loading 3D CAD Assembly...</div>}>
            <Canvas camera={{ position: [8.8, 5.4, 9.6], fov: 36 }} dpr={[1, 1.5]}>
              <ambientLight intensity={0.78} />
              <directionalLight position={[10, 12, 8]} intensity={0.95} />
              <directionalLight position={[-8, 5, -6]} intensity={0.45} />
              <DataCenterAssembly
                explode={explode}
                selectedId={activePart?.id}
                onSelect={id => id && onSelectPart(id)}
                shadingMode={shadingMode}
                hiddenParts={hiddenParts}
                showLabels={showLabels}
              />
              <OrbitControls makeDefault minDistance={3.5} maxDistance={24} target={[0, 0.3, 0]} />
            </Canvas>
          </Suspense>

          <div style={{
            position: 'absolute', bottom: '10px', left: '12px',
            background: 'rgba(255,255,255,0.86)', padding: '4px 9px', borderRadius: '4px',
            border: '1px solid #cbd5e1', fontSize: '10px', fontWeight: 600, color: '#334155',
          }}>
            Click any 3D component to inspect • Drag to orbit • Scroll to zoom • Right-drag to pan
          </div>
        </div>
      </div>
    </div>
  )
}
