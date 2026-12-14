import { useRef, useState } from 'react'

// A collaborator cursor, like the ones in a shared design file. Visitors can
// pick it up and leave it somewhere else.
export default function Cursor({ name }: { name: string }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const start = useRef({ px: 0, py: 0, x: 0, y: 0 })

  return (
    <span
      className={`cursor${dragging ? ' is-dragging' : ''}`}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      aria-hidden="true"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        start.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y }
        setDragging(true)
      }}
      onPointerMove={(e) => {
        if (!dragging) return
        setPos({
          x: start.current.x + e.clientX - start.current.px,
          y: start.current.y + e.clientY - start.current.py,
        })
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <svg width="20" height="22" viewBox="0 0 20 22">
        <path
          d="M2 2l15 7.4-6.6 1.9L7.2 18z"
          fill="currentColor"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      <span className="cursor-name">{name}</span>
    </span>
  )
}
