import React, { useRef, useState } from 'react'
import { Printer, Download, ZoomIn, ZoomOut, RotateCcw, Box, Activity, Cpu, Server, Layers } from 'lucide-react'
import { CAD_PARTS } from './cadData'
import { GDTFrame, DatumBox, DimH, DimV, GPUCardFullSheet, DCServerFullSheet } from './PrimaryCADSheets'

// ─── SHADED ISOMETRIC 3D CAD RENDERINGS (Top-right panel, matching Image 3) ───
function IsometricPreview({ sheetType, part }) {
  if (sheetType === 'qdc_block') {
    // Faithful metallic shaded isometric cross-bore threaded block (exact aesthetic of Image 3!)
    return (
      <g transform="translate(880, 105)">
        {/* Rear stem shaft */}
        <path d="M 35 65 L -10 38 C -18 33 -12 10 4 12 L 49 38 Z" fill="url(#isoMetalDark)" stroke="#1e293b" strokeWidth="1.2" />
        <ellipse cx="-2" cy="24" rx="11" ry="16" transform="rotate(30 -2 24)" fill="url(#isoMetalLight)" stroke="#1e293b" strokeWidth="1.1" />
        <path d="M 10 17 C 0 18 -3 34 6 42" fill="none" stroke="#1e293b" strokeWidth="1.1" />
        {/* Main Block - Top Face */}
        <polygon points="35,58 110,14 195,62 120,108" fill="url(#isoTop)" stroke="#1e293b" strokeWidth="1.3" />
        {/* Main Block - Left Face */}
        <polygon points="35,58 120,108 120,192 35,142" fill="url(#isoLeft)" stroke="#1e293b" strokeWidth="1.3" />
        {/* Main Block - Right Face */}
        <polygon points="120,108 195,62 195,146 120,192" fill="url(#isoRight)" stroke="#1e293b" strokeWidth="1.3" />
        {/* Cross Bore Recessed Collar on Left Face */}
        <ellipse cx="77" cy="126" rx="26" ry="34" transform="rotate(-22 77 126)" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.3" />
        <ellipse cx="79" cy="125" rx="18" ry="25" transform="rotate(-22 79 125)" fill="#64748b" stroke="#1e293b" strokeWidth="1.1" />
        {/* Internal Helical Threads */}
        <path d="M 71 106 C 85 110 88 128 76 144 M 76 104 C 90 109 93 128 81 146 M 66 112 C 77 116 80 132 70 144" fill="none" stroke="#cbd5e1" strokeWidth="2.1" />
        <path d="M 71 106 C 85 110 88 128 76 144 M 76 104 C 90 109 93 128 81 146" fill="none" stroke="#1e293b" strokeWidth="0.9" />
        {/* Front Shoulder Fillet & Stem */}
        <ellipse cx="158" cy="132" rx="18" ry="26" transform="rotate(-28 158 132)" fill="url(#isoMetalLight)" stroke="#1e293b" strokeWidth="1.1" />
        <path d="M 155 116 L 218 152 C 232 161 215 190 200 182 L 138 146 Z" fill="url(#isoMetalCyl)" stroke="#1e293b" strokeWidth="1.3" />
        {/* Snap Ring Groove on Front Shaft */}
        <path d="M 188 135 C 175 138 168 154 176 168" fill="none" stroke="#1e293b" strokeWidth="2.2" />
        <path d="M 192 138 C 179 141 172 157 180 171" fill="none" stroke="#cbd5e1" strokeWidth="1.1" />
        {/* Front Shaft End Cap */}
        <ellipse cx="211" cy="168" rx="11" ry="17" transform="rotate(30 211 168)" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.2" />
        <text x="112" y="218" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#475569">
          ISOMETRIC VIEW (NTS) — {part.shortName.toUpperCase()}
        </text>
      </g>
    )
  }

  if (sheetType === 'cold_plate') {
    return (
      <g transform="translate(865, 118)">
        {/* Cold plate base */}
        <polygon points="20,90 120,32 238,98 138,158" fill="url(#isoTop)" stroke="#1e293b" strokeWidth="1.3" />
        <polygon points="20,90 138,158 138,184 20,116" fill="url(#isoLeft)" stroke="#1e293b" strokeWidth="1.3" />
        <polygon points="138,158 238,98 238,124 138,184" fill="url(#isoRight)" stroke="#1e293b" strokeWidth="1.3" />
        {/* Brazed copper fin housing */}
        <polygon points="48,80 120,38 206,86 134,128" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.2" />
        {/* Inlet / Outlet QDC Ports */}
        {[[-2, 0], [34, -20]].map(([ox, oy], i) => (
          <g key={i} transform={`translate(${108 + ox}, ${56 + oy})`}>
            <path d="M -10,0 L -10,-28 L 10,-28 L 10,0 Z" fill="url(#isoMetalCyl)" stroke="#1e293b" strokeWidth="1.1" />
            <ellipse cx="0" cy="-28" rx="10" ry="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.1" />
            <ellipse cx="0" cy="-28" rx="5.5" ry="3.2" fill="#475569" stroke="#1e293b" strokeWidth="0.9" />
          </g>
        ))}
        {/* Microchannel cutaway hatch stripes */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={68 + i * 10} y1={88 + i * 5.2} x2={122 + i * 10} y2={56 + i * 5.2} stroke="#475569" strokeWidth="0.9" opacity="0.65" />
        ))}
        {/* Mounting bosses */}
        {[[34, 92], [122, 42], [220, 96], [136, 144]].map(([mx, my], i) => (
          <ellipse key={i} cx={mx} cy={my} rx="5.5" ry="3.5" fill="#475569" stroke="#1e293b" strokeWidth="0.9" />
        ))}
        <text x="128" y="206" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#475569">
          ISOMETRIC VIEW (NTS) — {part.shortName.toUpperCase()}
        </text>
      </g>
    )
  }

  if (sheetType === 'manifold_riser') {
    return (
      <g transform="translate(875, 92)">
        {/* Floor slab */}
        <polygon points="10,165 110,108 232,174 132,228" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
        {/* Horizontal supply header */}
        <path d="M 35,168 L 132,114 C 156,100 174,78 174,42 L 174,24 L 194,24 L 194,44 C 194,88 174,116 142,134 L 46,188 Z" fill="url(#isoMetalCyl)" stroke="#1e293b" strokeWidth="1.2" />
        {/* Vertical tee branch */}
        <rect x="98" y="45" width="18" height="92" fill="url(#isoMetalCyl)" stroke="#1e293b" strokeWidth="1.1" />
        <ellipse cx="107" cy="45" rx="14" ry="7" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.1" />
        <ellipse cx="184" cy="24" rx="15" ry="7.5" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.1" />
        {/* Flanges */}
        <ellipse cx="75" cy="158" rx="12" ry="18" transform="rotate(-25 75 158)" fill="#64748b" stroke="#1e293b" strokeWidth="1.1" />
        <ellipse cx="132" cy="126" rx="12" ry="18" transform="rotate(-25 132 126)" fill="#64748b" stroke="#1e293b" strokeWidth="1.1" />
        <text x="120" y="242" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#475569">
          ISOMETRIC VIEW (NTS) — {part.shortName.toUpperCase()}
        </text>
      </g>
    )
  }

  // Generic crisp shaded isometric cabinet / chiller / rack / HX block
  return (
    <g transform="translate(880, 102)">
      <polygon points="28,64 128,12 214,60 114,114" fill="url(#isoTop)" stroke="#1e293b" strokeWidth="1.3" />
      <polygon points="28,64 114,114 114,200 28,150" fill="url(#isoLeft)" stroke="#1e293b" strokeWidth="1.3" />
      <polygon points="114,114 214,60 214,146 114,200" fill="url(#isoRight)" stroke="#1e293b" strokeWidth="1.3" />
      {/* Internal structural louvers / plates */}
      {[0, 1, 2, 3, 4].map(i => (
        <line key={i} x1="40" y1={90 + i * 16} x2="104" y2={127 + i * 16} stroke="#334155" strokeWidth="1.4" />
      ))}
      {/* Top vents/ports */}
      {[0, 1].map(i => (
        <ellipse key={i} cx={95 + i * 48} cy={62 - i * 4} rx="18" ry="10" fill="#64748b" stroke="#1e293b" strokeWidth="1.1" />
      ))}
      {/* Corner flanges */}
      <line x1="126" y1="112" x2="126" y2="192" stroke="#1e293b" strokeWidth="1" strokeDasharray="3,2" />
      <text x="120" y="220" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#475569">
        ISOMETRIC VIEW (NTS) — {part.shortName.toUpperCase()}
      </text>
    </g>
  )
}

export default function DiagramSheetView({ activePart, onSelectPart, onOpenCAD, onOpenFEA }) {
  const [zoom, setZoom] = useState(1)
  const svgRef = useRef(null)

  const handleDownloadSVG = () => {
    if (!svgRef.current) return
    const serializer = new XMLSerializer()
    const source = serializer.serializeToString(svgRef.current)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `VGPU_DWG_${activePart.dwgNo}_${activePart.id}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handlePrint = () => {
    window.print()
  }

  const gdt = activePart.gdt || []
  const safeToken = (val, fallback) => {
    if (!val || typeof val !== 'string') return fallback
    return val.split(' ')[0] || fallback
  }
  const widthLabel = safeToken(activePart.dims?.width, '20') + '±0.05'
  const heightLabel = safeToken(activePart.dims?.length, '60') + '±0.05'
  const boreLabel = activePart.dims?.bore
    ? `${safeToken(activePart.dims.bore, 'Ø13.65')}±0.03`
    : activePart.dims?.header
    ? safeToken(activePart.dims.header, 'Ø114.3')
    : activePart.dims?.impeller
    ? safeToken(activePart.dims.impeller, 'Ø132')
    : activePart.dims?.finPitch
    ? `FIN ${safeToken(activePart.dims.finPitch, '0.35')}`
    : activePart.dims?.ports
    ? `${safeToken(activePart.dims.ports, '4×Ø60')}`
    : activePart.dims?.thread
    ? `${safeToken(activePart.dims.thread, 'M24×3')}`
    : 'Ø13.65±0.03'
  const heightSpanLabel = activePart.dims?.height
    ? safeToken(activePart.dims.height, '24')
    : '24'

  const primaryParts = CAD_PARTS.filter(p => p.featured)
  const componentParts = CAD_PARTS.filter(p => !p.featured)

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '264px minmax(0, 1fr)',
      gap: '0.85rem',
      alignItems: 'start',
    }}>
      {/* ─── LEFT SIDEBAR TABS INSIDE CAD SHEET VIEW ─── */}
      <aside style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'sticky',
        top: '0.5rem',
        maxHeight: 'calc(100vh - 140px)',
      }}>
        <div style={{
          padding: '0.75rem 0.85rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: '0.45rem',
          fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)',
        }}>
          <Layers size={14} color="var(--accent)" />
          CAD Sheet Library ({CAD_PARTS.length})
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '0.55rem' }}>
          {/* Primary Full Assemblies */}
          <div style={{
            fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.06em',
            color: 'var(--accent)', padding: '0.2rem 0.45rem 0.4rem',
          }}>
            PRIMARY FULL ASSEMBLIES
          </div>
          {primaryParts.map(p => {
            const isSel = p.id === activePart.id
            const Icon = p.sheetType === 'gpu_card_full' ? Cpu : Server
            return (
              <button
                key={p.id}
                onClick={() => onSelectPart(p.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.58rem 0.6rem',
                  borderRadius: '6px',
                  marginBottom: '0.35rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  border: isSel ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                  background: isSel ? 'var(--accent-dim)' : 'var(--gray)',
                  color: 'var(--text-primary)',
                }}
              >
                <div style={{
                  width: '28px', height: '28px', borderRadius: '5px', flexShrink: 0,
                  background: isSel ? 'var(--accent)' : 'var(--surface-3)',
                  color: isSel ? '#000' : 'var(--text-secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={15} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: '0.73rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {p.shortName}
                  </div>
                  <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
                    DWG {p.dwgNo} • REV {p.rev} • {p.scale}
                  </div>
                </div>
              </button>
            )
          })}

          {/* Sub-Components Section */}
          <div style={{
            fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.06em',
            color: 'var(--text-muted)', padding: '0.75rem 0.45rem 0.35rem',
            borderTop: '1px solid var(--border)', marginTop: '0.45rem',
          }}>
            ALL SUB-COMPONENTS ({componentParts.length})
          </div>
          {componentParts.map(p => {
            const isSel = p.id === activePart.id
            return (
              <button
                key={p.id}
                onClick={() => onSelectPart(p.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.44rem 0.55rem',
                  borderRadius: '5px',
                  marginBottom: '2px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  border: isSel ? '1px solid var(--accent)' : '1px solid transparent',
                  background: isSel ? 'var(--accent-dim)' : 'transparent',
                  color: isSel ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: p.color, flexShrink: 0 }} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: '0.71rem', fontWeight: isSel ? 700 : 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {p.shortName}
                  </div>
                  <div style={{ fontSize: '0.61rem', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
                    {p.dwgNo} • {p.category}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Sidebar Footer Quick Actions */}
        <div style={{ padding: '0.65rem', borderTop: '1px solid var(--border)', background: 'var(--gray)', display: 'flex', gap: '0.35rem' }}>
          <button onClick={onOpenCAD} style={{ ...toolBtnStyle, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '0.67rem' }}>
            <Box size={11} /> 3D View
          </button>
          <button onClick={onOpenFEA} style={{ ...toolBtnStyle, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '0.67rem', background: 'var(--accent)', color: '#000', borderColor: 'var(--accent)' }}>
            <Activity size={11} /> Stress FEA
          </button>
        </div>
      </aside>

      {/* ─── RIGHT: DRAWING SHEET TOOLBAR + PAPER VIEWPORT + SPECS ─── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', minWidth: 0 }}>
        {/* Compact Action Header */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem',
          padding: '0.6rem 0.9rem',
          background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0 }}>
            <span style={{
              fontSize: '0.66rem', fontWeight: 800, padding: '2px 7px', borderRadius: '4px',
              background: 'var(--accent-dim)', color: 'var(--accent)', letterSpacing: '0.03em',
            }}>
              DWG {activePart.dwgNo} • REV {activePart.rev}
            </span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {activePart.name}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <button onClick={() => setZoom(z => Math.max(0.7, +(z - 0.15).toFixed(2)))} style={toolBtnStyle} title="Zoom Out"><ZoomOut size={13} /></button>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-primary)', minWidth: '40px', textAlign: 'center' }}>{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(z => Math.min(1.6, +(z + 0.15).toFixed(2)))} style={toolBtnStyle} title="Zoom In"><ZoomIn size={13} /></button>
            <button onClick={() => setZoom(1)} style={toolBtnStyle} title="Reset Zoom"><RotateCcw size={13} /></button>
            <button onClick={handleDownloadSVG} style={{ ...toolBtnStyle, padding: '0.34rem 0.65rem', gap: '4px', display: 'flex', alignItems: 'center' }}>
              <Download size={12} /> SVG
            </button>
            <button onClick={handlePrint} style={{ ...toolBtnStyle, padding: '0.34rem 0.65rem', gap: '4px', display: 'flex', alignItems: 'center', background: '#0f172a', color: '#fff', borderColor: '#0f172a' }}>
              <Printer size={12} /> Print
            </button>
          </div>
        </div>

      {/* ─── FORMAL ENGINEERING DRAWING SHEET (EXACT MATCH TO IMAGE 3) ─── */}
      <div style={{
        overflow: 'auto',
        background: '#e2e8f0',
        padding: '16px',
        borderRadius: '8px',
        border: '1px solid #cbd5e1',
      }}>
        <div style={{
          width: `${Math.round(100 * zoom)}%`,
          minWidth: '940px',
          margin: '0 auto',
          background: '#ffffff',
          boxShadow: '0 8px 30px rgba(15, 23, 42, 0.22)',
          borderRadius: '2px',
          lineHeight: 0,
        }}>
          <svg
            ref={svgRef}
            viewBox="0 0 1200 760"
            width="100%"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', background: '#ffffff' }}
          >
            <defs>
              {/* 45° Cross-hatch pattern for SECTION A-A */}
              <pattern id="hatch45" width="9" height="9" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="9" stroke="#334155" strokeWidth="1.2" />
              </pattern>
              {/* Reverse cross-hatch for secondary material */}
              <pattern id="hatchNeg45" width="11" height="11" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="11" stroke="#475569" strokeWidth="1.1" />
              </pattern>
              {/* Shaded Isometric Metallic Gradients */}
              <linearGradient id="isoTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d8e0eb" />
                <stop offset="100%" stopColor="#aeb9ca" />
              </linearGradient>
              <linearGradient id="isoLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#bcc6d6" />
                <stop offset="100%" stopColor="#8d99ae" />
              </linearGradient>
              <linearGradient id="isoRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a0abc0" />
                <stop offset="100%" stopColor="#6f7c92" />
              </linearGradient>
              <linearGradient id="isoMetalCyl" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#dfe5ee" />
                <stop offset="45%" stopColor="#9aa6b8" />
                <stop offset="100%" stopColor="#5e697a" />
              </linearGradient>
              <linearGradient id="isoMetalDark" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#b0bac9" />
                <stop offset="100%" stopColor="#6b778a" />
              </linearGradient>
              <linearGradient id="isoMetalLight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>

            {/* ── OUTER PAPER BORDER & ZONE GRID (4 | 3 | 2 | 1 and B | A) ── */}
            <rect x="28" y="28" width="1144" height="704" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
            <rect x="10" y="10" width="1180" height="740" fill="none" stroke="#94a3b8" strokeWidth="0.6" />
            {/* Vertical Zone Dividers */}
            {[314, 600, 886].map((zx, i) => (
              <g key={`vz-${i}`}>
                <line x1={zx} y1="10" x2={zx} y2="28" stroke="#111827" strokeWidth="1.2" />
                <line x1={zx} y1="732" x2={zx} y2="750" stroke="#111827" strokeWidth="1.2" />
              </g>
            ))}
            {/* Horizontal Zone Dividers */}
            <line x1="10" y1="380" x2="28" y2="380" stroke="#111827" strokeWidth="1.2" />
            <line x1="1172" y1="380" x2="1190" y2="380" stroke="#111827" strokeWidth="1.2" />
            {/* Zone Labels */}
            {[['4', 171], ['3', 457], ['2', 743], ['1', 1029]].map(([lbl, lx]) => (
              <g key={`zl-${lbl}`} fontFamily="Arial, sans-serif" fontSize="14" fontWeight="600" fill="#1e293b">
                <text x={lx} y="23" textAnchor="middle">{lbl}</text>
                <text x={lx} y="746" textAnchor="middle">{lbl}</text>
              </g>
            ))}
            {[['B', 204], ['A', 556]].map(([lbl, ly]) => (
              <g key={`zr-${lbl}`} fontFamily="Arial, sans-serif" fontSize="14" fontWeight="600" fill="#1e293b">
                <text x="19" y={ly} textAnchor="middle">{lbl}</text>
                <text x="1181" y={ly} textAnchor="middle">{lbl}</text>
              </g>
            ))}

            {/* ═══════════════════════════════════════════════════════════════
                PART-SPECIFIC MULTI-VIEW CAD PROJECTIONS
            ═══════════════════════════════════════════════════════════════ */}
            {activePart.sheetType === 'gpu_card_full' ? (
              <GPUCardFullSheet part={activePart} />
            ) : activePart.sheetType === 'dc_server_full' ? (
              <DCServerFullSheet part={activePart} />
            ) : (
            <g>
            {/* ═══════════════════════════════════════════════════════════════
                TOP-LEFT: PLAN / TOP VIEW WITH DIMENSIONS & GD&T
            ═══════════════════════════════════════════════════════════════ */}
            <g transform="translate(80, 95)">
              {/* Centerlines */}
              <line x1="120" y1="-22" x2="120" y2="152" stroke="#475569" strokeWidth="0.7" strokeDasharray="16,4,3,4" />
              <line x1="25" y1="68" x2="215" y2="68" stroke="#475569" strokeWidth="0.7" strokeDasharray="16,4,3,4" />
              {/* Side Ears / Flanges */}
              <path d="M 60 22 C 50 22 48 34 48 44 L 48 92 C 48 102 50 114 60 114 Z" fill="none" stroke="#111827" strokeWidth="1.5" />
              <path d="M 180 22 C 190 22 192 34 192 44 L 192 92 C 192 102 190 114 180 114 Z" fill="none" stroke="#111827" strokeWidth="1.5" />
              {/* Main Square / Housing Block */}
              <rect x="60" y="12" width="120" height="112" rx="3" fill="none" stroke="#111827" strokeWidth="1.7" />
              {/* Concentric Bore Circles */}
              <circle cx="120" cy="68" r="42" fill="none" stroke="#111827" strokeWidth="1.4" />
              <circle cx="120" cy="68" r="24" fill="none" stroke="#111827" strokeWidth="1.2" />
              <circle cx="120" cy="68" r="32" fill="none" stroke="#64748b" strokeWidth="0.8" strokeDasharray="4,3" />
              {/* Dimensions */}
              <DimH x1={60} x2={180} y={-10} label={widthLabel} extY1={12} extY2={12} />
              <DimV y1={12} y2={124} x={228} label={heightSpanLabel + '±0.05'} extX1={180} extX2={180} />
              {/* R2 Radius Callout */}
              <polyline points="53,108 26,142 -6,142" fill="none" stroke="#334155" strokeWidth="0.9" />
              <text x="-8" y="146" textAnchor="end" fontSize="10" fontFamily="Arial, sans-serif" fill="#1e293b">R2±0.02</text>
              {/* GD&T Profile Leader (top-right) */}
              <polyline points="190,26 218,-26 248,-26" fill="none" stroke="#111827" strokeWidth="1" />
              <polygon points="190,26 196,20 192,16" fill="#111827" />
              <GDTFrame x={248} y={-37} cells={[
                { t: gdt[0]?.sym || '⌓', w: 24, size: 13 },
                { t: '0.02', w: 36 },
                { t: 'A', w: 20, bold: true },
                { t: 'Ⓛ', w: 20 },
              ]} />
              {/* GD&T Concentricity Leader (bottom-right) */}
              <polyline points="148,96 202,140 232,140" fill="none" stroke="#111827" strokeWidth="1" />
              <polygon points="148,96 155,99 152,103" fill="#111827" />
              <GDTFrame x={232} y={129} cells={[
                { t: gdt[1]?.sym || '◎', w: 24, size: 13 },
                { t: 'Ø 0.01', w: 46 },
                { t: 'C', w: 20, bold: true },
                { t: 'B', w: 20, bold: true },
                { t: 'A', w: 20, bold: true },
              ]} />
            </g>

            {/* ═══════════════════════════════════════════════════════════════
                TOP-CENTER: DETAIL C (SCALE 2:1) — ENLARGED GROOVE / FIN
            ═══════════════════════════════════════════════════════════════ */}
            <g transform="translate(565, 92)">
              <text x="20" y="-12" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
                {activePart.detailTitle}
              </text>
              <text x="20" y="4" textAnchor="middle" fontSize="11.5" fontFamily="Arial, sans-serif" fill="#1e293b">
                {activePart.detailScale}
              </text>
              {/* Circular Enlarged Detail Region */}
              <clipPath id="detailClip">
                <circle cx="20" cy="64" r="46" />
              </clipPath>
              <circle cx="20" cy="64" r="46" fill="#ffffff" stroke="#111827" strokeWidth="1.3" strokeDasharray="8,4" />
              <g clipPath="url(#detailClip)">
                <path d="M -30,22 L 15,22 L 15,52 L 35,52 L 35,38 L 68,38 L 68,110 L 36,110 L 36,80 L 14,80 L 14,110 L -30,110 Z" fill="url(#hatch45)" stroke="#111827" strokeWidth="1.5" />
                <rect x="15" y="52" width="20" height="28" fill="#ffffff" stroke="#111827" strokeWidth="1.3" />
                <path d="M -4,44 L 54,74" fill="none" stroke="#111827" strokeWidth="1.2" />
              </g>
              {/* Leader callout for groove */}
              <polyline points="28,62 82,78 106,78" fill="none" stroke="#111827" strokeWidth="1" />
              <polygon points="28,62 35,62 33,67" fill="#111827" />
              <text x="110" y="81" fontSize="10.5" fontWeight="600" fontFamily="Arial, sans-serif" fill="#1e293b">
                {activePart.detailNote}
              </text>
              <polyline points="20,94 20,124 38,124" fill="none" stroke="#111827" strokeWidth="1" />
              <GDTFrame x={38} y={113} cells={[
                { t: '⏥', w: 24, size: 13 },
                { t: 'Ø 0.03', w: 46 },
                { t: 'Ⓜ', w: 22 },
              ]} />
            </g>

            {/* ═══════════════════════════════════════════════════════════════
                TOP-RIGHT: SHADED ISOMETRIC 3D CAD MODEL
            ═══════════════════════════════════════════════════════════════ */}
            <IsometricPreview sheetType={activePart.sheetType} part={activePart} />

            {/* ═══════════════════════════════════════════════════════════════
                BOTTOM-LEFT: FRONT ELEVATION WITH INTERNAL HIDDEN LINES
            ═══════════════════════════════════════════════════════════════ */}
            <g transform="translate(80, 315)">
              {/* Vertical centerline */}
              <line x1="120" y1="0" x2="120" y2="380" stroke="#475569" strokeWidth="0.7" strokeDasharray="18,4,3,4" />
              {/* Top Shaft Stem */}
              <rect x="92" y="22" width="56" height="16" fill="none" stroke="#111827" strokeWidth="1.5" />
              <rect x="98" y="38" width="44" height="14" fill="none" stroke="#111827" strokeWidth="1.5" />
              <rect x="92" y="52" width="56" height="44" fill="none" stroke="#111827" strokeWidth="1.5" />
              {/* Shoulder Fillet */}
              <path d="M 92,96 C 92,108 78,112 68,112 L 172,112 C 162,112 148,108 148,96" fill="none" stroke="#111827" strokeWidth="1.5" />
              {/* Main Housing Body */}
              <rect x="64" y="112" width="112" height="132" fill="none" stroke="#111827" strokeWidth="1.7" />
              {/* Side Ears */}
              <path d="M 64,142 L 50,142 L 50,214 L 64,214" fill="none" stroke="#111827" strokeWidth="1.4" />
              <path d="M 176,142 L 190,142 L 190,214 L 176,214" fill="none" stroke="#111827" strokeWidth="1.4" />
              {/* Internal Hidden Helical Thread / Microchannel Pattern */}
              {[0, 1, 2, 3, 4, 5].map(i => (
                <g key={i} stroke="#334155" strokeWidth="1.1" strokeDasharray="4,2" fill="none">
                  <path d={`M ${70 + i * 16},148 L ${86 + i * 16},208`} />
                  <path d={`M ${86 + i * 16},148 L ${70 + i * 16},208`} />
                </g>
              ))}
              {/* Bottom Shaft Stem */}
              <path d="M 92,244 C 92,256 78,260 68,260 M 148,244 C 148,256 162,260 172,260" fill="none" stroke="#111827" strokeWidth="1.4" />
              <rect x="92" y="244" width="56" height="54" fill="none" stroke="#111827" strokeWidth="1.5" />
              <rect x="98" y="298" width="44" height="14" fill="none" stroke="#111827" strokeWidth="1.5" />
              <rect x="92" y="312" width="56" height="16" fill="none" stroke="#111827" strokeWidth="1.5" />

              {/* Datum [A] */}
              <DatumBox x={28} y={76} letter="A" lineDir="right" />
              {/* Perpendicularity GD&T above top stem */}
              <polyline points="120,22 120,-8 136,-8" fill="none" stroke="#111827" strokeWidth="1" />
              <GDTFrame x={136} y={-20} cells={[
                { t: '⟂', w: 24, size: 13 },
                { t: '0.02', w: 36 },
                { t: 'A', w: 20, bold: true },
                { t: 'B', w: 20, bold: true },
              ]} />
              {/* Parallelism GD&T */}
              <polyline points="176,126 206,126" fill="none" stroke="#111827" strokeWidth="1" />
              <GDTFrame x={206} y={115} cells={[{ t: '⫽', w: 24, size: 13 }, { t: 'A', w: 20, bold: true }]} />

              {/* Dimensions */}
              <DimV y1={22} y2={328} x={0} label={heightLabel} extX1={92} extX2={92} />
              <DimV y1={22} y2={96} x={206} label="12.18±0.02" extX1={148} extX2={148} />
              <DimV y1={142} y2={214} x={218} label="17±0.03" extX1={190} extX2={190} />
              <DimV y1={244} y2={328} x={206} label="16.18±0.02" extX1={148} extX2={148} />
              <DimH x1={98} x2={142} y={356} label="Ø8" extY1={312} extY2={312} />
              <DimH x1={92} x2={148} y={380} label="Ø9.53" extY1={328} extY2={328} />
              <polyline points="72,226 42,272 22,272" fill="none" stroke="#334155" strokeWidth="0.9" />
              <text x="19" y="276" textAnchor="end" fontSize="10" fontFamily="Arial, sans-serif" fill="#1e293b">R3</text>
            </g>

            {/* ═══════════════════════════════════════════════════════════════
                BOTTOM-CENTER: SECTION A-A (SCALE 2:1) — CROSS-HATCHED CUTAWAY
            ═══════════════════════════════════════════════════════════════ */}
            <g transform="translate(380, 315)">
              <line x1="100" y1="8" x2="100" y2="342" stroke="#475569" strokeWidth="0.7" strokeDasharray="16,4,3,4" />
              {/* Hatched Section Outer Body */}
              <path
                d="M 74,26 L 126,26 L 126,42 L 120,42 L 120,56 L 126,56 L 126,98 L 154,116 L 154,238 L 126,256 L 126,294 L 120,294 L 120,308 L 126,308 L 126,324 L 74,324 L 74,308 L 80,308 L 80,294 L 74,294 L 74,256 L 46,238 L 46,116 L 74,98 L 74,56 L 80,56 L 80,42 L 74,42 Z"
                fill="url(#hatch45)"
                stroke="#111827"
                strokeWidth="1.6"
              />
              {/* Internal Fluid Passage / Threaded Bore Cavity (Cut open) */}
              <rect x="46" y="142" width="108" height="68" fill="#ffffff" stroke="#111827" strokeWidth="1.5" />
              {/* Internal Helical Tooth / Cooling Fin Cross-Section */}
              {[0, 1, 2, 3, 4].map(i => (
                <g key={i}>
                  <rect x={54 + i * 20} y={142} width={9} height={15} fill="url(#hatch45)" stroke="#111827" strokeWidth="1.1" />
                  <rect x={63 + i * 20} y={195} width={9} height={15} fill="url(#hatch45)" stroke="#111827" strokeWidth="1.1" />
                </g>
              ))}
              {/* Dashed Detail C Reference Circle */}
              <circle cx="52" cy="176" r="32" fill="none" stroke="#111827" strokeWidth="1.1" strokeDasharray="5,3" />
              {/* Pitch Callout */}
              <DimH x1={46} x2={154} y={6} label="24±0.04" extY1={116} extY2={116} />
              <DatumBox x={175} y={98} letter="C" lineDir="down" />
              <polyline points="116,148 160,126 178,126" fill="none" stroke="#111827" strokeWidth="0.9" />
              <text x="182" y="130" fontSize="10.5" fontWeight="600" fontFamily="Arial, sans-serif" fill="#1e293b">Pitch 6mm</text>

              {/* Flatness GD&T */}
              <polyline points="74,278 140,298 158,298" fill="none" stroke="#111827" strokeWidth="0.9" />
              <GDTFrame x={158} y={287} cells={[{ t: '⏥', w: 24, size: 13 }, { t: 'Ø 0.02', w: 46 }]} />

              <text x="100" y="362" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
                {activePart.sectionTitle}
              </text>
              <text x="100" y="378" textAnchor="middle" fontSize="11.5" fontFamily="Arial, sans-serif" fill="#1e293b">
                {activePart.sectionScale}
              </text>
            </g>

            {/* ═══════════════════════════════════════════════════════════════
                BOTTOM-RIGHT (ABOVE TITLE BLOCK): RIGHT SIDE VIEW & CUT A-A
            ═══════════════════════════════════════════════════════════════ */}
            <g transform="translate(650, 315)">
              {/* Cutting plane A-A line with arrows */}
              <line x1="78" y1="-22" x2="78" y2="348" stroke="#111827" strokeWidth="1.2" strokeDasharray="16,4,3,4,3,4" />
              <line x1="40" y1="-22" x2="78" y2="-22" stroke="#111827" strokeWidth="1.5" />
              <polygon points="40,-22 50,-27 50,-17" fill="#111827" />
              <text x="32" y="-18" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif">A</text>
              <line x1="40" y1="348" x2="78" y2="348" stroke="#111827" strokeWidth="1.5" />
              <polygon points="40,348 50,343 50,353" fill="#111827" />
              <text x="32" y="352" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif">A</text>

              {/* Part Outline */}
              <rect x="52" y="22" width="52" height="78" fill="none" stroke="#111827" strokeWidth="1.5" />
              <rect x="26" y="100" width="104" height="146" fill="none" stroke="#111827" strokeWidth="1.7" />
              <rect x="52" y="246" width="52" height="78" fill="none" stroke="#111827" strokeWidth="1.5" />
              {/* Concentric Front Bore */}
              <circle cx="78" cy="173" r="44" fill="none" stroke="#111827" strokeWidth="1.5" />
              <circle cx="78" cy="173" r="32" fill="none" stroke="#111827" strokeWidth="1.3" />
              <circle cx="78" cy="173" r="22" fill="none" stroke="#111827" strokeWidth="1.1" />
              <line x1="18" y1="173" x2="140" y2="173" stroke="#475569" strokeWidth="0.7" strokeDasharray="12,4,3,4" />

              {/* Datum [B] */}
              <DatumBox x={12} y={76} letter="B" lineDir="right" />

              {/* Right Bore Dimension Callouts */}
              <polyline points="116,144 166,78 190,78" fill="none" stroke="#334155" strokeWidth="0.9" />
              <text x="194" y="82" fontSize="10.5" fontFamily="Arial, sans-serif" fill="#1e293b">Ø17±0.03</text>
              <polyline points="110,164 168,118 190,118" fill="none" stroke="#334155" strokeWidth="0.9" />
              <text x="194" y="122" fontSize="10.5" fontFamily="Arial, sans-serif" fill="#1e293b">{boreLabel}</text>
              <polyline points="99,180 168,154 190,154" fill="none" stroke="#334155" strokeWidth="0.9" />
              <text x="194" y="158" fontSize="10.5" fontFamily="Arial, sans-serif" fill="#1e293b">R5.32</text>

              {/* True Position GD&T Frame */}
              <polyline points="104,202 150,224 164,224" fill="none" stroke="#111827" strokeWidth="1" />
              <GDTFrame x={164} y={213} cells={[
                { t: '⌖', w: 24, size: 13 },
                { t: 'Ø 0.05 Ⓜ', w: 58 },
                { t: 'A Ⓜ', w: 32, bold: true },
                { t: 'B', w: 20, bold: true },
                { t: 'C', w: 20, bold: true },
              ]} />
            </g>
            </g>
            )}

            {/* ═══════════════════════════════════════════════════════════════
                BOTTOM-RIGHT CORNER: FORMAL ENGINEERING TITLE BLOCK (Exact match)
            ═══════════════════════════════════════════════════════════════ */}
            <g transform="translate(752, 578)" fontFamily="Arial, Helvetica, sans-serif">
              <rect x="0" y="0" width="420" height="154" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
              {/* Vertical Main Split */}
              <line x1="122" y1="0" x2="122" y2="154" stroke="#111827" strokeWidth="1.2" />
              <line x1="226" y1="0" x2="226" y2="154" stroke="#111827" strokeWidth="1.2" />

              {/* Left Column: Notes & Tolerances */}
              <text x="6" y="12" fontSize="6.5" fontWeight="700" fill="#111827">UNLESS OTHERWISE SPECIFIED:</text>
              <text x="6" y="22" fontSize="6.5" fontWeight="700" fill="#111827">DIMENSIONS ARE IN MM</text>
              <text x="6" y="31" fontSize="6.2" fill="#334155">TOLERANCES:</text>
              <text x="6" y="40" fontSize="6.2" fill="#334155">LINEAR: ±0.05   ANGULAR: ±0.5°</text>
              <text x="6" y="49" fontSize="6.2" fill="#334155">TWO PLACE DECIMAL: ±0.05</text>
              <text x="6" y="58" fontSize="6.2" fill="#334155">THREE PLACE DECIMAL: ±0.005</text>
              <line x1="0" y1="68" x2="122" y2="68" stroke="#111827" strokeWidth="0.9" />
              <text x="6" y="79" fontSize="6" fontWeight="700" fill="#111827">MATERIAL:</text>
              <text x="6" y="90" fontSize="6.8" fill="#1e293b">{activePart.material.slice(0, 26)}</text>
              <line x1="0" y1="98" x2="122" y2="98" stroke="#111827" strokeWidth="0.9" />
              <text x="6" y="109" fontSize="6" fontWeight="700" fill="#111827">FINISH:</text>
              <text x="6" y="120" fontSize="6.6" fill="#1e293b">{activePart.finish.slice(0, 28)}</text>
              <line x1="0" y1="128" x2="122" y2="128" stroke="#111827" strokeWidth="0.9" />
              <text x="6" y="140" fontSize="5.8" fontWeight="700" fill="#111827">PER ASME Y14.5-2018 / B31.3</text>
              <text x="6" y="149" fontSize="5.8" fill="#334155">DO NOT SCALE DRAWING</text>

              {/* Center Column: Signatures */}
              {[
                ['DRAWN', 'V-GPU CAD', '12/2026'],
                ['CHECKED', 'FEA-SYS', '12/2026'],
                ['ENG APPR.', 'ME-LEAD', '12/2026'],
                ['MFG APPR.', 'CAM-QA', '12/2026'],
                ['Q.A.', 'ISO-9001', 'PASS'],
              ].map(([role, name, dt], i) => (
                <g key={role}>
                  <line x1="122" y1={14 + i * 16} x2="226" y2={14 + i * 16} stroke="#111827" strokeWidth="0.8" />
                  <text x="126" y={25 + i * 16} fontSize="6" fontWeight="700" fill="#334155">{role}</text>
                  <text x="164" y={25 + i * 16} fontSize="6.2" fill="#0f172a">{name}</text>
                  <text x="199" y={25 + i * 16} fontSize="5.8" fill="#475569">{dt}</text>
                </g>
              ))}
              <text x="165" y="10" fontSize="5.8" fontWeight="700" fill="#111827">NAME</text>
              <text x="200" y="10" fontSize="5.8" fontWeight="700" fill="#111827">DATE</text>
              <line x1="122" y1="94" x2="226" y2="94" stroke="#111827" strokeWidth="0.9" />
              <text x="126" y="104" fontSize="5.8" fontWeight="700" fill="#334155">COMMENTS:</text>
              <text x="126" y="116" fontSize="6.1" fill="#0f172a">SF: {activePart.stress.safetyFactor}× | Max SR: {activePart.stress.ratioMax}</text>
              <text x="126" y="126" fontSize="6.1" fill="#0f172a">Flow: {activePart.fluid.flowLpm} L/min</text>
              <text x="126" y="136" fontSize="6.1" fill="#0f172a">ΔP: {activePart.fluid.deltaPBar} bar</text>

              {/* Right Column: Title, Size, DWG No., Rev, Scale, Sheet */}
              <text x="232" y="14" fontSize="6.5" fontWeight="700" fill="#334155">TITLE:</text>
              <text x="232" y="34" fontSize="10.2" fontWeight="800" fill="#0f172a">
                {activePart.shortName.toUpperCase()}
              </text>
              <text x="232" y="48" fontSize="7.4" fill="#334155">
                {activePart.category.toUpperCase()} • V-GPU DATA CENTER
              </text>
              <line x1="226" y1="68" x2="420" y2="68" stroke="#111827" strokeWidth="1.2" />
              <line x1="274" y1="68" x2="274" y2="122" stroke="#111827" strokeWidth="1.1" />
              <line x1="378" y1="68" x2="378" y2="122" stroke="#111827" strokeWidth="1.1" />
              <text x="233" y="80" fontSize="6" fontWeight="700" fill="#334155">SIZE</text>
              <text x="250" y="109" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a">B</text>
              <text x="282" y="80" fontSize="6" fontWeight="700" fill="#334155">DWG. NO.</text>
              <text x="326" y="108" textAnchor="middle" fontSize="21" fontWeight="800" fill="#0f172a">{activePart.dwgNo}</text>
              <text x="386" y="80" fontSize="6" fontWeight="700" fill="#334155">REV</text>
              <text x="399" y="108" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">{activePart.rev}</text>
              <line x1="226" y1="122" x2="420" y2="122" stroke="#111827" strokeWidth="1.1" />
              <line x1="292" y1="122" x2="292" y2="154" stroke="#111827" strokeWidth="0.9" />
              <line x1="356" y1="122" x2="356" y2="154" stroke="#111827" strokeWidth="0.9" />
              <text x="232" y="142" fontSize="8" fontWeight="700" fill="#0f172a">SCALE: {activePart.scale}</text>
              <text x="298" y="142" fontSize="7.4" fontWeight="700" fill="#0f172a">WT: {activePart.massKg} kg</text>
              <text x="362" y="142" fontSize="7.4" fontWeight="700" fill="#0f172a">SHEET 1 OF 1</text>
            </g>
          </svg>
        </div>
      </div>

      {/* ─── BOTTOM: PART SPECIFICATION & GD&T / BOM SUMMARY ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.85rem' }}>
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.85rem 1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              GD&T Callout Schedule — DWG {activePart.dwgNo}
            </span>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button onClick={onOpenCAD} style={{ ...toolBtnStyle, fontSize: '0.66rem', display: 'flex', alignItems: 'center', gap: '3px', padding: '3px 7px' }}>
                <Box size={11} /> 3D View
              </button>
              <button onClick={onOpenFEA} style={{ ...toolBtnStyle, fontSize: '0.66rem', display: 'flex', alignItems: 'center', gap: '3px', padding: '3px 7px' }}>
                <Activity size={11} /> FEA
              </button>
            </div>
          </div>
          <div style={{ display: 'grid', gap: '0.3rem', fontSize: '0.72rem' }}>
            {gdt.map((item, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '32px 130px 1fr', alignItems: 'center', gap: '0.5rem',
                padding: '0.3rem 0.5rem', background: 'var(--gray)', borderRadius: '4px',
              }}>
                <span style={{ fontWeight: 800, fontSize: '0.9rem', textAlign: 'center', color: 'var(--accent)' }}>{item.sym}</span>
                <code style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.7rem' }}>{item.tol}</code>
                <span style={{ color: 'var(--text-secondary)' }}>{item.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.85rem 1rem' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            Dimensional & Fluid/Stress Summary
          </div>
          <p style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45, marginBottom: '0.6rem' }}>
            {activePart.description}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem', fontSize: '0.7rem' }}>
            {Object.entries(activePart.dims).map(([k, v]) => (
              <div key={k} style={{ padding: '0.3rem 0.5rem', background: 'var(--gray)', borderRadius: '4px' }}>
                <span style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>{k}: </span>
                <strong style={{ color: 'var(--text-primary)' }}>{v}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

const toolBtnStyle = {
  padding: '0.32rem 0.48rem',
  borderRadius: '4px',
  border: '1px solid var(--border)',
  background: 'var(--gray)',
  color: 'var(--text-primary)',
  cursor: 'pointer',
  fontSize: '0.7rem',
  fontWeight: 600,
}
