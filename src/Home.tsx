import { pieces } from './pieces'

export default function Home() {
  return (
    <>
      <header className="intro">
        <h1>Interaction Lab</h1>
        <p>
          A collection of interactive UI pieces by Marya Baloch. Each one is
          designed in Figma, built in React, and paired with a short note on the
          decisions behind it.
        </p>
      </header>

      {pieces.length === 0 ? (
        <p className="empty">The first pieces are on their way.</p>
      ) : (
        <ul className="piece-list">
          {pieces.map((piece) => (
            <li key={piece.slug}>
              <a href={`#/${piece.slug}`}>
                <h2>{piece.title}</h2>
                <p>{piece.summary}</p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
