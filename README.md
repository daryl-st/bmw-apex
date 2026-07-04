# BMW XM 2023 — Interactive Experience

A premium, cinematic single-page web experience for the **BMW XM 2023**, built with Next.js, React Three Fiber, Drei, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 3D Model

The site uses an optimized GLB derived from the Sketchfab model:

- **Model:** ["BMW XM - 2023"](https://skfb.ly/oKs9w) by [Unn Tech](https://skfb.ly/oKs9w)
- **License:** [Creative Commons Attribution 4.0 (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

To re-optimize from the raw source (kept locally in `bmw-xm-2023/`):

```bash
npm run optimize-model
```

Output: `public/models/bmw-xm-2023.glb` (~8 MB, Draco + WebP, hierarchy preserved)

**Note:** Do not use the default `optimize` with mesh joining — it breaks this SketchUp export. The script disables join/flatten/simplify intentionally.

## Build

```bash
npm run build
npm start
```

## Deploy

Optimized for [Vercel](https://vercel.com). Connect the repository and deploy with default Next.js settings.

## Project Structure

See [FILE.md](./FILE.md) for the full implementation plan and architecture.
