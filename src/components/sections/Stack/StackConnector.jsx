import styles from './StackDiagram.module.css'

// Un tramo de conector. `edges` son las conexiones a las que pertenece
// ('from>to'); se resalta si alguna está activa.
export function Segment({ geometry, edges, activeEdges, order, dashed, arrow }) {
  const active = edges.some((edge) => activeEdges.has(edge))
  return (
    <span
      className={`${styles.seg} ${styles[geometry]}`}
      data-active={active ? '' : undefined}
      data-dashed={dashed ? '' : undefined}
      data-arrow={arrow ? '' : undefined}
      style={{ '--order': order }}
    />
  )
}
