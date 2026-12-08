# oddbatch

A one-page shelf for small independent apps. Live at https://oddbatch.app

oddbatch does not build, own, or represent any of the apps it lists.
It is a list. There is no affiliate arrangement and there are no rankings.

## Stack

Next.js App Router, deployed on Vercel. Statically rendered.
No CSS framework and no UI library. Styles live in `src/app/globals.css`
and CSS modules. The only client-side JavaScript is the theme toggle
(`src/app/components/ThemeToggle.tsx`) and the small inline script that
restores the saved theme before first paint.

Design rules, voice and the growth plan are in `CLAUDE.md`. Read it
before changing the look or the copy.

## Run it

    npm install
    npm run dev

## Adding an app to the shelf

Edit `content/apps.ts`. Each entry is an `App`:

| Field      | Required | Notes                                                        |
| ---------- | -------- | ------------------------------------------------------------ |
| `slug`     | yes      | Used for `/apps/[slug]`. Lowercase, no spaces.               |
| `name`     | yes      | The app's own name, as its maker writes it.                  |
| `tagline`  | yes      | One line, under 90 characters.                               |
| `url`      | yes      | Where the app lives.                                         |
| `platform` | no       | A single string, such as `Web` or `iOS`.                     |
| `category` | no       | A single word, such as `tool`.                               |
| `direct`   | no       | `true` links the shelf straight to `url`, with no app page.  |

The sitemap and the app pages are generated from this file, so nothing
else needs touching.

Open a PR or send it to hello@oddbatch.app.

## License

Code is MIT. App names and links belong to their makers.
