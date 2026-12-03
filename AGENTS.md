# Architecture rules

- Resolve the homepage's named admin background in `src/lib/hero-media.ts`; keep a browser-compatible CDN copy of the selected upload so the same background works on both hosting environments.
- Resolve the site logo in `src/lib/site-logo.ts`; keep a cropped, browser-compatible CDN copy of the selected admin upload so the mark renders at the same size on both hosting environments.