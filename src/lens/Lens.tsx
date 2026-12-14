import { useEffect, useRef, useState, type ReactNode } from 'react'
import { fragmentSource, vertexSource } from './shaders'
import { lensWanted, uploadElement, type LensCanvas } from './support'

const RADIUS = 92
const MAG = 1.7

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'shader failed')
  }
  return shader
}

/**
 * Wraps content in a drawable canvas and draws it through a glass loupe that
 * follows the pointer. If the browser can't do HTML-in-Canvas, or anything
 * goes wrong, the content renders as plain HTML instead.
 */
export default function Lens({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(lensWanted)
  const canvasRef = useRef<LensCanvas>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.documentElement.dataset.lens = on ? 'on' : 'off'
  }, [on])

  useEffect(() => {
    if (!on) return
    const canvas = canvasRef.current
    const content = contentRef.current
    if (!canvas || !content) return

    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false })
    if (!gl) {
      setOn(false)
      return
    }

    let program: WebGLProgram
    try {
      program = gl.createProgram()!
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexSource))
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentSource))
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('link failed')
    } catch {
      setOn(false)
      return
    }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

    const u = {
      size: gl.getUniformLocation(program, 'uSize'),
      mouse: gl.getUniformLocation(program, 'uMouse'),
      radius: gl.getUniformLocation(program, 'uRadius'),
      mag: gl.getUniformLocation(program, 'uMag'),
      on: gl.getUniformLocation(program, 'uOn'),
    }
    gl.uniform1i(gl.getUniformLocation(program, 'uTex'), 0)

    const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number
    let cssW = 0
    let cssH = 0
    let scale = 1
    let ready = false

    const pointer = { x: -999, y: -999, clientX: -999, clientY: -999, inside: false }
    const lens = { x: -999, y: -999, on: 0 }
    let frame = 0

    const render = () => {
      if (!ready) return
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(u.size, cssW, cssH)
      gl.uniform2f(u.mouse, lens.x, lens.y)
      gl.uniform1f(u.radius, RADIUS)
      gl.uniform1f(u.mag, MAG)
      gl.uniform1f(u.on, lens.on)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const tick = () => {
      lens.x += (pointer.x - lens.x) * 0.35
      lens.y += (pointer.y - lens.y) * 0.35
      lens.on += ((pointer.inside ? 1 : 0) - lens.on) * 0.2
      render()
      const settled =
        Math.abs(pointer.x - lens.x) < 0.1 &&
        Math.abs(pointer.y - lens.y) < 0.1 &&
        Math.abs((pointer.inside ? 1 : 0) - lens.on) < 0.003
      frame = settled ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const upload = () => {
      try {
        const w = Math.ceil(cssW * scale)
        const h = Math.ceil(cssH * scale)
        gl.bindTexture(gl.TEXTURE_2D, texture)
        uploadElement(gl, content, w, h)
        canvas.updateElementGeometry?.(content, { canvasTransform: new DOMMatrix() })
        ready = true
        render()
      } catch {
        setOn(false)
      }
    }

    const resize = () => {
      cssW = content.offsetWidth
      cssH = content.offsetHeight
      canvas.style.height = `${cssH}px`
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      scale = Math.min(dpr, maxTex / Math.max(cssW, 1), maxTex / Math.max(cssH, 1))
      canvas.width = Math.ceil(cssW * scale)
      canvas.height = Math.ceil(cssH * scale)
      canvas.requestPaint ? canvas.requestPaint() : upload()
    }

    const place = () => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = pointer.clientX - rect.left
      pointer.y = pointer.clientY - rect.top
      pointer.inside =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height
      if (lens.on < 0.01) {
        lens.x = pointer.x
        lens.y = pointer.y
      }
      wake()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      pointer.clientX = e.clientX
      pointer.clientY = e.clientY
      place()
    }
    const onLeave = () => {
      pointer.inside = false
      wake()
    }

    canvas.addEventListener('paint', upload)
    const ro = new ResizeObserver(resize)
    ro.observe(content)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', place, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    resize()

    return () => {
      cancelAnimationFrame(frame)
      canvas.removeEventListener('paint', upload)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', place)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [on])

  if (!on) return <div className="lens-content">{children}</div>

  return (
    <canvas ref={canvasRef} className="lens-canvas" {...{ content: 'drawable' }}>
      <div ref={contentRef} className="lens-content" {...{ drawable: '' }}>
        {children}
      </div>
    </canvas>
  )
}
