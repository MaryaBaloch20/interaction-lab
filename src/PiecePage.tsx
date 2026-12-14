import type { Piece } from './pieces/types'

export default function PiecePage({ piece }: { piece: Piece }) {
  const { Component } = piece
  const paragraphs = piece.note
    .split(/\n\s*\n/)
    .map((block) => block.replace(/^#+\s*/, '').trim())
    .filter(Boolean)

  return (
    <article className="piece">
      <a className="back" href="#/">
        Back to all pieces
      </a>
      <h1>{piece.title}</h1>
      <p className="summary">{piece.summary}</p>

      <section className="stage">
        <Component />
      </section>

      <section className="note">
        <h2>Design notes</h2>
        {paragraphs.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </section>
    </article>
  )
}
