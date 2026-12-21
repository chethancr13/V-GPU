import React, { useState, useMemo, Component } from 'react'
import { Activity, Box, FileText, Compass, Layers } from 'lucide-react'
import { CAD_PARTS } from './cad/cadData'
import FluidStressView from './cad/FluidStressView'
import DataCenterCAD3D from './cad/DataCenterCAD3D'
import DiagramSheetView from './cad/DiagramSheetView'

class StudioErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' }
  }
  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: '' })
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '2rem', background: 'var(--card-bg)', border: '1px solid var(--red)',
          borderRadius: '8px', color: 'var(--text-primary)', textAlign: 'center',
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--red)' }}>View Rendering Error</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            {this.state.message}
          </p>
          <button
            onClick={() => this.setState({ hasError: false, message: '' })}
            style={{
              padding: '0.45rem 1rem', borderRadius: '6px', border: '1px solid var(--border)',
              background: 'var(--accent)', color: '#000', fontWeight: 700, cursor: 'pointer',
            }}
          >
            Retry View
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function FluidStressCADStudio() {
  const [subTab, setSubTab] = useState('fea') // 'fea' | 'cad' | 'sheet'
  const [activePartId, setActivePartId] = useState('bolt_gpu_card')

  const activePart = useMemo(
    () => CAD_PARTS.find(p => p.id === activePartId) || CAD_PARTS[0],
    [activePartId]
  )

  const navItems = [
    { id: 'fea', label: 'Fluid & Stress FEA', icon: Activity, badge: 'ANSYS' },
    { id: 'cad', label: '3D CAD Structure', icon: Box, badge: `${CAD_PARTS.length} Parts` },
    { id: 'sheet', label: 'Diagram Sheets', icon: FileText, badge: `DWG ${activePart.dwgNo}` },
  ]

  return (
    <div style={{
      padding: '1.25rem 1.5rem 2rem 1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      minHeight: '100%',
    }}>
      {/* ─── STUDIO HEADER ─── */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.9rem',
        paddingBottom: '0.85rem',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '8px',
            background: 'var(--accent-dim)', border: '1px solid var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--accent)',
          }}>
            <Compass size={20} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.01em' }}>
              GPU & Data Center Fluid, Stress FEA & 3D CAD Studio
            </h1>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0.15rem 0 0 0' }}>
              ASME B31.3 pipe stress contours, CFD coolant analysis, exploded 3D data center assembly, and ASME Y14.5 part diagram sheets
            </p>
          </div>
        </div>

        {/* Synchronized Active Part Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Layers size={14} color="var(--text-muted)" />
          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Active Part:</span>
          <select
            value={activePartId}
            onChange={e => setActivePartId(e.target.value)}
            style={{
              padding: '0.42rem 0.7rem',
              borderRadius: '6px',
              border: '1px solid var(--border)',
              background: 'var(--select-bg)',
              color: 'var(--text-primary)',
              fontSize: '0.76rem',
              fontWeight: 600,
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {CAD_PARTS.map(p => (
              <option key={p.id} value={p.id}>
                DWG {p.dwgNo} — {p.shortName} ({p.category})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ─── SUB-NAVIGATION TABS ─── */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '0.5rem',
      }}>
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = subTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => setSubTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.55rem 1rem',
                borderRadius: '7px',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: isActive ? 700 : 600,
                border: isActive ? '1px solid var(--accent)' : '1px solid var(--border)',
                background: isActive ? 'var(--card-bg)' : 'var(--gray)',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                boxShadow: isActive ? '0 2px 10px rgba(0,0,0,0.08)' : 'none',
                transition: 'all 0.15s',
              }}
            >
              <Icon size={15} color={isActive ? 'var(--accent)' : 'currentColor'} />
              <span>{item.label}</span>
              <span style={{
                fontSize: '0.63rem',
                padding: '1px 6px',
                borderRadius: '999px',
                background: isActive ? 'var(--accent-dim)' : 'var(--surface-3)',
                color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                fontWeight: 700,
              }}>
                {item.badge}
              </span>
            </button>
          )
        })}
      </div>

      {/* ─── ACTIVE STUDIO VIEW ─── */}
      <StudioErrorBoundary resetKey={`${subTab}-${activePartId}`}>
        <div>
          {subTab === 'fea' && (
            <FluidStressView
              activePart={activePart}
              onOpenDiagram={() => setSubTab('sheet')}
              onOpenCAD={() => setSubTab('cad')}
            />
          )}
          {subTab === 'cad' && (
            <DataCenterCAD3D
              activePart={activePart}
              onSelectPart={id => setActivePartId(id)}
              onOpenDiagram={() => setSubTab('sheet')}
              onOpenFEA={() => setSubTab('fea')}
            />
          )}
          {subTab === 'sheet' && (
            <DiagramSheetView
              activePart={activePart}
              onSelectPart={id => setActivePartId(id)}
              onOpenCAD={() => setSubTab('cad')}
              onOpenFEA={() => setSubTab('fea')}
            />
          )}
        </div>
      </StudioErrorBoundary>
    </div>
  )
}
