// HTML-in-Canvas lets a <canvas content="drawable"> lay out real HTML inside
// it and upload that HTML to a WebGL texture, while the HTML stays live:
// selectable, clickable and readable by screen readers. It ships in Chrome
// 157. Everywhere else the lab shows the same page without the lens.

type GLWithElements = WebGL2RenderingContext & {
  texElementSubImage2D?: (...args: unknown[]) => void
  texElementImage2D?: (...args: unknown[]) => void
}

export type LensCanvas = HTMLCanvasElement & {
  content?: string
  requestPaint?: () => void
  updateElementGeometry?: (el: Element, opts: { canvasTransform: DOMMatrix }) => void
  captureElementImage?: (el: Element) => { width: number; height: number }
}

export function supportsHtmlInCanvas(): boolean {
  if (typeof document === 'undefined' || typeof WebGL2RenderingContext === 'undefined') {
    return false
  }
  const canvas = document.createElement('canvas') as LensCanvas
  canvas.setAttribute('content', 'drawable')
  if (canvas.content !== 'drawable') return false
  const proto = WebGL2RenderingContext.prototype as GLWithElements
  return 'texElementSubImage2D' in proto || 'texElementImage2D' in proto
}

// The lens is switched off for now: in Chrome it drew a black canvas instead
// of the page. Everyone gets the plain page until it is fixed.
export const LENS_ENABLED = false

export function lensWanted(): boolean {
  if (!LENS_ENABLED || typeof window === 'undefined') return false
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return finePointer && !calm && supportsHtmlInCanvas()
}

/**
 * Uploads the element into the bound TEXTURE_2D. Handles the shapes the API
 * has had: texElementSubImage2D (Chrome 155+) and the older
 * texElementImage2D forms from the origin trial.
 */
export function uploadElement(
  gl: WebGL2RenderingContext,
  element: Element,
  width: number,
  height: number,
): void {
  const g = gl as GLWithElements
  if (g.texElementSubImage2D) {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    g.texElementSubImage2D(gl.TEXTURE_2D, 0, 0, 0, element)
    return
  }
  if (g.texElementImage2D) {
    try {
      g.texElementImage2D(gl.TEXTURE_2D, gl.RGBA8, element)
    } catch {
      g.texElementImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, element)
    }
    return
  }
  throw new Error('No way to upload HTML into WebGL here')
}
