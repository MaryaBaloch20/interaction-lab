import type { ComponentType } from 'react'

export type Piece = {
  /** Used in the address, e.g. #/command-menu */
  slug: string
  title: string
  /** One line shown on the home page and under the title */
  summary: string
  /** The interactive piece itself */
  Component: ComponentType
  /** The design note, written in note.md next to the piece */
  note: string
}
