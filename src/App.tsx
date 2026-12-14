import { pieces } from './pieces'
import { useRoute } from './useRoute'
import Home from './Home'
import PiecePage from './PiecePage'

export default function App() {
  const slug = useRoute()
  const piece = slug ? pieces.find((p) => p.slug === slug) : undefined

  return (
    <main className="page">
      {piece ? <PiecePage piece={piece} /> : <Home />}
    </main>
  )
}
