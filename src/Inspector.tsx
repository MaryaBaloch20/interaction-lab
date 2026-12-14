import { defaultGrid, type AccentName, type GridSettings } from './grid'

type Props = {
  settings: GridSettings
  onChange: (next: GridSettings) => void
}

const swatches: { name: AccentName; label: string }[] = [
  { name: 'blue', label: 'Blue' },
  { name: 'orange', label: 'Orange' },
]

// A small design-tool style panel that tunes the dot grid behind the page.
export default function Inspector({ settings, onChange }: Props) {
  const set = (patch: Partial<GridSettings>) => onChange({ ...settings, ...patch })

  return (
    <section className="inspector" aria-label="Tune the background grid">
      <div className="inspector-head">
        <h2>Grid</h2>
        <button
          type="button"
          className="text-button"
          onClick={() => onChange(defaultGrid)}
        >
          Reset
        </button>
      </div>

      <label className="inspector-row">
        <span>Pull</span>
        <input
          type="range"
          min={0}
          max={100}
          value={settings.pull}
          style={{ ['--fill' as string]: `${settings.pull}%` }}
          onChange={(e) => set({ pull: Number(e.target.value) })}
        />
      </label>

      <label className="inspector-row">
        <span>Reach</span>
        <input
          type="range"
          min={60}
          max={260}
          value={settings.reach}
          style={{ ['--fill' as string]: `${((settings.reach - 60) / 200) * 100}%` }}
          onChange={(e) => set({ reach: Number(e.target.value) })}
        />
      </label>

      <div className="inspector-row" role="radiogroup" aria-label="Colour">
        <span>Colour</span>
        <div className="swatches">
          {swatches.map((s) => (
            <button
              key={s.name}
              type="button"
              role="radio"
              aria-checked={settings.accent === s.name}
              aria-label={s.label}
              className={`swatch swatch-${s.name}`}
              onClick={() => set({ accent: s.name })}
            />
          ))}
        </div>
      </div>

    </section>
  )
}
