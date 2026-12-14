import type { Piece } from '../types'
import Component from './Component'
import note from './note.md?raw'

// Copy this folder, rename it to the piece's slug, then add it to ../index.ts.
const piece: Piece = {
  slug: 'template',
  title: 'Piece title',
  summary: 'One line on what this piece is.',
  Component,
  note,
}

export default piece
