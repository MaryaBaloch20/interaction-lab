import { pieces } from './pieces'
import Placeholder from './Placeholder'

// How many tiles the gallery shows while the collection is still growing.
const PLANNED = 6

const pad = (n: number) => String(n).padStart(2, '0')

export default function Home() {
  const openSlots = Math.max(PLANNED - pieces.length, 0)

  return (
    <>
      <section className="hero">
        <h1>Interaction Lab</h1>
        <p>
          A small collection of interactive UI pieces designed by Marya Baloch.
          Open one, play with it, and read the thinking behind it.
        </p>
      </section>

      <section className="gallery" aria-label="Pieces">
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
      </section>
    </>
  )
}
