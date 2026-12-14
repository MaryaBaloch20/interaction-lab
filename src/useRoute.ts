import { useEffect, useState } from 'react'

// Hash based routing (#/piece-slug) so every page works on static hosting
// like Vercel without any rewrite config.
function readSlug(): string | null {
  const slug = window.location.hash.replace(/^#\/?/, '')
  return slug.length > 0 ? slug : null
}

export function useRoute(): string | null {
  const [slug, setSlug] = useState<string | null>(readSlug)

  useEffect(() => {
    const onChange = () => {
      setSlug(readSlug())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return slug
}
