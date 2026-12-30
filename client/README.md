# Portfolio of Jayed Bin Jahangir

React, Vite and Tailwind. The build prerenders the page to static HTML, so search engines and link previews get the full content.

## Edit the content

All text, links and search metadata are in `src/content.js`.

The resume is `public/Jayed-Bin-Jahangir-Resume.pdf`. To update it, replace the file and keep the name, then bring `src/content.js` in line with it.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/`, with `robots.txt` and `sitemap.xml` |
| `npm run preview` | Serve the production build |
| `npm test` | Check the logic behind the two library demos |

## Settings

- `SITE_URL` in `src/content.js` must match the public domain. Canonical links and the sitemap use it.
- `VITE_APP_API` (optional) is the URL of the app in `../server`. When it is set, the contact form sends through that server. When it is not, the form opens the visitor's mail app.

`public/og.jpg` is the social preview image. It is a static file, so replace it if the headline or job changes.
