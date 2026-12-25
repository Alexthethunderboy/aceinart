# Ace-in-art

The personal art site of Ace (Achilihu Chinedu Emmanuel). His client work lives elsewhere, under Unl.imitedart.

The idea behind all of it: **Cut it. Put it back wrong.** Visitors cut faces apart, flood photographs with colour and type in letters taken from Ace's notebook.

| Page | What happens there |
| --- | --- |
| `/` | Mix a face from three works, then walk through the art |
| `/work`, `/work/[slug]` | Every work, then each one in its own colour, with a full-size close look |
| `/shows` | Where to see the work in person |
| `/ace` | Who Ace is, with his letters and paints to play with |
| `/ask` | Builds a first message to copy or email. The site sends and stores nothing |
| `/studio` | Where Ace adds works, shows and contact details. His guide: [docs/ace-guide.md](docs/ace-guide.md) |

## Run it

Needs Node 22.21 or newer.

```bash
npm install
cp env.example .env.local   # then fill in the Sanity project ID
npm run dev
```

| Command | Does |
| --- | --- |
| `npm run dev` | Runs the site at `localhost:3000` |
| `npm run typecheck` | Checks types |
| `npm run lint` | Checks code |
| `npm run build`, then `npm start` | Builds and runs the finished site |

| Setting | For |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Required. Which Sanity project to read |
| `NEXT_PUBLIC_SANITY_DATASET` | Defaults to `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Defaults to `2024-01-01` |
| `NEXT_PUBLIC_SITE_URL` | The address used in shared links. Vercel's own address is used without it |

The site only reads published content and holds no access token. To use `/studio`, its address has to be allowed in the Sanity project's settings.

## Where things are

| Place | Holds |
| --- | --- |
| `app/(site)` | The pages |
| `components` | The interactive pieces |
| `lib/works.ts` | The 29 built-in works: 18 on the map, 11 in the list only |
| `lib/map.ts` | Where each work sits on the front-page map |
| `tests` | Checks on the works and the map. Run `npm test` |
| `lib/content.ts` | Reads Sanity and lays Ace's edits over the built-in works |
| `lib/share-image.ts` | Draws the picture shown when a link is shared |
| `lib/logo.json` | Every logo and letter shape, made by `scripts/build-logo.py` |
| `public/faces` | The face slices, made by `scripts/cut-faces.py` |
| `public/sized` | Every built-in picture at each size the site needs, made by `scripts/size-pictures.mjs`. Run it after changing `public/works` or `public/faces` |
| `sanity` | The studio's forms |
| `brand` | Logo, guide, templates and their sources. See [brand/README.md](brand/README.md) |

If Sanity is down, the built-in works stay up and the error goes to the server log. Edits in the studio reach the site within a minute or two.

`scripts/export-works.mjs` prints the built-in works as Sanity records. Importing them changes the live content, so agree on it first.

## Release

Vercel builds every pushed branch as a preview. A push to `main` goes live.

The art, photographs, logo and letters belong to Ace. Ask before using them.
