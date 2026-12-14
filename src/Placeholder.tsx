// Sketches for gallery slots that don't have a piece yet. Plain blocks in the
// lab colours, so each slot hints at a kind of interface without pretending
// to be a finished piece.
function Pointer({ className }: { className: string }) {
  return (
    <svg className={`sketch-pointer ${className}`} width="18" height="20" viewBox="0 0 20 22" aria-hidden="true">
      <path d="M2 2l15 7.4-6.6 1.9L7.2 18z" fill="currentColor" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

const sketches = [
  // a search menu with one result picked
  <div className="sketch sketch-menu" key="menu">
    <span className="menu-search">
      <span className="caret" />
    </span>
    <span className="menu-row is-picked" />
    <span className="menu-row" />
    <span className="menu-row short" />
  </div>,
  // a board with one card being dragged
  <div className="sketch sketch-board" key="board">
    <div><span /><span /></div>
    <div><span /><span /><span /></div>
    <div><span /></div>
    <span className="dragged">
      <Pointer className="on-second" />
    </span>
  </div>,
  // a chart with a hovered bar
  <div className="sketch sketch-bars" key="bars">
    <span style={{ height: '38%' }} />
    <span style={{ height: '60%' }} />
    <span style={{ height: '48%' }} />
    <span className="is-picked" style={{ height: '86%' }}>
      <span className="bar-tip" />
    </span>
    <span style={{ height: '68%' }} />
  </div>,
  // a grid of tiles with one picked
  <div className="sketch sketch-grid" key="grid">
    {Array.from({ length: 9 }, (_, i) => (
      <span key={i} className={i === 4 ? 'is-picked' : i === 2 ? 'is-second' : undefined} />
    ))}
  </div>,
  // a form with a filled field and a button
  <div className="sketch sketch-form" key="form">
    <span className="field is-focus" />
    <span className="field" />
    <span className="button" />
  </div>,
  // a slider being moved
  <div className="sketch sketch-slider" key="slider">
    <span className="track">
      <span className="fill" />
      <span className="knob">
        <Pointer className="on-second" />
      </span>
    </span>
    <span className="track short" />
  </div>,
]

export default function Placeholder({ index }: { index: number }) {
  return sketches[index % sketches.length]
}
