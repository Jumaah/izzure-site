import { useEffect, useState } from 'react'
import { useEscape } from '../lib/hooks'
import { CloseIcon } from './Icons'

/* Review tooling for the prototype only. Remove for production. */

const params = new URLSearchParams(window.location.search)
export const isEmbedded = params.has('embed')
if (isEmbedded && params.has('ph')) document.body.classList.add('show-placeholders')

type Viewport = { id: string; label: string; width: number; height: number }
const viewports: Viewport[] = [
  { id: 'tablet', label: '768', width: 768, height: 1024 },
  { id: 'mobile', label: '390', width: 390, height: 844 },
  { id: 'narrow', label: '320', width: 320, height: 640 },
]

export function PrototypeBar() {
  const [viewport, setViewport] = useState<Viewport | null>(null)
  const [placeholders, setPlaceholders] = useState(params.has('ph'))
  const [collapsed, setCollapsed] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  useEscape(viewport !== null, () => setViewport(null))

  useEffect(() => {
    document.body.classList.toggle('show-placeholders', placeholders)
  }, [placeholders])

  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const src = `${window.location.pathname}?embed=1${placeholders ? '&ph=1' : ''}${hash}`
  const scale = viewport ? Math.min(1, (window.innerHeight - 120) / (viewport.height + 24)) : 1

  return (
    <>
      <div className={`proto-bar ${collapsed ? 'is-collapsed' : ''}`} dir="ltr" role="toolbar" aria-label="Prototype review tools">
        <button type="button" className="proto-brand" onClick={() => setCollapsed((c) => !c)} aria-expanded={!collapsed}>
          <span className="proto-dot" />
          Prototype
        </button>
        {!collapsed && (
          <>
            <div className="proto-seg">
              <button type="button" className={!viewport ? 'is-on' : ''} onClick={() => setViewport(null)}>
                1440
              </button>
              {viewports.map((v) => (
                <button key={v.id} type="button" className={viewport?.id === v.id ? 'is-on' : ''} onClick={() => setViewport(v)}>
                  {v.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`proto-toggle ${placeholders ? 'is-on' : ''}`}
              aria-pressed={placeholders}
              onClick={() => setPlaceholders((p) => !p)}
            >
              Placeholders
            </button>
          </>
        )}
      </div>

      {viewport && (
        <div className="device-stage" dir="ltr">
          <div className="device-meta" style={{ width: (viewport.width + 24) * scale }}>
            <p>
              <strong>
                {viewport.width} × {viewport.height}
              </strong>
              <span>Fully interactive preview</span>
            </p>
            <button type="button" className="device-close" onClick={() => setViewport(null)} aria-label="Close preview">
              <CloseIcon />
            </button>
          </div>
          <div
            className="device"
            style={{
              width: viewport.width + 24,
              height: viewport.height + 24,
              transform: `scale(${scale})`,
              marginBottom: (viewport.height + 24) * (scale - 1),
            }}
          >
            <iframe key={`${viewport.id}${placeholders}`} src={src} title={`IZZURE ${viewport.width}px preview`} style={{ width: viewport.width }} />
          </div>
        </div>
      )}
    </>
  )
}
