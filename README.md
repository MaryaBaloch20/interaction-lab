# Interaction Lab

A collection of interactive UI pieces by Marya Baloch, UI/UX product designer. Each piece is built in React and TypeScript and comes with a short note on the design decisions behind it.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

To make a production build:

```bash
npm run build
```

## Deploy

The project is a standard Vite app, so Vercel picks it up with no extra setup: import the repo on Vercel and keep the default settings. Every push to `main` deploys again.

## How it's organised

```
src/
  pieces/
    index.ts        the list of pieces shown on the home page
    types.ts        what every piece provides
    _template/      a starting point for a new piece
      index.ts      title, summary and slug
      Component.tsx the interactive piece
      note.md       the design note
  Home.tsx          home page gallery (live tiles, then coming soon slots)
  PiecePage.tsx     page for a single piece and its note
  Placeholder.tsx   quiet sketches for the coming soon slots
  SiteHeader.tsx    wordmark and source link
  lens/             the glass lens over the home page (HTML-in-Canvas + WebGL)
  styles.css        the lab's look: Hanken Grotesk, white and warm grays, one pink
```

## Adding a piece

1. Copy `src/pieces/_template` and rename the folder to the piece's slug, for example `command-menu`.
2. Fill in the title, summary and slug in `index.ts`, build the piece in `Component.tsx`, and write the design note in `note.md`.
3. Import it in `src/pieces/index.ts` and add it to the `pieces` list.

Each piece gets its own page at `#/slug`. A piece can also export a lighter `Preview` component for its home page tile; without one, the tile shows the live piece.

While running `npm run dev`, the template piece is available at `#/template` so the piece page can be checked without a real piece. It never appears on the live site.

## The lens

The home page sits inside a `<canvas content="drawable">` and a WebGL shader draws a round glass lens that follows the mouse. The page stays real HTML, so text can be selected and links clicked through the glass. This uses the HTML-in-Canvas API. Browsers without it, touch screens, and visitors who ask for reduced motion get the same page as plain HTML with no lens.

If the API ever needs an origin trial token for this domain, uncomment the `origin-trial` meta tag in `index.html` and paste the token there.

