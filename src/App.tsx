import { pieces, devPieces } from './pieces'
import { useRoute } from './useRoute'
import Home from './Home'
import PiecePage from './PiecePage'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'

export default function App() {
  const slug = useRoute()
  const index = slug ? pieces.findIndex((p) => p.slug === slug) : -1
  const devPiece = slug ? devPieces.find((p) => p.slug === slug) : undefined

  let page = <Home />
  if (index >= 0) page = <PiecePage piece={pieces[index]} index={index} />
  else if (devPiece) page = <PiecePage piece={devPiece} index={0} />

  return (
    <div className="shell">
      <SiteHeader />
      <main>{page}</main>
      <SiteFooter />
    </div>
  )
}
