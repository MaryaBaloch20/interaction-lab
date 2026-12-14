// Quiet sketches for gallery slots that don't have a piece yet. Plain blocks
// only, so they read as "something will live here" and never as a real piece.
const sketches = [
  // a list with one row picked
  <div className="sketch sketch-list" key="list">
    <span />
    <span className="is-picked" />
    <span />
    <span />
  </div>,
  // three columns of cards
  <div className="sketch sketch-board" key="board">
    <div><span /><span /></div>
    <div><span /><span /><span /></div>
    <div><span /></div>
  </div>,
  // bars
  <div className="sketch sketch-bars" key="bars">
    <span style={{ height: '40%' }} />
    <span style={{ height: '64%' }} />
    <span style={{ height: '52%' }} />
    <span className="is-picked" style={{ height: '88%' }} />
    <span style={{ height: '70%' }} />
  </div>,
  // a grid of tiles
  <div className="sketch sketch-grid" key="grid">
    {Array.from({ length: 9 }, (_, i) => (
      <span key={i} className={i === 4 ? 'is-picked' : undefined} />
    ))}
  </div>,
  // a stacked form
  <div className="sketch sketch-form" key="form">
    <span />
    <span />
    <span className="is-picked" />
  </div>,
  // a slider track
  <div className="sketch sketch-slider" key="slider">
    <span className="track">
      <span className="fill" />
    </span>
    <span className="track short" />
  </div>,
]

export default function Placeholder({ index }: { index: number }) {
  return sketches[index % sketches.length]
}
