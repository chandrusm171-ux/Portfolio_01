# Chandru S M — Portfolio

Redesigned static multipage portfolio. Existing page text, personal details, project descriptions, technology lists, experience, education, links and original media have been retained.

## Run locally

No dependencies, package installation, compilation, API keys or backend are required. Open `index.html` in a browser, or open this folder in VS Code and use Live Server. Alternatively, from this directory run:

```sh
python -m http.server 5500
```

Open `http://localhost:5500` in your browser.

## File structure

- `index.html`, `work.html`, `about.html`, `services.html`, `contact.html` — main pages.
- `projects/` — all seven original project case-study pages.
- `styles.css` — shared responsive design system, component styling, and motion.
- `script.js` — mobile navigation, viewport animations and video playback coordination.
- `images/` — original screenshots and recordings plus optimized WebP screenshots and posters.
- `VERIFICATION.md` — checks performed and remaining limitations.

## Deployment

This is a static site. Deploy the folder containing `index.html` with no build command. Keep `projects/` and `images/` alongside the main pages. The host must support serving MP4 files, ideally with byte-range requests and caching. Some original video files are larger than typical Git hosting or deployment limits. For Git-based deployment, compress the larger files or host them using video/object storage and update the corresponding source URLs. Original recordings are intentionally retained in this archive, unchanged.

## Design decisions

A warm light palette with forest-green accents, CSS-only decorative elements, native navigation links and native video controls. The portfolio no longer requires Google Fonts or GSAP from CDNs. Videos use lightweight posters and `preload="none"`, playing only when requested. The original text and anchor destinations have not been rewritten.
