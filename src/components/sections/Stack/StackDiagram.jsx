import { useEffect, useMemo, useRef, useState } from 'react'
import { defaultLayer, edges, layers } from '../../../data/stack.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Segment } from './StackConnector.jsx'
import { StackDetail } from './StackDetail.jsx'
import { StackNode } from './StackNode.jsx'
import styles from './StackDiagram.module.css'

const edgeKey = (edge) => `${edge.from}>${edge.to}`
const DB_WEB = 'databases>web'
const DB_BI = 'databases>bi'

const NAV_KEYS = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
}

export function StackDiagram() {
  const { t } = useLanguage()
  const [selectedId, setSelectedId] = useState(defaultLayer)
  const [drawn, setDrawn] = useState(false)
  const diagramRef = useRef(null)
  const nodeRefs = useRef([])

  // Dibuja los conectores una sola vez, la primera vez que el diagrama se ve.
  useEffect(() => {
    const node = diagramRef.current
    if (!node || !('IntersectionObserver' in window)) {
      setDrawn(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const activeEdges = useMemo(
    () =>
      new Set(
        edges
          .filter((edge) => edge.from === selectedId || edge.to === selectedId)
          .map(edgeKey),
      ),
    [selectedId],
  )

  const selected = layers.find((layer) => layer.id === selectedId) ?? layers[0]

  const handleKeyDown = (index) => (event) => {
    let next = null
    if (event.key in NAV_KEYS) next = index + NAV_KEYS[event.key]
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = layers.length - 1
    if (next === null) return
    event.preventDefault()
    nodeRefs.current[(next + layers.length) % layers.length]?.focus()
  }

  const seg = (props) => <Segment activeEdges={activeEdges} {...props} />

  return (
    <div
      ref={diagramRef}
      className={styles.diagram}
      role="group"
      aria-label={t.stack.diagramLabel}
      data-selected={selected.id}
      data-drawn={drawn ? '' : undefined}
    >
      {layers.map((layer, index) => (
        <StackNode
          key={layer.id}
          layer={layer}
          selected={layer.id === selected.id}
          onSelect={setSelectedId}
          onKeyDown={handleKeyDown(index)}
          buttonRef={(element) => {
            nodeRefs.current[index] = element
          }}
        />
      ))}

      {/* Conectores: decorativos para lectores de pantalla. */}
      <div className={styles.cell} data-cell="c1" aria-hidden="true">
        {seg({ geometry: 'h', edges: ['languages>dataeng'], order: 0, arrow: true })}
      </div>
      <div className={styles.cell} data-cell="c2" aria-hidden="true">
        {seg({ geometry: 'h', edges: ['dataeng>databases'], order: 1, arrow: true })}
      </div>

      {/* Bifurcación en escritorio: BD → Web y BD ┄→ BI. */}
      <div className={styles.fork} data-cell="fork" aria-hidden="true">
        <div className={styles.forkPart}>
          {seg({ geometry: 'h', edges: [DB_WEB], order: 2, arrow: true })}
          {seg({ geometry: 'vDown', edges: [DB_BI], order: 2.6, dashed: true })}
        </div>
        <div className={styles.forkPart}>
          {seg({ geometry: 'vUp', edges: [DB_BI], order: 3, dashed: true })}
          {seg({ geometry: 'hFrom', edges: [DB_BI], order: 3.3, dashed: true, arrow: true })}
        </div>
      </div>

      {/* Bifurcación en móvil: tronco común que se abre a Web y BI. */}
      <div className={styles.cell} data-cell="forkMobile" aria-hidden="true">
        {seg({ geometry: 'mStem', edges: [DB_WEB, DB_BI], order: 2 })}
        {seg({ geometry: 'mLeft', edges: [DB_WEB], order: 2.5 })}
        {seg({ geometry: 'mDownLeft', edges: [DB_WEB], order: 3, arrow: true })}
        {seg({ geometry: 'mRight', edges: [DB_BI], order: 2.5, dashed: true })}
        {seg({ geometry: 'mDownRight', edges: [DB_BI], order: 3, dashed: true, arrow: true })}
      </div>

      <StackDetail layer={selected} />
    </div>
  )
}
