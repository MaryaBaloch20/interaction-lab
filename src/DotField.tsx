import { useEffect, useRef } from 'react'
import { accentHex, type GridSettings } from './grid'

const BASE: [number, number, number] = [214, 211, 205]

// A fixed dot grid behind the whole page. Near the pointer the dots grow,
// move aside and take on the lab colour. The loop only runs while something
// is still settling, so an idle page costs nothing.
export default function DotField({ settings }: { settings: GridSettings }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const settingsRef = useRef(settings)
  const redrawRef = useRef<() => void>(() => {})

  useEffect(() => {
    settingsRef.current = settings
    redrawRef.current()
  }, [settings])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let spacing = 22
    let frame = 0

    const target = { x: -9999, y: -9999, on: 0 }
    const current = { x: -9999, y: -9999, on: 0 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      spacing = width < 640 ? 18 : 22
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const draw = () => {
      const { pull, reach, accent } = settingsRef.current
      const [ar, ag, ab] = accentHex[accent]
      ctx.clearRect(0, 0, width, height)

      const offsetX = (width % spacing) / 2
      const offsetY = (height % spacing) / 2
      const active = current.on > 0.01

      ctx.fillStyle = `rgb(${BASE.join(',')})`
      ctx.beginPath()
      const lit: [number, number, number, number][] = []
      for (let y = offsetY; y < height; y += spacing) {
        for (let x = offsetX; x < width; x += spacing) {
          if (active) {
            const dx = x - current.x
            const dy = y - current.y
            const d = Math.hypot(dx, dy)
            if (d < reach) {
              const f = 1 - d / reach
              const e = f * f * (3 - 2 * f) * current.on
              const push = (e * pull) / 8
              const nx = d > 0 ? dx / d : 0
              const ny = d > 0 ? dy / d : 0
              lit.push([x + nx * push, y + ny * push, 1 + e * 2.6, e])
              continue
            }
          }
          ctx.moveTo(x + 1, y)
          ctx.arc(x, y, 1, 0, Math.PI * 2)
        }
      }
      ctx.fill()

      for (const [x, y, r, e] of lit) {
        const mix = (a: number, b: number) => Math.round(a + (b - a) * e)
        ctx.fillStyle = `rgb(${mix(BASE[0], ar)},${mix(BASE[1], ag)},${mix(BASE[2], ab)})`
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = () => {
      current.x += (target.x - current.x) * 0.2
      current.y += (target.y - current.y) * 0.2
      current.on += (target.on - current.on) * 0.12
      draw()
      const settled =
        Math.abs(target.x - current.x) < 0.2 &&
        Math.abs(target.y - current.y) < 0.2 &&
        Math.abs(target.on - current.on) < 0.005
      frame = settled ? 0 : requestAnimationFrame(tick)
    }

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => {
      if (current.on < 0.01) {
        current.x = event.clientX
        current.y = event.clientY
      }
      target.x = event.clientX
      target.y = event.clientY
      target.on = 1
      wake()
    }

    const onLeave = () => {
      target.on = 0
      wake()
    }

    redrawRef.current = draw
    resize()
    window.addEventListener('resize', resize)
    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerdown', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
      window.addEventListener('blur', onLeave)
    }

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      redrawRef.current = () => {}
    }
  }, [])

  return <canvas ref={canvasRef} className="dot-field" aria-hidden="true" />
}
