import { pieces } from './pieces'
import type { GridSettings } from './grid'
import Placeholder from './Placeholder'
import Inspector from './Inspector'
import Cursor from './Cursor'

// How many tiles the gallery shows while the collection is still growing.
const PLANNED = 6

const pad = (n: number) => String(n).padStart(2, '0')

type Props = {
  grid: GridSettings
  onGridChange: (next: GridSettings) => void
}

export default function Home({ grid, onGridChange }: Props) {
  const openSlots = Math.max(PLANNED - pieces.length, 0)

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="status">
            <span className="status-mark" aria-hidden="true" />
            Lab open, first pieces in progress
          </p>
          <h1>
            Small interfaces,
            <br />
            made to be{' '}
            <span className="hl">
              played with.
              <Cursor name="Maru" />
            </span>
          </h1>
          <p className="lead">
            Interactive UI pieces designed by Marya Baloch, each with a note on
            the thinking behind it. The page itself is the first one, so move
            around and tune the grid.
          </p>
        </div>

        <Inspector settings={grid} onChange={onGridChange} />
      </section>

      <section className="gallery-section" aria-labelledby="pieces-title">
        <div className="gallery-head">
          <h2 id="pieces-title">Pieces</h2>
          <p>{pieces.length > 0 ? `${pieces.length} live` : 'First six on the way'}</p>
        </div>

        <div className="gallery">
          {pieces.map((piece, i) => {
            const Live = piece.Preview ?? piece.Component
            return (
              <article className="tile" key={piece.slug}>
                <div className="tile-stage">
                  <Live />
                </div>
                <a className="tile-caption" href={`#/${piece.slug}`}>
                  <span className="tile-text">
                    <span className="tile-title">{piece.title}</span>
                    <span className="tile-summary">{piece.summary}</span>
                  </span>
                  <span className="tile-number">{pad(i + 1)}</span>
                </a>
              </article>
            )
          })}

          {Array.from({ length: openSlots }, (_, i) => (
            <article className="tile is-soon" key={`soon-${i}`}>
              <div className="tile-stage">
                <Placeholder index={pieces.length + i} />
              </div>
              <div className="tile-caption">
                <span className="tile-text">
                  <span className="tile-title">Coming soon</span>
                </span>
                <span className="tile-number">{pad(pieces.length + i + 1)}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
