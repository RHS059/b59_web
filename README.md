# BravoFiveNine

Vite, React, Tailwind CSS and shadcn/ui New York primitives. The skyline is a vector scene built from the supplied Shrine Gate palette; Material Symbols Sharp is served locally as a subset.

- `/`: BravoFiveNine homepage.
- `/chord`: public Chord information page, linking to the separate owner-private ChatGPT Sites pilot. No integration credentials or account data are hosted here.

Run `npm ci`, then `npm run dev`. Validate with `npm test` and publish the build with `npm run build`. Vercel serves the Vite output; `vercel.json` handles direct visits to Chord without turning every path into the homepage.
