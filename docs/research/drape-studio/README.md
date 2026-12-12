# Drape Studio reference

The supplied landing page maps to the single Next.js route `/`.
[Reference page](https://leather-design-studio-scroll-landing-page-v1.21st.app/)

| Section | Local destination |
| --- | --- |
| Introduction | `/#top` |
| Core brand pillars | `/#process` |
| Global network | `/#network` |
| Contact | `/#contact` |
| About | `/#about` |
| Studio wordmark, scattered type, and swatches | In order between About and Work |
| Industries | `/#work` |
| Newsletter | `/#letter` |
| Footer | `/#footer` |

`src/app/page.tsx` owns the route. Components and scoped styles live under
`src/components/sites/drape-studio/`. Images and the reference font are local
under `public/sites/drape-studio/`.

| Local file | Source |
| --- | --- |
| `hero.webp`, `perf.webp`, `blinds.webp`, `globe.webp` | Same filenames in the [reference asset directory](https://kedhar-components.pages.dev/drape-studio-template/) |
| `m1.webp`–`m4.webp` | Reference pillar card art |
| `sc1.webp`–`sc9.webp`, `sf1.webp`–`sf9.webp` | Reference texture and finish swatches |
| `p1.webp`–`p6.webp` | Reference industry product images |
| `studio-sans.woff2` | Font embedded in the reference page, stored locally for the build |

The reference uses full viewport scenes. Pillars pin while the track moves
horizontally, type fades in reading order, swatch wheels rotate in opposite
directions, and Work changes products as the scroll marker advances. Mobile
hides the center navigation in favor of the menu and stacks the card content.
The globe tabs accept pointer and keyboard selection and cycle while visible.

The opening animation recreates the ring, expanding three-petal reveal, and
staggered hero entrance with CSS. On desktop, wheel destinations ease into
place using the same per-frame damping as the reference. Touch, keyboard,
reduced-motion settings, and anchor navigation keep
their browser behavior. The language control reflects the
selected button, as it does on the reference page. Newsletter submission
validates locally and shows a demo confirmation. It does not retain or transmit
the address. Contact links open the reference email address in the mail client.

From the template directory, use Node.js 24 or newer and run `npm ci`,
`npm run dev`, or `npm run check`.
