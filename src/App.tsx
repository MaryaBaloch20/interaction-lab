import { useEffect, useState } from 'react'
import { pieces, devPieces } from './pieces'
import { useRoute } from './useRoute'
import { defaultGrid, type GridSettings } from './grid'
import Home from './Home'
import PiecePage from './PiecePage'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import DotField from './DotField'

export default function App() {
  const slug = useRoute()
  const [grid, setGrid] = useState<GridSettings>(defaultGrid)

  // The chosen colour leads the whole page, the other one plays second.
  useEffect(() => {
    document.documentElement.dataset.accent = grid.accent
  }, [grid.accent])

  const index = slug ? pieces.findIndex((p) => p.slug === slug) : -1
  const devPiece = slug ? devPieces.find((p) => p.slug === slug) : undefined

  let page = <Home grid={grid} onGridChange={setGrid} />
  if (index >= 0) page = <PiecePage piece={pieces[index]} index={index} />
  else if (devPiece) page = <PiecePage piece={devPiece} index={0} />

  return (
    <>
      <DotField settings={grid} />
      <div className="shell">
        <SiteHeader />
        <main>{page}</main>
        <SiteFooter />
      </div>
    </>
  )
}
