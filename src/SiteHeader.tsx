import Mark from './Mark'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#/">
        <Mark />
        <span>Interaction Lab</span>
      </a>
      <a
        className="quiet-link"
        href="https://github.com/MaryaBaloch20/interaction-lab"
        target="_blank"
        rel="noreferrer"
      >
        Source
      </a>
    </header>
  )
}
