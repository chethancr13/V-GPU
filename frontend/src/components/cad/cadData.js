// Engineering CAD, Fluid (CFD), and Pipe/Structural Stress (FEA) Dataset
// for GPU Direct-to-Chip Cooling & Data Center Infrastructure

// ─── ANSYS-STYLE DISCRETE 13-BAND CONTOUR RAMP (Matches Reference Images 1 & 2) ───
export const FEA_PALETTE = [
  '#0000cc', // 0  - deep blue (Min)
  '#0044ff', // 1  - royal blue
  '#0088ff', // 2  - azure blue
  '#00ccff', // 3  - cyan
  '#00e5bb', // 4  - aqua green
  '#00cc66', // 5  - emerald green
  '#33dd22', // 6  - bright green
  '#99ee00', // 7  - lime yellow
  '#ffee00', // 8  - yellow
  '#ffbb00', // 9  - amber
  '#ff7700', // 10 - orange
  '#ee1100', // 11 - red (Max)
  '#b8b8b8', // 12 - overflow grey (>= limit)
]

/**
 * Map a normalized value [0..1] to the discrete ANSYS jet contour color.
 * @param {number} t normalized value (0 = min, 1 = max)
 * @param {boolean} discrete whether to snap to discrete bands
 * @returns {string} hex color
 */
export function sampleFEAColor(t, discrete = true) {
  const clamped = Math.max(0, Math.min(1, t))
  if (discrete) {
    const idx = Math.min(FEA_PALETTE.length - 2, Math.floor(clamped * (FEA_PALETTE.length - 1)))
    return FEA_PALETTE[idx]
  }
  const scaled = clamped * (FEA_PALETTE.length - 2)
  const low = Math.floor(scaled)
  const high = Math.min(FEA_PALETTE.length - 2, low + 1)
  const f = scaled - low
  const c1 = parseInt(FEA_PALETTE[low].slice(1), 16)
  const c2 = parseInt(FEA_PALETTE[high].slice(1), 16)
  const r = Math.round(((c1 >> 16) & 255) * (1 - f) + ((c2 >> 16) & 255) * f)
  const g = Math.round(((c1 >> 8) & 255) * (1 - f) + ((c2 >> 8) & 255) * f)
  const b = Math.round((c1 & 255) * (1 - f) + (c2 & 255) * f)
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}

// ─── ANALYSIS MODES ───
export const ANALYSIS_MODES = {
  stress_ratio: {
    id: 'stress_ratio',
    label: 'Pipe Stress Ratio 3',
    shortLabel: 'Stress Ratio',
    headerPrefix: '1: ASME B31.3 Check | +3.5 bar Hydrotest LC | Final',
    expression: 'RES206',
    time: '3',
    unit: '',
    min: 0.2577,
    max: 0.856,
    scaleMax: 1.0,
    decimals: 4,
    description: 'Combined hoop, axial, and bending stress ratio per ASME B31.3 Process Piping code (< 1.0 PASS).',
  },
  von_mises: {
    id: 'von_mises',
    label: 'Von Mises Stress (MPa)',
    shortLabel: 'Von Mises',
    headerPrefix: '2: Static Structural FEA | Thermal + Pressure Load | Final',
    expression: 'EQV_STRESS',
    time: '2',
    unit: 'MPa',
    min: 24.5,
    max: 178.4,
    scaleMax: 220.0,
    decimals: 1,
    description: 'Equivalent Von Mises stress distribution across copper/SS316L manifolds, elbows, and rack supports.',
  },
  fluid_velocity: {
    id: 'fluid_velocity',
    label: 'Coolant Velocity (m/s)',
    shortLabel: 'CFD Velocity',
    headerPrefix: '3: CFD k-ε Turbulence | PG25 Glycol Loop | Steady',
    expression: 'VEL_MAG',
    time: '120',
    unit: 'm/s',
    min: 0.42,
    max: 3.18,
    scaleMax: 3.6,
    decimals: 2,
    description: 'Internal PG25 coolant velocity magnitude through headers, quick-disconnect valves, and GPU cold plates.',
  },
  thermal: {
    id: 'thermal',
    label: 'Coolant Temperature (°C)',
    shortLabel: 'Thermal CHT',
    headerPrefix: '4: Conjugate Heat Transfer | 700W/GPU Rack Load | Final',
    expression: 'TEMP_C',
    time: '300',
    unit: '°C',
    min: 18.2,
    max: 49.6,
    scaleMax: 56.0,
    decimals: 1,
    description: 'Supply-to-return coolant thermal gradient from chiller manifold (18°C) through GPU SXM cold plates (50°C).',
  },
  pressure: {
    id: 'pressure',
    label: 'Static Pressure (bar)',
    shortLabel: 'Pressure',
    headerPrefix: '5: Hydronic Loop Head | Dual CDU Pumps | Final',
    expression: 'PRES_BAR',
    time: '5',
    unit: 'bar',
    min: 1.45,
    max: 4.12,
    scaleMax: 4.8,
    decimals: 2,
    description: 'Static fluid pressure drop from CDU discharge header (4.1 bar) across microchannels to return riser (1.5 bar).',
  },
}

// ─── COMPLETE DATA CENTER & GPU CAD PART CATALOG (2 Primary Full Sheets + 10 Sub-Components) ───
export const CAD_PARTS = [
  {
    id: 'bolt_gpu_card',
    featured: true,
    dwgNo: '20001',
    rev: 'D',
    name: 'BOLT-1420 Full Graphics Card / AI Accelerator',
    shortName: 'Graphics Card (Full)',
    category: 'GPU Full Assembly',
    material: '16-Layer FR4 / C110 Cu / Al 6061-T6 / Ni',
    finish: 'ENIG Gold + Brushed Vapor Lid',
    massKg: 2.84,
    qty: 48,
    scale: '1:2',
    sheetType: 'gpu_card_full',
    color: '#76b900',
    explodeOffset: [0.0, 2.5, 1.4],
    dims: { length: '267.0 ±0.2 mm', width: '111.2 ±0.15 mm', height: '39.8 ±0.2 mm', die: '742 mm² Monolithic', bus: 'PCIe 5.0 x16' },
    fluid: { coolant: 'Direct-to-Chip PG25', flowLpm: 2.8, velocityMs: 3.18, reynolds: 4650, deltaPBar: 0.28, inletC: 24.0, outletC: 48.6, htc: 19450 },
    stress: { ratioMin: 0.194, ratioMax: 0.782, vonMisesMpa: 141.6, yieldMpa: 250, safetyFactor: 1.77, deflectionMm: 0.084, nodes: 142800, elements: 96400, maxLocation: 'Center BOLT-1420 die lid' },
    description: 'Full-assembly engineering blueprint for the BOLT-1420 AI Graphics Card featuring monolithic tensor ASIC, dual stepped 96GB HBM3e mezzanine modules, 16+4 phase digital VRM, dual 800G QSFP-DD transceivers, twin 48V DC power terminal blocks, and PCIe 5.0 x16 gold edge connector.',
    gdt: [
      { sym: '⏥', tol: '0.025', note: 'ASIC vapor chamber datum face' },
      { sym: '⫽', tol: '0.05 A', note: 'PCB mounting standoff plane' },
      { sym: '⌖', tol: 'Ø 0.10 Ⓜ A B C', note: 'PCIe edge connector & bracket holes' },
      { sym: '⟂', tol: '0.08 A', note: 'Front I/O QSFP-DD face plate' },
      { sym: '⌓', tol: '0.03 A', note: 'HBM3e mezzanine socket rails' },
      { sym: '◎', tol: 'Ø 0.04 A B', note: 'Retention spring-screw bosses (4×)' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 4 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 2 : 1',
    detailNote: '30μ Hard Gold PCIe Finger / Fin',
  },
  {
    id: 'dc_server_full',
    featured: true,
    dwgNo: '20002',
    rev: 'C',
    name: '42U Liquid-Cooled Data Center GPU Server Rack',
    shortName: 'Data Center Server (Full)',
    category: 'Server Full Assembly',
    material: 'ASTM A36 Steel / SS316L / Cu Busbar',
    finish: 'Matte Graphite RAL 7021 / Passivated',
    massKg: 1420.0,
    qty: 6,
    scale: '1:10',
    sheetType: 'dc_server_full',
    color: '#0284c7',
    explodeOffset: [2.2, 0.2, 0.0],
    dims: { length: '1200 ±1.0 mm', width: '800 ±0.8 mm', height: '2150 ±1.5 mm', rackU: '42U EIA-310-E', power: '82 kW / Rack Max' },
    fluid: { coolant: 'Secondary PG25 Manifold', flowLpm: 92.0, velocityMs: 2.05, reynolds: 58400, deltaPBar: 0.34, inletC: 18.4, outletC: 44.6, htc: 8240 },
    stress: { ratioMin: 0.168, ratioMax: 0.724, vonMisesMpa: 129.8, yieldMpa: 250, safetyFactor: 1.93, deflectionMm: 1.38, nodes: 184200, elements: 126500, maxLocation: 'Lower rack post & manifold tee' },
    description: 'Complete 42U liquid-cooled AI server rack assembly housing 6× 4U GPU SXM compute sleds, top-of-rack 800G spine switches, vertical dual-feed 48V busbar, redundant PDUs, stainless steel supply/return manifolds with blind-mate QDC couplings, and NEBS Zone 4 seismic base plinth.',
    gdt: [
      { sym: '⟂', tol: '0.50 A', note: 'Main vertical frame posts (4×)' },
      { sym: '⫽', tol: '0.40 A', note: '19" EIA-310 rack rail faces' },
      { sym: '⏥', tol: '0.35', note: 'Seismic floor anchor plinth' },
      { sym: '⌖', tol: 'Ø 0.30 Ⓜ A B', note: 'Server rail slide & QDC ports' },
      { sym: '◎', tol: 'Ø 0.15 A', note: 'Top pipe riser penetration collar' },
      { sym: '⌓', tol: '0.25 A', note: 'Rear perforated exhaust door' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 2 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 1 : 5',
    detailNote: 'Blind-Mate QDC & EIA Rail Mount',
  },
  {
    id: 'qdc_coupling',
    dwgNo: '20051',
    rev: 'C',
    name: 'Dripless Quick-Disconnect Coupling (QDC)',
    shortName: 'QDC Coupling',
    category: 'Fluid Loop',
    material: 'SS316L / Viton FKM Seal',
    finish: 'Electropolished Ra 0.4 μm',
    massKg: 0.42,
    qty: 48,
    scale: '1:1',
    sheetType: 'qdc_block',
    color: '#64748b',
    explodeOffset: [1.6, 0.2, 2.0],
    dims: { length: '60 ±0.05 mm', width: '20 ±0.05 mm', height: '24 ±0.04 mm', bore: 'Ø13.65 ±0.03 mm', thread: 'Pitch 6mm Sqr 3mm' },
    fluid: { coolant: 'PG25 Glycol-Water', flowLpm: 18.4, velocityMs: 2.15, reynolds: 32400, deltaPBar: 0.14, inletC: 21.4, outletC: 21.6, htc: 6820 },
    stress: { ratioMin: 0.2577, ratioMax: 0.856, vonMisesMpa: 178.4, yieldMpa: 290, safetyFactor: 1.63, deflectionMm: 0.042, nodes: 18420, elements: 11960, maxLocation: 'Upstream flange fillet' },
    description: 'Blind-mate self-sealing cross-bore coupling block connecting rack vertical manifolds to individual GPU SXM server sled loops with zero drip spillage.',
    gdt: [
      { sym: '⌓', tol: '0.02 A Ⓛ', note: 'Housing shoulder profile' },
      { sym: '◎', tol: 'Ø 0.01 C B A', note: 'Main bore concentricity' },
      { sym: '⟂', tol: '0.02 A B', note: 'Stem flange squareness' },
      { sym: '⫽', tol: 'A', note: 'Datum shoulder parallelism' },
      { sym: '⌖', tol: 'Ø 0.05 Ⓜ A Ⓜ B C', note: 'Cross-port true position' },
      { sym: '⏥', tol: '0.03 Ⓜ', note: 'Internal square thread root' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 2 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 2 : 1',
    detailNote: 'Sqr 3mm Helical Seal Groove (3)',
  },
  {
    id: 'manifold_riser',
    dwgNo: '20104',
    rev: 'B',
    name: 'CDU Main Supply & Return Riser Manifold',
    shortName: 'Riser Manifold',
    category: 'Fluid Loop',
    material: 'ASTM A312 TP316L Stainless',
    finish: 'Passivated Mill / Pickled',
    massKg: 38.6,
    qty: 4,
    scale: '1:5',
    sheetType: 'manifold_riser',
    color: '#0ea5e9',
    explodeOffset: [-3.2, 1.4, -0.4],
    dims: { length: '2150 ±1.0 mm', width: '168 ±0.5 mm', height: '2400 ±1.5 mm', bore: 'Ø88.9 ±0.25 mm', wall: '3.05 mm (Sch 10S)' },
    fluid: { coolant: 'PG25 Glycol-Water', flowLpm: 182.0, velocityMs: 1.94, reynolds: 91500, deltaPBar: 0.42, inletC: 18.2, outletC: 44.8, htc: 5410 },
    stress: { ratioMin: 0.214, ratioMax: 0.856, vonMisesMpa: 164.2, yieldMpa: 290, safetyFactor: 1.77, deflectionMm: 1.84, nodes: 42180, elements: 28640, maxLocation: 'Upper 90° elbow transition' },
    description: 'Primary vertical header and curved riser pipe routing chilled supply and hot return coolant between overhead chiller bridge, CDU, and rack manifolds.',
    gdt: [
      { sym: '⌖', tol: 'Ø 0.25 Ⓜ A B', note: 'Branch port circle' },
      { sym: '⟂', tol: '0.15 A', note: 'Weld-neck flange face' },
      { sym: '⌭', tol: '0.10', note: 'Header bore cylindricity' },
      { sym: '⫽', tol: '0.20 A', note: 'Branch collar datum' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 2 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 1 : 2',
    detailNote: 'Weld-Neck Flange Groove RF',
  },
  {
    id: 'gpu_cold_plate',
    dwgNo: '20218',
    rev: 'D',
    name: 'GPU SXM Microchannel Cold Plate Block',
    shortName: 'GPU Cold Plate',
    category: 'GPU Thermal',
    material: 'C11000 Oxygen-Free Copper / Ni-Plated',
    finish: 'Micro-Skived Fin 0.15 mm Pitch',
    massKg: 1.18,
    qty: 48,
    scale: '1:2',
    sheetType: 'cold_plate',
    color: '#d97706',
    explodeOffset: [0.2, 2.2, 0.8],
    dims: { length: '148 ±0.05 mm', width: '96 ±0.05 mm', height: '22 ±0.03 mm', finPitch: '0.35 ±0.01 mm', flatness: '0.015 mm' },
    fluid: { coolant: 'PG25 / Deionized Water', flowLpm: 2.8, velocityMs: 3.18, reynolds: 4650, deltaPBar: 0.28, inletC: 24.0, outletC: 41.2, htc: 19450 },
    stress: { ratioMin: 0.189, ratioMax: 0.742, vonMisesMpa: 132.8, yieldMpa: 250, safetyFactor: 1.88, deflectionMm: 0.028, nodes: 64500, elements: 43200, maxLocation: 'Center die thermal hotspot' },
    description: 'High-heat-flux direct-to-chip copper cold plate engineered for 700W–1200W AI GPU packages with dual-pass skived microchannels and brazed O-ring lid.',
    gdt: [
      { sym: '⏥', tol: '0.015', note: 'TIM mating base flatness' },
      { sym: '⫽', tol: '0.02 A', note: 'Top manifold mounting face' },
      { sym: '⌖', tol: 'Ø 0.05 Ⓜ A B C', note: 'Retention stud holes (4×)' },
      { sym: '⌓', tol: '0.03 A', note: 'Microchannel cavity floor' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 5 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 2 : 1',
    detailNote: '0.15mm Skived Fin Array',
  },
  {
    id: 'cdu_heat_exchanger',
    dwgNo: '20309',
    rev: 'A',
    name: 'CDU Brazed Plate Heat Exchanger Core',
    shortName: 'CDU Heat Exch.',
    category: 'Fluid Loop',
    material: 'SS316L / 99.9% Copper Braze',
    finish: '60° Chevron Corrugation',
    massKg: 64.5,
    qty: 2,
    scale: '1:5',
    sheetType: 'heat_exchanger',
    color: '#0d9488',
    explodeOffset: [-3.4, 0.3, 1.4],
    dims: { length: '620 ±0.5 mm', width: '286 ±0.4 mm', height: '540 ±0.5 mm', ports: '4× Ø60.3 mm Victaulic', plates: '112 Chevron Plates' },
    fluid: { coolant: 'Primary Water / Sec. PG25', flowLpm: 182.0, velocityMs: 1.42, reynolds: 14800, deltaPBar: 0.36, inletC: 18.0, outletC: 44.6, htc: 9120 },
    stress: { ratioMin: 0.241, ratioMax: 0.784, vonMisesMpa: 148.5, yieldMpa: 290, safetyFactor: 1.95, deflectionMm: 0.21, nodes: 51900, elements: 34800, maxLocation: 'Primary inlet brazed collar' },
    description: 'High-efficiency counterflow plate heat exchanger isolating facility chilled water loop from clean secondary GPU liquid cooling loop at 350 kW rating.',
    gdt: [
      { sym: '⟂', tol: '0.10 A', note: 'Front header port plate' },
      { sym: '⌖', tol: 'Ø 0.15 Ⓜ A B', note: 'Victaulic port centers (4×)' },
      { sym: '⏥', tol: '0.08', note: 'Mounting skid baseplate' },
      { sym: '◎', tol: 'Ø 0.10 A', note: 'Port nozzle concentricity' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 3 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 1 : 2',
    detailNote: '60° Chevron Braze Contact',
  },
  {
    id: 'chiller_header',
    dwgNo: '20412',
    rev: 'B',
    name: 'Air-Cooled Chiller V-Coil Header Assembly',
    shortName: 'Chiller Header',
    category: 'Data Center',
    material: 'Galv. Steel Frame / Cu-Al Microchannel',
    finish: 'Marine Epoxy Coat RAL 7035',
    massKg: 420.0,
    qty: 2,
    scale: '1:10',
    sheetType: 'chiller_header',
    color: '#2dd4bf',
    explodeOffset: [0.0, 3.8, -3.5],
    dims: { length: '2800 ±2.0 mm', width: '1150 ±1.5 mm', height: '1420 ±2.0 mm', header: 'Ø114.3 mm (4" Sch 40)', fanDia: 'Ø800 mm EC Axial' },
    fluid: { coolant: 'Chilled Water / Ambient Air', flowLpm: 240.0, velocityMs: 1.65, reynolds: 108400, deltaPBar: 0.51, inletC: 44.8, outletC: 18.2, htc: 4860 },
    stress: { ratioMin: 0.165, ratioMax: 0.692, vonMisesMpa: 118.6, yieldMpa: 275, safetyFactor: 2.32, deflectionMm: 2.45, nodes: 78200, elements: 52100, maxLocation: 'Center lifting lug saddle' },
    description: 'Outdoor dry-cooler / adiabatic chiller V-bank coil array with dual redundant headers and variable-speed EC axial fans rejecting 500 kW thermal load.',
    gdt: [
      { sym: '⏥', tol: '0.50', note: 'Skid mounting rail' },
      { sym: '⫽', tol: '0.40 A', note: 'V-coil top shroud rail' },
      { sym: '⌖', tol: 'Ø 0.50 Ⓜ A B', note: 'Fan ring bolt circle' },
      { sym: '⟂', tol: '0.30 A', note: 'Header end flange' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 2 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 1 : 5',
    detailNote: 'Louvered Microchannel Core',
  },
  {
    id: 'rack_frame',
    dwgNo: '20503',
    rev: 'C',
    name: '42U Liquid-Cooled GPU Rack Chassis Frame',
    shortName: '42U Rack Frame',
    category: 'Structural',
    material: 'ASTM A36 Cold-Rolled Steel (2.5 mm)',
    finish: 'Matte Powder Coat Graphite',
    massKg: 185.0,
    qty: 6,
    scale: '1:10',
    sheetType: 'rack_frame',
    color: '#475569',
    explodeOffset: [2.8, 0.4, 0.0],
    dims: { length: '1200 ±1.0 mm', width: '800 ±0.8 mm', height: '2100 ±1.0 mm', capacity: '2,200 kg Static', rating: 'NEBS Zone 4 Seismic' },
    fluid: { coolant: 'Air Intake / Liq. Manifold', flowLpm: 92.0, velocityMs: 2.05, reynolds: 44100, deltaPBar: 0.19, inletC: 22.0, outletC: 39.4, htc: 3120 },
    stress: { ratioMin: 0.142, ratioMax: 0.648, vonMisesMpa: 112.4, yieldMpa: 250, safetyFactor: 2.22, deflectionMm: 1.12, nodes: 86400, elements: 58900, maxLocation: 'Rear caster Gusset Weld' },
    description: 'Seismic-rated heavy-duty 42U steel server cabinet housing 6× liquid-cooled GPU SXM trays, dual vertical PDUs, and blind-mate coolant manifolds.',
    gdt: [
      { sym: '⟂', tol: '0.50 A', note: 'Vertical corner posts (4×)' },
      { sym: '⫽', tol: '0.40 A', note: '19-inch EIA mounting rails' },
      { sym: '⏥', tol: '0.30', note: 'Base plinth levelness' },
      { sym: '⌖', tol: 'Ø 0.30 Ⓜ A B', note: 'Seismic anchor slots' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 2 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 1 : 5',
    detailNote: 'Corner Gusset Weld Joint',
  },
  {
    id: 'pump_impeller_housing',
    dwgNo: '20608',
    rev: 'B',
    name: 'Canned Motor Coolant Pump Volute Housing',
    shortName: 'Pump Volute',
    category: 'Fluid Loop',
    material: 'CF8M Cast Stainless (SS316)',
    finish: 'CNC Machined Bore Ra 0.8 μm',
    massKg: 14.8,
    qty: 4,
    scale: '1:2',
    sheetType: 'qdc_block',
    color: '#3b82f6',
    explodeOffset: [-2.8, -0.5, 2.2],
    dims: { length: '240 ±0.15 mm', width: '190 ±0.15 mm', height: '215 ±0.15 mm', impeller: 'Ø132 ±0.05 mm', rating: 'PN16 / 16 bar' },
    fluid: { coolant: 'PG25 Glycol-Water', flowLpm: 182.0, velocityMs: 2.96, reynolds: 124500, deltaPBar: 0.08, inletC: 18.2, outletC: 18.4, htc: 8140 },
    stress: { ratioMin: 0.228, ratioMax: 0.812, vonMisesMpa: 158.9, yieldMpa: 290, safetyFactor: 1.82, deflectionMm: 0.086, nodes: 49300, elements: 33200, maxLocation: 'Volute cutwater tongue' },
    description: 'Seal-less canned motor centrifugal pump volute delivering redundant variable-frequency coolant flow across primary and secondary GPU manifolds.',
    gdt: [
      { sym: '◎', tol: 'Ø 0.02 A B', note: 'Shaft sleeve bore' },
      { sym: '⏥', tol: '0.03', note: 'Casing split flange' },
      { sym: '⌖', tol: 'Ø 0.08 Ⓜ A B C', note: 'Discharge flange bolt circle' },
      { sym: '⟂', tol: '0.03 A', note: 'Suction port face' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 2 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 1 : 2',
    detailNote: 'Cutwater Tongue Fillet R2.5',
  },
  {
    id: 'nvlink_busbar_tray',
    dwgNo: '20715',
    rev: 'A',
    name: '8× GPU SXM Server Tray & 48V Busbar',
    shortName: 'GPU Server Tray',
    category: 'GPU Thermal',
    material: 'Al 6061-T6 / C110 Copper Busbar',
    finish: 'Clear Anodized / Tin-Plated Bar',
    massKg: 26.4,
    qty: 12,
    scale: '1:5',
    sheetType: 'cold_plate',
    color: '#6366f1',
    explodeOffset: [1.4, 1.3, 1.8],
    dims: { length: '860 ±0.3 mm', width: '442 ±0.2 mm', height: '176 ±0.3 mm', busbar: '48V DC / 300A', load: '10.2 kW / Tray' },
    fluid: { coolant: 'PG25 Parallel Branch', flowLpm: 22.4, velocityMs: 2.74, reynolds: 28900, deltaPBar: 0.31, inletC: 22.8, outletC: 42.1, htc: 16200 },
    stress: { ratioMin: 0.175, ratioMax: 0.678, vonMisesMpa: 124.2, yieldMpa: 276, safetyFactor: 2.22, deflectionMm: 0.42, nodes: 61400, elements: 41800, maxLocation: 'Mid-span carrier rail notch' },
    description: 'High-density 4U slide-out AI compute sled carrying 8× SXM GPU modules, dual NVSwitch fabrics, integrated QDC liquid loops, and blind-mate 48V busbar.',
    gdt: [
      { sym: '⏥', tol: '0.10', note: 'Cold-plate datum tray bed' },
      { sym: '⫽', tol: '0.08 A', note: 'Slide rail track faces' },
      { sym: '⌖', tol: 'Ø 0.10 Ⓜ A B C', note: 'SXM socket keepout pins' },
      { sym: '⟂', tol: '0.12 A', note: 'Rear blind-mate bulkhead' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 3 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 1 : 2',
    detailNote: '48V Busbar Insulator Clamp',
  },
  {
    id: 'floor_plenum_riser',
    dwgNo: '20802',
    rev: 'A',
    name: 'Raised Floor Stanchion & Plenum Pedestal',
    shortName: 'Floor Pedestal',
    category: 'Structural',
    material: 'Hot-Dip Galvanized Steel / Al Tile',
    finish: 'Zinc Chromate 25 μm',
    massKg: 3.15,
    qty: 64,
    scale: '1:2',
    sheetType: 'rack_frame',
    color: '#94a3b8',
    explodeOffset: [0.0, -2.0, 0.0],
    dims: { length: '150 ±0.3 mm', width: '150 ±0.3 mm', height: '600 ±0.5 mm', thread: 'M24×3 Jack Bolt', load: '24 kN Axial' },
    fluid: { coolant: 'Under-Floor Supply Air', flowLpm: 1450.0, velocityMs: 2.42, reynolds: 68200, deltaPBar: 0.02, inletC: 19.5, outletC: 20.1, htc: 145 },
    stress: { ratioMin: 0.112, ratioMax: 0.584, vonMisesMpa: 94.6, yieldMpa: 250, safetyFactor: 2.64, deflectionMm: 0.19, nodes: 22400, elements: 15800, maxLocation: 'Base plate anchor bolt hole' },
    description: 'Adjustable structural steel raised-floor pedestal carrying heavy liquid-cooled GPU rack dead loads while maintaining unobstructed 600 mm cold plenum.',
    gdt: [
      { sym: '⟂', tol: '0.15 A', note: 'Threaded stem to baseplate' },
      { sym: '⏥', tol: '0.10', note: 'Stringer saddle cap' },
      { sym: '⌖', tol: 'Ø 0.25 Ⓜ A B', note: 'Floor anchor holes (4×)' },
      { sym: '◎', tol: 'Ø 0.10 A', note: 'Tube-to-head concentricity' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 2 : 1',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 1 : 2',
    detailNote: 'M24 Leveling Lock-Nut Seat',
  },
  {
    id: 'containment_module',
    dwgNo: '20901',
    rev: 'C',
    name: 'Data Center Full Structural Frame & Containment',
    shortName: 'Full DC Structure',
    category: 'Data Center',
    material: 'Anodized Al 6063 / Tempered Glass / A36 Steel',
    finish: 'Architectural Matte Satin',
    massKg: 2840.0,
    qty: 1,
    scale: '1:25',
    sheetType: 'chiller_header',
    color: '#0284c7',
    explodeOffset: [0.0, 2.8, 0.0],
    dims: { length: '11200 ±5.0 mm', width: '7800 ±4.0 mm', height: '3850 ±4.0 mm', aisle: '1200 mm Cold Aisle', capacity: '500 kW Modular' },
    fluid: { coolant: 'Hybrid Air + PG25 Loop', flowLpm: 364.0, velocityMs: 1.98, reynolds: 98400, deltaPBar: 0.64, inletC: 18.2, outletC: 44.8, htc: 6180 },
    stress: { ratioMin: 0.154, ratioMax: 0.856, vonMisesMpa: 178.4, yieldMpa: 290, safetyFactor: 1.63, deflectionMm: 3.12, nodes: 248600, elements: 164200, maxLocation: 'Overhead chiller bridge elbow' },
    description: 'Complete modular AI GPU data center structural assembly integrating raised floor grid, steel portal frames, 6× 42U GPU racks, CDUs, risers, containment pods, and chiller plant.',
    gdt: [
      { sym: '⟂', tol: '1.50 A', note: 'Main structural columns' },
      { sym: '⏥', tol: '1.20', note: 'Raised floor datum plane' },
      { sym: '⫽', tol: '1.00 A', note: 'Overhead pipe bridge truss' },
      { sym: '⌖', tol: 'Ø 1.00 Ⓜ A B', note: 'Anchor pad bolt grid' },
    ],
    detailTitle: 'DETAIL C',
    detailScale: 'SCALE 1 : 5',
    sectionTitle: 'SECTION A-A',
    sectionScale: 'SCALE 1 : 20',
    detailNote: 'Portal Truss Pipe Hanger',
  },
]

// ─── STATION PROFILE DATA FOR CHARTS ───
export function generatePipeProfile(part, analysisMode, pressureMult = 1.0, heatLoadKw = 320) {
  const mode = ANALYSIS_MODES[analysisMode] || ANALYSIS_MODES.stress_ratio
  const stations = []
  const count = 18
  const baseMin = mode.min
  const baseMax = mode.max

  for (let i = 0; i < count; i++) {
    const u = i / (count - 1)
    const lengthM = Number((u * 12.0).toFixed(1))

    let factor = u
    if (analysisMode === 'stress_ratio' || analysisMode === 'von_mises') {
      // Peak at elbow transitions & riser discharge, dip in straight clamped sections
      factor = 0.22 + 0.55 * Math.pow(u, 1.35) + 0.22 * Math.sin(u * Math.PI * 3.5) * Math.sin(u * Math.PI)
      factor *= pressureMult * (0.85 + heatLoadKw / 2200)
    } else if (analysisMode === 'fluid_velocity') {
      // Peaks in restricted QDC valves & cold-plate microchannels
      factor = 0.45 + 0.48 * Math.exp(-Math.pow((u - 0.52) / 0.16, 2)) + 0.18 * Math.sin(u * Math.PI * 5)
      factor *= 0.8 + pressureMult * 0.25
    } else if (analysisMode === 'thermal') {
      // S-curve rise across GPU cold plates
      factor = 0.08 + 0.86 / (1 + Math.exp(-(u - 0.52) * 8))
      factor *= 0.72 + (heatLoadKw / 320) * 0.28
    } else if (analysisMode === 'pressure') {
      // Monotonic drop across pumps -> manifold -> cold plates -> return
      factor = (1 - u * 0.82) * pressureMult
    }

    const clamped = Math.max(0.05, Math.min(1.08, factor))
    const val = baseMin + (baseMax - baseMin) * clamped
    const ratio = (val - baseMin) / (mode.scaleMax - baseMin)

    stations.push({
      station: `${lengthM}m`,
      value: Number(val.toFixed(mode.decimals)),
      limit: Number((mode.scaleMax * 0.92).toFixed(mode.decimals)),
      stressRatio: Number(Math.max(0.18, Math.min(0.99, part.stress.ratioMin + (part.stress.ratioMax - part.stress.ratioMin) * clamped)).toFixed(3)),
      tempC: Number((18.2 + (28.5 * (heatLoadKw / 320)) * (0.05 + 0.95 / (1 + Math.exp(-(u - 0.5) * 7)))).toFixed(1)),
      pressureBar: Number(Math.max(1.1, (4.15 * pressureMult) * (1 - u * 0.62)).toFixed(2)),
      color: sampleFEAColor(ratio, true),
    })
  }
  return stations
}
