# The Maria Era

The official website for [themariaera.com](https://themariaera.com) — gut health and body transformation coaching with Maria Birco.

This is a static site built with Vite, React, and Tailwind CSS. There is no server. `npm run build` writes a plain `dist/` folder that Cloudflare Pages can publish as-is. Node.js 20 is pinned in `.node-version`.

## Open in Cursor and run locally

1. In Cursor, choose **File → Open Folder** and select this repository.
2. Open the terminal (**Terminal → New Terminal**) and install dependencies:

   ```bash
   npm install
   ```

3. Start the local site:

   ```bash
   npm run dev
   ```

4. Open the address Vite prints, usually [http://localhost:5173](http://localhost:5173). Saving a file refreshes the page.

`src/App.jsx` assembles the homepage. Each section is its own file in `src/components/`, so you can edit one part at a time:

| File | Section |
| --- | --- |
| `src/components/Navbar.jsx` | Sticky header, wordmark, and links |
| `src/components/Hero.jsx` | Opening statement and portrait |
| `src/components/Pillars.jsx` | 5W to Freedom |
| `src/components/About.jsx` | My Story |
| `src/components/Coaching.jsx` | Coaching offerings |
| `src/components/Testimonials.jsx` | Client stories |
| `src/components/Connect.jsx` | Book a discovery call |
| `src/components/Footer.jsx` | Closing line |

Brand colors and the Inter font are in `src/index.css`. Put photos in `public/images/` and use them as `/images/your-photo.jpg`.

## Deploy on Cloudflare Pages

In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**, choose this repository, and use:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |

The first deploy after this lands on `main` publishes the site. Later pushes to `main` rebuild it automatically.
