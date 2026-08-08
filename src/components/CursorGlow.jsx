import { useEffect, useRef } from 'react'
import './CursorGlow.css'

// Signature element: a small colored "gas" that trails the cursor.
// Five small blobs ease toward the pointer at different speeds so they
// separate and drift like smoke emitting from the cursor, instead of
// one big light following it.
export default function CursorGlow() {
  const blobRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)]
  const target = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const pos = useRef(
    Array.from({ length: 5 }, () => ({ x: target.current.x, y: target.current.y }))
  )

  useEffect(() => {
    const speeds = [0.22, 0.14, 0.09, 0.06, 0.04]

    const handleMove = (e) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
    }
    window.addEventListener('mousemove', handleMove)

    let raf
    const tick = () => {
      pos.current.forEach((p, i) => {
        p.x += (target.current.x - p.x) * speeds[i]
        p.y += (target.current.y - p.y) * speeds[i]
        const el = blobRefs[i].current
        if (el) {
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`
        }
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="cursor-glow" aria-hidden="true">
      <div ref={blobRefs[0]} className="glow-blob glow-1" />
      <div ref={blobRefs[1]} className="glow-blob glow-2" />
      <div ref={blobRefs[2]} className="glow-blob glow-3" />
      <div ref={blobRefs[3]} className="glow-blob glow-1 glow-small" />
      <div ref={blobRefs[4]} className="glow-blob glow-2 glow-small" />
    </div>
  )
}