# The Maria Era

Official website for **The Maria Era** (`themariaera.com`) — gut health and body transformation coaching.

## Local development

```bash
npm install
npm run dev
```

## Production build

Static output for Cloudflare Pages:

```bash
npm run build
```

Artifacts land in `dist/`.

Preview the production build locally:

```bash
npm run preview
```

## Project structure

```
public/
  favicon.svg
  images/           # Brand photos go here
src/
  App.tsx
  index.css         # Brand tokens + shared styles
  components/
    Hero.tsx
    Pillars.tsx     # 5W to Freedom
    About.tsx       # My Story
    Offerings.tsx   # Work With Me
    Testimonials.tsx
    Connect.tsx     # Book a discovery call
    Footer.tsx
```

Each homepage section lives in its own component file so copy and layout can be edited one section at a time.

## Brand notes

- Colors: navy `#14213D`, ivory `#F4F1EA`, gold `#C9A86A`
- Type: Inter
- English only
- Placeholders only for unapproved story copy, prices, booking URL, and testimonials
