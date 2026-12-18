# Survey Campaign Builder

Configure an in-app survey campaign from **Content** and **Styling** tabs and see it instantly in a **live mobile preview**. No save button, no refresh.

**Live demo:** https://survey-campaign-builder-gamma.vercel.app  |  **Repo:** https://github.com/palakshi310-cmd/survey-compaign-builder

## Tech stack
React 18 · JavaScript (JSX) · Vite · plain CSS (design tokens) · lottie-web

## Setup
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```
Requires Node.js 18+.

## Features
**Content**
- Number of survey pages creates or removes question sections (1–20), keeping existing answers
- Per question: title, subtitle, dynamic options (min 2, add/delete), additional-comments toggle, submit button text
- Conditional logic (add condition → redirect to a question / thank-you page / end). Mock-level per the brief, but it actually works in the preview
- Optional Thank You page: media upload (PNG, JPG, JPEG, GIF, Lottie `.json`), title, subtitle, CTA, redirect (URL or close)

**Styling** (all live)
- Appearance: background, 4-corner radius, display delay, backdrop colour and opacity
- Question title and subtitle: colour, font, size, weight, bold/italic/underline, alignment, margins
- Option list: radio, checkbox, filled and alternative layouts, height, spacing, radius; separate selected, unselected and comment styling
- CTA button, cross button (4 predefined styles, custom icon upload), full Thank You page styling
- Quick themes: Indigo, Midnight, Sunset, Forest

**Extras**: autosave (localStorage), JSON export/import, reset, keyboard-accessible options, responsive layout.

## Architecture
- **Single source of truth.** `App.jsx` holds one `config` object (`content` + `style`). Both tabs write to it and `Preview` only reads it, so the preview can never go out of sync.
- **Schema-driven styling.** `schema.js` describes every styling control once. The Styling tab renders from it and the default state is derived from it, so adding a control is one line.
- **Reusable `Field`** component powers every input type (text, number, colour, select, toggle, file).
- **`normalize()`** merges saved or imported data with defaults so old files never break the app.

## Folder structure
```
src/
  App.jsx                 state, autosave, layout
  schema.js               styling schema, defaults, theme presets
  defaults.js             initial config, helpers, normalize()
  index.css               design tokens + layout
  components/
    Field.jsx             reusable form control
    ContentTab.jsx        intro, questions, logic, thank-you config
    StylingTab.jsx        accordion rendered from schema
    Preview.jsx           live mobile preview (+ Lottie)
    Toolbar.jsx           export / import / reset
```

## Deployment
Vercel or Netlify: build command `npm run build`, output directory `dist`.
