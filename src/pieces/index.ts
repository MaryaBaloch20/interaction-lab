import type { Piece } from './types'
import template from './_template'

// Every finished piece is imported here and added to the list, in the order
// it should appear on the home page. Example:
//
//   import commandMenu from './command-menu'
//   export const pieces: Piece[] = [commandMenu]

export const pieces: Piece[] = []

// The template piece, reachable at #/template while running `npm run dev`
// only, so the piece page can be checked before any real piece exists.
export const devPieces: Piece[] = import.meta.env.DEV ? [template] : []
