# Portfolio

My personal site. It's where I send recruiters, collaborators, and anyone who wants to see what I've built and how I think about product.

Live at https://jesutoniomiye.vercel.app

Built with Next.js and plain CSS. No UI libraries, no template, just a handful of components and one content file.

## Run it locally

You'll need Node 18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Editing the content

Everything you'd actually want to change (the intro, companies, projects, skills, articles, about page, links) lives in one place:

```
lib/content.ts
```

Edit that file and the whole site updates. You don't need to touch the components for normal edits. In the text, `==words==` are highlighted and `[words](/link)` become a link.

To update the CV, replace the PDF in `public/` and keep the same file name.

The accent colour is a single line if you ever want to change it: `--accent` in `app/globals.css`.

## Deploying

The repo is connected to Vercel, so any push to `main` ships to production on its own. Nothing manual.

If you want to sanity-check the build before pushing:

```bash
npm run build
```

## Layout

```
app/              layout, global styles, and the pages:
                  home, /about, /experience, /work/<company>
components/       header, footer, pictures, and the interactive pieces
lib/content.ts    all the copy and data
public/           photos, screenshots, and the CV
assets/           fonts for the share picture
```

That's the whole thing.
