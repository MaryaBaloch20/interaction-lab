import { pieces } from './pieces'
import type { Piece } from './pieces/types'

const pad = (n: number) => String(n).padStart(2, '0')

export default function PiecePage({
  piece,
  index,
}: {
  piece: Piece
  index: number
}) {
  const next = pieces.length > 1 ? pieces[(index + 1) % pieces.length] : null
  const { Component } = piece
  const paragraphs = piece.note
    .split(/\n\s*\n/)
    .filter((block) => !/^#+\s/.test(block.trim()))
    .map((block) => block.trim())
    .filter(Boolean)

  return (
    <article className="piece">
      <a className="quiet-link back" href="#/">
        All pieces
      </a>

      <div className="piece-layout">
        <section className="piece-stage" aria-label={piece.title}>
          <Component />
        </section>

        <aside className="piece-info">
          <div className="piece-head">
            <span className="piece-number">{pad(index + 1)}</span>
            <h1>{piece.title}</h1>
            <p className="piece-summary">{piece.summary}</p>
          </div>

          <div className="piece-note">
            <h2>Design notes</h2>
            {paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>

          {next && (
            <a className="next-piece" href={`#/${next.slug}`}>
              <span className="next-label">Next piece</span>
              <span className="next-title">{next.title}</span>
            </a>
          )}
        </aside>
      </div>
    </article>
  )
}
