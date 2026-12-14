export type AccentName = 'blue' | 'orange'

export type GridSettings = {
  /** How far dots are pushed away from the pointer, 0 to 100 */
  pull: number
  /** Radius of the pointer's influence in px */
  reach: number
  /** Which of the two lab colours the dots light up in */
  accent: AccentName
}

export const defaultGrid: GridSettings = { pull: 50, reach: 150, accent: 'blue' }

export const accentHex: Record<AccentName, [number, number, number]> = {
  blue: [47, 91, 255],
  orange: [255, 106, 43],
}
