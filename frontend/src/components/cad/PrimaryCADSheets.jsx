import React from 'react'

// Shared engineering annotation helpers (exported for DiagramSheetView reuse)
export function GDTFrame({ x, y, cells, scale = 1 }) {
  const widths = cells.map(c => c.w || 26)
  const totalW = widths.reduce((a, b) => a + b, 0)
  const offsets = widths.map((_, i) => widths.slice(0, i).reduce((a, b) => a + b, 0))
  const h = 21
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x={0} y={0} width={totalW} height={h} fill="#ffffff" stroke="#111827" strokeWidth="1.2" />
      {cells.map((cell, i) => {
        const w = widths[i]
        const cx = offsets[i]
        return (
          <g key={i}>
            {i > 0 && <line x1={cx} y1={0} x2={cx} y2={h} stroke="#111827" strokeWidth="1.05" />}
            <text
              x={cx + w / 2}
              y={14.5}
              textAnchor="middle"
              fontSize={cell.size || 10.5}
              fontFamily="Arial, Helvetica, sans-serif"
              fontWeight={cell.bold ? '700' : '500'}
              fill="#111827"
            >
              {cell.t}
            </text>
          </g>
        )
      })}
    </g>
  )
}

export function DatumBox({ x, y, letter, lineDir = 'right' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-9} y={-9} width={18} height={18} fill="#fff" stroke="#111827" strokeWidth="1.2" />
      <text x={0} y={4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
        {letter}
      </text>
      {lineDir === 'right' && (
        <>
          <line x1={9} y1={0} x2={22} y2={0} stroke="#111827" strokeWidth="1.1" />
          <polygon points="22,-4.5 22,4.5 29,0" fill="#111827" />
        </>
      )}
      {lineDir === 'left' && (
        <>
          <line x1={-9} y1={0} x2={-22} y2={0} stroke="#111827" strokeWidth="1.1" />
          <polygon points="-22,-4.5 -22,4.5 -29,0" fill="#111827" />
        </>
      )}
      {lineDir === 'down' && (
        <>
          <line x1={0} y1={9} x2={0} y2={22} stroke="#111827" strokeWidth="1.1" />
          <polygon points="-4.5,22 4.5,22 0,29" fill="#111827" />
        </>
      )}
      {lineDir === 'up' && (
        <>
          <line x1={0} y1={-9} x2={0} y2={-22} stroke="#111827" strokeWidth="1.1" />
          <polygon points="-4.5,-22 4.5,-22 0,-29" fill="#111827" />
        </>
      )}
    </g>
  )
}

export function DimH({ x1, x2, y, label, extY1, extY2, labelOffset = -3.5 }) {
  const mid = (x1 + x2) / 2
  const left = Math.min(x1, x2)
  const right = Math.max(x1, x2)
  const bw = Math.max(30, label.length * 5.8 + 8)
  return (
    <g fontFamily="Arial, sans-serif" fontSize="9.8" fill="#1e293b">
      {extY1 !== undefined && <line x1={left} y1={extY1} x2={left} y2={y + (y < extY1 ? -5 : 5)} stroke="#334155" strokeWidth="0.7" />}
      {extY2 !== undefined && <line x1={right} y1={extY2} x2={right} y2={y + (y < extY2 ? -5 : 5)} stroke="#334155" strokeWidth="0.7" />}
      <line x1={left} y1={y} x2={right} y2={y} stroke="#334155" strokeWidth="0.8" />
      <polygon points={`${left},${y} ${left + 6},${y - 2.3} ${left + 6},${y + 2.3}`} fill="#334155" />
      <polygon points={`${right},${y} ${right - 6},${y - 2.3} ${right - 6},${y + 2.3}`} fill="#334155" />
      <rect x={mid - bw / 2} y={y - 7 + labelOffset} width={bw} height={12.5} fill="#ffffff" />
      <text x={mid} y={y + 2.5 + labelOffset} textAnchor="middle" fontSize="9.5" fill="#1e293b">{label}</text>
    </g>
  )
}

export function DimV({ y1, y2, x, label, extX1, extX2 }) {
  const mid = (y1 + y2) / 2
  const top = Math.min(y1, y2)
  const bot = Math.max(y1, y2)
  const bw = Math.max(36, label.length * 5.7 + 8)
  return (
    <g fontFamily="Arial, sans-serif" fontSize="9.5" fill="#1e293b">
      {extX1 !== undefined && <line x1={extX1} y1={top} x2={x + (x < extX1 ? -5 : 5)} y2={top} stroke="#334155" strokeWidth="0.7" />}
      {extX2 !== undefined && <line x1={extX2} y1={bot} x2={x + (x < extX2 ? -5 : 5)} y2={bot} stroke="#334155" strokeWidth="0.7" />}
      <line x1={x} y1={top} x2={x} y2={bot} stroke="#334155" strokeWidth="0.8" />
      <polygon points={`${x},${top} ${x - 2.3},${top + 6} ${x + 2.3},${top + 6}`} fill="#334155" />
      <polygon points={`${x},${bot} ${x - 2.3},${bot - 6} ${x + 2.3},${bot - 6}`} fill="#334155" />
      <rect x={x - bw / 2} y={mid - 6.2} width={bw} height={12.4} fill="#ffffff" />
      <text x={x} y={mid + 3.2} textAnchor="middle" fontSize="9.2" fill="#1e293b">{label}</text>
    </g>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════════
   FULL ENGINEERING CAD DRAWING SHEET — BOLT-1420 GRAPHICS CARD (DWG 20001)
   ═══════════════════════════════════════════════════════════════════════════════ */
export function GPUCardFullSheet({ part }) {
  return (
    <g>
      {/* ── TOP-LEFT: FULL PLAN VIEW (TOP OF BOLT-1420 CARD) ── */}
      <g transform="translate(88, 102)">
        {/* Centerlines */}
        <line x1="215" y1="-28" x2="215" y2="215" stroke="#475569" strokeWidth="0.7" strokeDasharray="16,4,3,4" />
        <line x1="-18" y1="88" x2="452" y2="88" stroke="#475569" strokeWidth="0.7" strokeDasharray="16,4,3,4" />

        {/* Main 16-Layer FR4 PCB Outline */}
        <rect x="26" y="10" width="382" height="156" rx="4" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        {/* Mounting Standoff Holes (4x corners) */}
        {[[38, 22], [396, 22], [38, 154], [396, 154]].map(([hx, hy], i) => (
          <g key={`mh-${i}`}>
            <circle cx={hx} cy={hy} r="6.5" fill="none" stroke="#111827" strokeWidth="1.1" />
            <circle cx={hx} cy={hy} r="3.4" fill="none" stroke="#334155" strokeWidth="0.9" />
          </g>
        ))}

        {/* Left Front I/O Bracket Plate + Dual 800G QSFP-DD Cages + Heatsink Fins */}
        <rect x="12" y="2" width="12" height="174" fill="#e2e8f0" stroke="#111827" strokeWidth="1.6" />
        {[24, 68].map((cy, i) => (
          <g key={`qsfp-${i}`}>
            <rect x="28" y={cy} width="46" height="36" fill="#f8fafc" stroke="#111827" strokeWidth="1.3" />
            <line x1="28" y1={cy + 8} x2="74" y2={cy + 8} stroke="#475569" strokeWidth="0.7" />
            <line x1="28" y1={cy + 16} x2="74" y2={cy + 16} stroke="#475569" strokeWidth="0.7" />
            <line x1="28" y1={cy + 24} x2="74" y2={cy + 24} stroke="#475569" strokeWidth="0.7" />
            <text x="51" y={cy + 33} textAnchor="middle" fontSize="6" fontFamily="Arial, sans-serif" fontWeight="700" fill="#1e293b">QSFP-DD</text>
          </g>
        ))}
        {/* RJ45 Mgmt Port */}
        <rect x="28" y="114" width="38" height="24" fill="#f1f5f9" stroke="#111827" strokeWidth="1.2" />
        <text x="47" y="129" textAnchor="middle" fontSize="5.8" fontFamily="Arial, sans-serif" fill="#1e293b">1G MGMT</text>

        {/* Left Stepped HBM3e Mezzanine Module (48GB — 8 dies) */}
        <rect x="92" y="26" width="54" height="124" rx="2" fill="#f8fafc" stroke="#111827" strokeWidth="1.4" />
        {[0, 1].map(col => [0, 1, 2, 3].map(row => (
          <rect key={`hl-${col}-${row}`} x={98 + col * 23} y={35 + row * 27} width={18} height={21} fill="#cbd5e1" stroke="#334155" strokeWidth="0.8" />
        )))}
        <text x="119" y="144" textAnchor="middle" fontSize="5.8" fontWeight="700" fontFamily="Arial, sans-serif" fill="#0f172a">HBM3e 48G</text>

        {/* Central BOLT-1420 Monolithic ASIC & Vapor Chamber Lid */}
        <rect x="160" y="34" width="110" height="108" rx="4" fill="#e2e8f0" stroke="#111827" strokeWidth="1.8" />
        <rect x="168" y="42" width="94" height="92" rx="2" fill="#f8fafc" stroke="#334155" strokeWidth="1.1" />
        {/* Laser-etched Lightning Bolt + Label */}
        <polygon points="216,56 209,75 217,75 211,94 224,72 216,72" fill="#1e293b" />
        <text x="215" y="109" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="Arial, sans-serif" fill="#0f172a">B O L T</text>
        <text x="215" y="120" textAnchor="middle" fontSize="7.2" fontWeight="600" fontFamily="Arial, sans-serif" fill="#334155">1420-000 • 742 mm²</text>
        {/* Retention spring screws */}
        {[[165, 39], [265, 39], [165, 137], [265, 137]].map(([sx, sy], i) => (
          <circle key={`rs-${i}`} cx={sx} cy={sy} r="3" fill="#fff" stroke="#111827" strokeWidth="0.9" />
        ))}

        {/* Right Stepped HBM3e Mezzanine Module (48GB — 8 dies) */}
        <rect x="284" y="26" width="54" height="124" rx="2" fill="#f8fafc" stroke="#111827" strokeWidth="1.4" />
        {[0, 1].map(col => [0, 1, 2, 3].map(row => (
          <rect key={`hr-${col}-${row}`} x={290 + col * 23} y={35 + row * 27} width={18} height={21} fill="#cbd5e1" stroke="#334155" strokeWidth="0.8" />
        )))}
        <text x="311" y="144" textAnchor="middle" fontSize="5.8" fontWeight="700" fontFamily="Arial, sans-serif" fill="#0f172a">HBM3e 48G</text>

        {/* 16-Phase Digital VRM Inductors + Polymer Capacitors */}
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={`vrm-${i}`}>
            <rect x="348" y={20 + i * 16.5} width="14" height="12" fill="#94a3b8" stroke="#111827" strokeWidth="0.9" />
            <circle cx="370" cy={26 + i * 16.5} r="5.2" fill="#ffffff" stroke="#111827" strokeWidth="0.9" />
          </g>
        ))}

        {/* Dual Rear 48V DC Vertical Power Terminal Blocks */}
        <rect x="383" y="34" width="22" height="44" fill="#e2e8f0" stroke="#111827" strokeWidth="1.4" />
        <rect x="383" y="94" width="22" height="44" fill="#e2e8f0" stroke="#111827" strokeWidth="1.4" />
        <text x="394" y="59" textAnchor="middle" fontSize="6" fontWeight="700" fill="#1e293b" transform="rotate(-90 394 59)">48V DC-A</text>
        <text x="394" y="119" textAnchor="middle" fontSize="6" fontWeight="700" fill="#1e293b" transform="rotate(-90 394 119)">48V DC-B</text>

        {/* PCIe 5.0 x16 Gold Edge Connector (bottom) */}
        <rect x="86" y="166" width="168" height="18" fill="#fef3c7" stroke="#111827" strokeWidth="1.4" />
        <rect x="116" y="166" width="6" height="18" fill="#ffffff" stroke="#111827" strokeWidth="1.1" />
        {Array.from({ length: 24 }).map((_, i) => {
          const px = 91 + i * 6.6
          if (px > 113 && px < 123) return null
          return <line key={`gf-${i}`} x1={px} y1="168" x2={px} y2="182" stroke="#b45309" strokeWidth="1.4" />
        })}

        {/* Cutting Plane A-A */}
        <line x1="-8" y1="88" x2="438" y2="88" stroke="#111827" strokeWidth="1.1" strokeDasharray="16,4,3,4" />
        <line x1="-8" y1="88" x2="-8" y2="56" stroke="#111827" strokeWidth="1.4" />
        <polygon points="-8,56 -12.5,65 -3.5,65" fill="#111827" />
        <text x="-18" y="60" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif">A</text>
        <line x1="438" y1="88" x2="438" y2="56" stroke="#111827" strokeWidth="1.4" />
        <polygon points="438,56 433.5,65 442.5,65" fill="#111827" />
        <text x="444" y="60" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif">A</text>

        {/* Dimensions */}
        <DimH x1={26} x2={408} y={-18} label="267.0 ±0.2" extY1={10} extY2={10} />
        <DimV y1={10} y2={166} x={456} label="111.2 ±0.15" extX1={408} extX2={408} />
        <DimH x1={86} x2={254} y={204} label="PCIe 5.0 x16 (89.0 mm)" extY1={184} extY2={184} />
        <DatumBox x={-32} y={136} letter="A" lineDir="right" />
        <DatumBox x={215} y={-40} letter="B" lineDir="down" />

        {/* GD&T Callouts */}
        <polyline points="260,36 286,-28 312,-28" fill="none" stroke="#111827" strokeWidth="0.95" />
        <GDTFrame x={312} y={-38} cells={[{ t: '⏥', w: 22, size: 12 }, { t: '0.025', w: 40 }]} />
        <polyline points="396,154 416,204 432,204" fill="none" stroke="#111827" strokeWidth="0.95" />
        <GDTFrame x={432} y={193} cells={[
          { t: '⌖', w: 22, size: 12 }, { t: 'Ø 0.10 Ⓜ', w: 54 }, { t: 'A', w: 18, bold: true }, { t: 'B', w: 18, bold: true },
        ]} />
        <text x="215" y="226" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
          TOP PLAN VIEW (BOLT-1420 ACCELERATOR CARD) — SCALE 1 : 2
        </text>
      </g>

      {/* ── TOP-CENTER: DETAIL C (PCIe 5.0 Finger / Microchannel Fin Pitch) ── */}
      <g transform="translate(650, 102)">
        <text x="28" y="-12" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
          DETAIL C
        </text>
        <text x="28" y="3" textAnchor="middle" fontSize="10.5" fontFamily="Arial, sans-serif" fill="#1e293b">
          SCALE 4 : 1
        </text>
        <clipPath id="gpuDetailClip"><circle cx="28" cy="60" r="46" /></clipPath>
        <circle cx="28" cy="60" r="46" fill="#fff" stroke="#111827" strokeWidth="1.3" strokeDasharray="8,4" />
        <g clipPath="url(#gpuDetailClip)">
          <rect x="-24" y="72" width="108" height="44" fill="url(#hatch45)" stroke="#111827" strokeWidth="1.4" />
          {[0, 1, 2, 3, 4, 5].map(i => (
            <rect key={`fin-${i}`} x={-8 + i * 13} y="24" width="6.5" height="48" fill="#cbd5e1" stroke="#111827" strokeWidth="1.1" />
          ))}
        </g>
        <polyline points="42,46 86,32 108,32" fill="none" stroke="#111827" strokeWidth="0.95" />
        <text x="112" y="35" fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#1e293b">0.35mm Fin Pitch</text>
        <text x="112" y="48" fontSize="8.8" fontFamily="Arial, sans-serif" fill="#475569">0.15mm Skived Cu</text>
        <GDTFrame x="82" y="72" cells={[{ t: '⫽', w: 22, size: 12 }, { t: '0.02', w: 34 }, { t: 'A', w: 18, bold: true }]} />
      </g>

      {/* ── TOP-RIGHT: SHADED ISOMETRIC 3D CAD GPU CARD ── */}
      <g transform="translate(860, 74)">
        {/* PCB isometric slab */}
        <polygon points="18,124 176,34 300,104 142,194" fill="url(#isoTop)" stroke="#1e293b" strokeWidth="1.4" />
        <polygon points="18,124 142,194 142,206 18,136" fill="url(#isoLeft)" stroke="#1e293b" strokeWidth="1.3" />
        <polygon points="142,194 300,104 300,116 142,206" fill="url(#isoRight)" stroke="#1e293b" strokeWidth="1.3" />
        {/* PCIe Gold Edge Fingers */}
        <polygon points="48,153 118,192 118,202 48,163" fill="#fde68a" stroke="#92400e" strokeWidth="1.1" />
        {/* BOLT-1420 Raised Vapor Chamber Lid */}
        <polygon points="116,102 174,69 224,97 166,130" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.4" />
        <polygon points="116,102 166,130 166,144 116,116" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.2" />
        <polygon points="166,130 224,97 224,111 166,144" fill="#64748b" stroke="#1e293b" strokeWidth="1.2" />
        {/* Dual HBM3e Mezzanine Modules */}
        <polygon points="78,120 108,103 136,119 106,136" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.1" />
        <polygon points="196,54 224,38 252,54 224,70" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.1" />
        {/* Front QSFP-DD Heatsink Block */}
        <polygon points="34,104 66,86 92,100 60,118" fill="#64748b" stroke="#1e293b" strokeWidth="1.1" />
        <polygon points="34,104 60,118 60,136 34,122" fill="#475569" stroke="#1e293b" strokeWidth="1.1" />
        {/* Rear 48V Power Blocks */}
        <polygon points="244,74 266,61 284,71 262,84" fill="#475569" stroke="#1e293b" strokeWidth="1.1" />
        <polygon points="244,74 262,84 262,102 244,92" fill="#334155" stroke="#1e293b" strokeWidth="1.1" />
        <text x="160" y="232" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#475569">
          ISOMETRIC VIEW (NTS) — {part.shortName.toUpperCase()}
        </text>
      </g>

      {/* ── BOTTOM-LEFT: FRONT / EDGE ELEVATION ── */}
      <g transform="translate(88, 392)">
        {/* Front Edge Bracket */}
        <rect x="12" y="18" width="12" height="92" fill="#cbd5e1" stroke="#111827" strokeWidth="1.5" />
        {/* Main PCB thickness */}
        <rect x="24" y="84" width="384" height="10" fill="#e2e8f0" stroke="#111827" strokeWidth="1.5" />
        {/* PCIe Edge Connector */}
        <rect x="86" y="94" width="168" height="16" fill="#fef3c7" stroke="#111827" strokeWidth="1.3" />
        {/* QSFP-DD Heatsink Stack */}
        <rect x="28" y="34" width="46" height="50" fill="none" stroke="#111827" strokeWidth="1.4" />
        {[0, 1, 2, 3, 4].map(i => (
          <line key={`hf-${i}`} x1={34 + i * 8} y1="34" x2={34 + i * 8} y2="84" stroke="#475569" strokeWidth="0.9" />
        ))}
        {/* Stepped HBM Mezzanines */}
        <rect x="92" y="60" width="54" height="24" fill="#f8fafc" stroke="#111827" strokeWidth="1.3" />
        <rect x="284" y="60" width="54" height="24" fill="#f8fafc" stroke="#111827" strokeWidth="1.3" />
        {/* Central BOLT-1420 Vapor Chamber + Cold Plate */}
        <rect x="160" y="36" width="110" height="48" fill="#f1f5f9" stroke="#111827" strokeWidth="1.6" />
        <line x1="160" y1="60" x2="270" y2="60" stroke="#334155" strokeWidth="1" strokeDasharray="5,3" />
        {/* 48V Power Blocks */}
        <rect x="383" y="42" width="22" height="42" fill="#cbd5e1" stroke="#111827" strokeWidth="1.4" />
        <rect x="348" y="68" width="28" height="16" fill="#94a3b8" stroke="#111827" strokeWidth="1.2" />

        <DimV y1={34} y2={110} x={-16} label="39.8 ±0.2" extX1={28} extX2={86} />
        <DimH x1={24} x2={408} y={136} label="267.0 ±0.2 (PCB LENGTH)" extY1={94} extY2={94} />
        <DimH x1={160} x2={270} y={16} label="78.0 COLD PLATE" extY1={36} extY2={36} />
        <text x="215" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
          FRONT EDGE ELEVATION — SCALE 1 : 2
        </text>
      </g>

      {/* ── BOTTOM-CENTER: SECTION A-A (CROSS-HATCHED DIE + COLD PLATE + MICROCHANNELS) ── */}
      <g transform="translate(88, 594)">
        {/* PCB Cross-Section */}
        <rect x="24" y="64" width="384" height="14" fill="url(#hatchNeg45)" stroke="#111827" strokeWidth="1.4" />
        {/* BGA Solder Balls */}
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={`bga-${i}`} cx={166 + i * 7.5} cy="60" r="2.2" fill="#334155" />
        ))}
        {/* BOLT-1420 Silicon Die */}
        <rect x="160" y="47" width="110" height="10" fill="#94a3b8" stroke="#111827" strokeWidth="1.3" />
        {/* TIM Thermal Interface Layer */}
        <rect x="160" y="43" width="110" height="4" fill="#1e293b" />
        {/* Cross-Hatched Copper Cold Plate Shell */}
        <path
          d="M 140,8 L 290,8 L 290,43 L 140,43 Z"
          fill="url(#hatch45)"
          stroke="#111827"
          strokeWidth="1.5"
        />
        {/* Internal Liquid Microchannel Cavity */}
        <rect x="158" y="18" width="114" height="18" fill="#ffffff" stroke="#111827" strokeWidth="1.2" />
        {Array.from({ length: 15 }).map((_, i) => (
          <rect key={`mc-${i}`} x={162 + i * 7.4} y="22" width="3" height="14" fill="#475569" />
        ))}
        {/* Detail C Reference Circle */}
        <circle cx="242" cy="27" r="22" fill="none" stroke="#111827" strokeWidth="1.1" strokeDasharray="5,3" />
        <polyline points="215,18 320,-4 345,-4" fill="none" stroke="#111827" strokeWidth="0.95" />
        <text x="348" y="0" fontSize="9.2" fontWeight="700" fontFamily="Arial, sans-serif" fill="#1e293b">PG25 Microchannel</text>
        <text x="348" y="12" fontSize="8.5" fontFamily="Arial, sans-serif" fill="#475569">Flow: 2.8 L/min</text>
        <DimV y1={8} y2={78} x={112} label="18.2 MAX" extX1={140} extX2={140} />
        <text x="215" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
          {part.sectionTitle} — {part.sectionScale} (DIE + COLD PLATE)
        </text>
      </g>

      {/* ── MIDDLE-RIGHT NOTE BLOCK (above Title Block) ── */}
      <g transform="translate(560, 392)" fontFamily="Arial, sans-serif">
        <rect x="0" y="0" width="176" height="148" fill="#f8fafc" stroke="#111827" strokeWidth="1.2" />
        <text x="10" y="18" fontSize="9.5" fontWeight="800" fill="#0f172a">ASSEMBLY BOM CALLOUTS</text>
        <line x1="0" y1="26" x2="176" y2="26" stroke="#111827" strokeWidth="0.9" />
        {[
          '1. BOLT-1420 Tensor ASIC (4NP)',
          '2. 2× 48GB HBM3e Mezzanine',
          '3. 16+4 Phase Digital VRM',
          '4. 2× 800G QSFP-DD Cages',
          '5. 2× 48V DC Terminal Blocks',
          '6. Cu Microchannel Cold Plate',
          '7. PCIe 5.0 x16 Gold Fingers',
          '8. TDP: 700W • Peak 1980 TFLOPS',
        ].map((line, i) => (
          <text key={i} x="10" y={42 + i * 13} fontSize="7.8" fill="#1e293b">{line}</text>
        ))}
      </g>
    </g>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════════
   FULL ENGINEERING CAD DRAWING SHEET — 42U DATA CENTER SERVER RACK (DWG 20002)
   ═══════════════════════════════════════════════════════════════════════════════ */
export function DCServerFullSheet({ part }) {
  return (
    <g>
      {/* ── LEFT: FULL FRONT ELEVATION (42U LIQUID-COOLED SERVER RACK) ── */}
      <g transform="translate(88, 92)">
        {/* Outer 42U Rack Frame */}
        <rect x="28" y="20" width="176" height="476" fill="#ffffff" stroke="#111827" strokeWidth="2.0" />
        {/* Inner EIA-310 Rails */}
        <rect x="42" y="34" width="148" height="444" fill="#f8fafc" stroke="#334155" strokeWidth="1.2" />
        {/* Seismic Plinth & Leveling Feet */}
        <rect x="22" y="496" width="188" height="22" fill="#cbd5e1" stroke="#111827" strokeWidth="1.6" />
        <rect x="34" y="518" width="22" height="10" fill="#475569" stroke="#111827" strokeWidth="1.2" />
        <rect x="176" y="518" width="22" height="10" fill="#475569" stroke="#111827" strokeWidth="1.2" />

        {/* Overhead Pipe Penetration Collars */}
        <rect x="52" y="0" width="26" height="20" fill="#cbd5e1" stroke="#111827" strokeWidth="1.3" />
        <rect x="154" y="0" width="26" height="20" fill="#cbd5e1" stroke="#111827" strokeWidth="1.3" />

        {/* Top-of-Rack 2× 800G Spine Switches */}
        {[40, 66].map((sy, i) => (
          <g key={`sw-${i}`}>
            <rect x="46" y={sy} width="140" height="22" fill="#e2e8f0" stroke="#111827" strokeWidth="1.2" />
            {Array.from({ length: 12 }).map((_, p) => (
              <rect key={p} x={52 + p * 10} y={sy + 6} width="7" height="10" fill="#475569" />
            ))}
          </g>
        ))}
        <text x="116" y="102" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#334155">
          ToR 800G NVSWITCH FABRIC
        </text>

        {/* 6× 4U Liquid-Cooled GPU SXM Compute Sleds */}
        {Array.from({ length: 6 }).map((_, i) => {
          const y = 114 + i * 58
          return (
            <g key={`sled-${i}`}>
              <rect x="46" y={y} width="140" height="50" fill="#ffffff" stroke="#111827" strokeWidth="1.4" />
              {/* Left & Right Cam Latches */}
              <rect x="49" y={y + 6} width="7" height="38" fill="#cbd5e1" stroke="#111827" strokeWidth="0.9" />
              <rect x="176" y={y + 6} width="7" height="38" fill="#cbd5e1" stroke="#111827" strokeWidth="0.9" />
              {/* Perforated intake slots */}
              {Array.from({ length: 8 }).map((_, j) => (
                <line key={j} x1={64 + j * 12} y1={y + 10} x2={64 + j * 12} y2={y + 40} stroke="#64748b" strokeWidth="1.1" strokeDasharray="3,2" />
              ))}
              {/* Front QDC indicator + Label */}
              <circle cx="166" cy={y + 14} r="3" fill="#0f172a" />
              <text x="114" y={y + 46} textAnchor="middle" fontSize="6" fontWeight="700" fontFamily="Arial, sans-serif" fill="#1e293b">
                4U GPU SLED #{i + 1} (8× SXM)
              </text>
            </g>
          )
        })}

        {/* Vertical Dual Redundant PDUs (inside side rails) */}
        <rect x="30" y="38" width="10" height="438" fill="#94a3b8" stroke="#111827" strokeWidth="1" />
        <rect x="192" y="38" width="10" height="438" fill="#94a3b8" stroke="#111827" strokeWidth="1" />

        {/* Cutting Plane A-A */}
        <line x1="116" y1="-16" x2="116" y2="544" stroke="#111827" strokeWidth="1.1" strokeDasharray="16,4,3,4" />
        <line x1="116" y1="-16" x2="88" y2="-16" stroke="#111827" strokeWidth="1.4" />
        <polygon points="88,-16 97,-20.5 97,-11.5" fill="#111827" />
        <text x="78" y="-12" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif">A</text>
        <line x1="116" y1="544" x2="88" y2="544" stroke="#111827" strokeWidth="1.4" />
        <polygon points="88,544 97,539.5 97,548.5" fill="#111827" />
        <text x="78" y="548" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif">A</text>

        {/* Dimensions & GD&T */}
        <DimV y1={20} y2={518} x={-16} label="2150 ±1.5" extX1={28} extX2={22} />
        <DimH x1={28} x2={204} y={554} label="800 ±0.8 (42U WIDTH)" extY1={518} extY2={518} />
        <DatumBox x={116} y={576} letter="A" lineDir="up" />
        <polyline points="204,116 232,116" fill="none" stroke="#111827" strokeWidth="0.95" />
        <GDTFrame x={232} y={105} cells={[{ t: '⟂', w: 22, size: 12 }, { t: '0.50', w: 34 }, { t: 'A', w: 18, bold: true }]} />

        <text x="116" y="608" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
          FRONT ELEVATION (42U RACK) — SCALE 1 : 10
        </text>
      </g>

      {/* ── CENTER: SECTION A-A (SIDE CUTAWAY WITH MANIFOLDS, QDC & BUSBAR) ── */}
      <g transform="translate(362, 92)">
        {/* Outer Cross-Hatched Frame Walls */}
        <rect x="26" y="20" width="212" height="12" fill="url(#hatch45)" stroke="#111827" strokeWidth="1.4" />
        <rect x="26" y="496" width="212" height="22" fill="url(#hatch45)" stroke="#111827" strokeWidth="1.5" />
        <rect x="26" y="20" width="10" height="476" fill="url(#hatch45)" stroke="#111827" strokeWidth="1.3" />
        <rect x="228" y="20" width="10" height="476" fill="url(#hatch45)" stroke="#111827" strokeWidth="1.3" />

        {/* Vertical Supply (Blue-outlined) & Return (Solid) Liquid Manifolds */}
        <rect x="190" y="6" width="12" height="482" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.4" />
        <rect x="208" y="6" width="12" height="482" fill="#ffedd5" stroke="#b45309" strokeWidth="1.4" />
        {/* 48V Copper Rear Busbar */}
        <rect x="176" y="34" width="6" height="454" fill="#fde68a" stroke="#92400e" strokeWidth="1.2" />

        {/* 6× Cutaway GPU Sleds with Internal Cold Plates + Blind-Mate QDC Couplings */}
        {Array.from({ length: 6 }).map((_, i) => {
          const y = 114 + i * 58
          return (
            <g key={`cut-sled-${i}`}>
              <rect x="44" y={y} width="126" height="50" fill="#f8fafc" stroke="#111827" strokeWidth="1.3" />
              {/* Internal Cold Plates */}
              <rect x="64" y={y + 12} width="38" height="16" fill="url(#hatchNeg45)" stroke="#111827" strokeWidth="1.1" />
              <rect x="114" y={y + 12} width="38" height="16" fill="url(#hatchNeg45)" stroke="#111827" strokeWidth="1.1" />
              {/* QDC Blind-Mate Connectors to Manifolds */}
              <rect x="170" y={y + 16} width="20" height="8" fill="#0ea5e9" stroke="#111827" strokeWidth="0.9" />
              <rect x="170" y={y + 28} width="38" height="8" fill="#f97316" stroke="#111827" strokeWidth="0.9" />
              <text x="106" y={y + 42} textAnchor="middle" fontSize="6.2" fontFamily="Arial, sans-serif" fill="#334155">COLD PLATES + NVSWITCH</text>
            </g>
          )
        })}

        {/* Detail C Reference Circle on QDC coupling */}
        <circle cx="186" cy="246" r="24" fill="none" stroke="#111827" strokeWidth="1.2" strokeDasharray="5,3" />
        <line x1="208" y1="238" x2="256" y2="210" stroke="#111827" strokeWidth="0.95" />
        <text x="260" y="213" fontSize="8.8" fontWeight="700" fontFamily="Arial, sans-serif" fill="#0f172a">SEE DETAIL C</text>

        <DimH x1={26} x2={238} y={554} label="1200 ±1.0 (RACK DEPTH)" extY1={518} extY2={518} />
        <text x="132" y="608" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
          {part.sectionTitle} — {part.sectionScale}
        </text>
      </g>

      {/* ── TOP-CENTER/RIGHT: DETAIL C (Blind-Mate QDC & Rail) ── */}
      <g transform="translate(658, 92)">
        <text x="58" y="4" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">DETAIL C</text>
        <text x="58" y="18" textAnchor="middle" fontSize="10" fontFamily="Arial, sans-serif" fill="#1e293b">SCALE 2 : 1</text>
        <clipPath id="rackDetailClip"><circle cx="58" cy="76" r="46" /></clipPath>
        <circle cx="58" cy="76" r="46" fill="#fff" stroke="#111827" strokeWidth="1.3" strokeDasharray="8,4" />
        <g clipPath="url(#rackDetailClip)">
          <rect x="12" y="54" width="44" height="44" fill="url(#hatch45)" stroke="#111827" strokeWidth="1.4" />
          <rect x="56" y="62" width="44" height="28" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.4" />
          <line x1="56" y1="62" x2="56" y2="90" stroke="#111827" strokeWidth="2.4" />
        </g>
        <text x="58" y="138" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="Arial, sans-serif" fill="#1e293b">
          Blind-Mate QDC Seal
        </text>
        <GDTFrame x="14" y="146" cells={[{ t: '◎', w: 20, size: 11 }, { t: 'Ø 0.15', w: 38 }, { t: 'A', w: 18, bold: true }]} />
      </g>

      {/* ── TOP-RIGHT: SHADED ISOMETRIC 3D CAD 42U SERVER RACK ── */}
      <g transform="translate(886, 56)">
        {/* Isometric Rack Box */}
        <polygon points="56,36 146,-6 218,32 128,74" fill="url(#isoTop)" stroke="#1e293b" strokeWidth="1.4" />
        <polygon points="56,36 128,74 128,256 56,218" fill="url(#isoLeft)" stroke="#1e293b" strokeWidth="1.4" />
        <polygon points="128,74 218,32 218,214 128,256" fill="url(#isoRight)" stroke="#1e293b" strokeWidth="1.4" />
        {/* 6 stacked server tray faces on left isometric face */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`it-${i}`} x1="62" y1={68 + i * 26} x2="122" y2={99 + i * 26} stroke="#1e293b" strokeWidth="1.3" />
        ))}
        {/* Top Supply & Return Risers */}
        <ellipse cx="146" cy="24" rx="10" ry="6" fill="#0ea5e9" stroke="#1e293b" strokeWidth="1.1" />
        <ellipse cx="174" cy="36" rx="10" ry="6" fill="#f97316" stroke="#1e293b" strokeWidth="1.1" />
        <text x="136" y="278" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#475569">
          ISOMETRIC VIEW (NTS) — 42U RACK
        </text>
      </g>

      {/* ── MIDDLE-RIGHT: TOP PLAN VIEW (FOOTPRINT & AIRFLOW) ── */}
      <g transform="translate(658, 344)">
        <rect x="26" y="20" width="144" height="172" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
        <rect x="40" y="34" width="116" height="144" fill="#f8fafc" stroke="#64748b" strokeWidth="1" strokeDasharray="5,3" />
        {/* Anchor bolt slots */}
        {[[34, 28], [162, 28], [34, 184], [162, 184]].map(([ax, ay], i) => (
          <circle key={`ab-${i}`} cx={ax} cy={ay} r="4" fill="#cbd5e1" stroke="#111827" strokeWidth="1" />
        ))}
        {/* Rear manifold circles */}
        <circle cx="132" cy="154" r="10" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.3" />
        <circle cx="132" cy="126" r="10" fill="#ffedd5" stroke="#b45309" strokeWidth="1.3" />
        <text x="98" y="96" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="Arial, sans-serif" fill="#334155">COLD AISLE →</text>
        <text x="98" y="110" textAnchor="middle" fontSize="7.2" fontFamily="Arial, sans-serif" fill="#64748b">19" EIA-310 RAILS</text>
        <text x="98" y="210" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#111827">
          TOP PLAN VIEW (FOOTPRINT)
        </text>
      </g>
    </g>
  )
}
