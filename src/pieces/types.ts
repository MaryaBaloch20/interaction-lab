import type { ComponentType } from 'react'

export type Piece = {
  /** Used in the address, e.g. #/command-menu */
  slug: string
  title: string
  /** One line shown on the home page and under the title */
  summary: string
  /** The interactive piece itself */
  Component: ComponentType
  /**
   * Optional lighter version shown in the home page tile. When it is left
   * out, the tile shows the live Component.
   */
  Preview?: ComponentType
  /** The design note, written in note.md next to the piece */
  note: string
}
