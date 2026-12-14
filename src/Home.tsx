import { pieces } from './pieces'
import Placeholder from './Placeholder'
import Lens from './lens/Lens'

// How many tiles the gallery shows while the collection is still growing.
const PLANNED = 6

const pad = (n: number) => String(n).padStart(2, '0')

export default function Home() {
  const openSlots = Math.max(PLANNED - pieces.length, 0)

  return (
    <Lens>
      <section className="hero">
        <h1>
          Small interfaces,
          <br />
          looked at <span className="hl">closely</span>.
        </h1>
        <div className="hero-side">
          <p className="lead">
            A collection of interactive UI pieces designed by Marya Baloch, each
            with a note on the details that make it work.
          </p>
          <p className="lens-hint">
            <span className="loupe" aria-hidden="true" />
            Hover anything to look closer
          </p>
        </div>
      </section>

      <section className="gallery-section" aria-labelledby="pieces-title">
        <div className="gallery-head">
          <h2 id="pieces-title">Pieces</h2>
          <p>{pieces.length > 0 ? `${pieces.length} so far` : 'First six on the way'}</p>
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
    </Lens>
  )
}
