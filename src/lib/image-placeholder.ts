/**
 * Shared blur-up placeholder for `next/image` (`D-131`).
 *
 * Every product, collection, and editorial image pairs `placeholder="blur"` with
 * this brand-toned shimmer so the page never flashes an empty mat while the real
 * file loads — perceived speed without inventing per-image blur data. The shimmer
 * uses page/surface/border tokens only, so it blends into any brand surface.
 *
 * Deterministic (pure function of a constant), therefore hydration-safe on both
 * server and client components.
 */
const SHIMMER_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='700' height='700' viewBox='0 0 700 700'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#F3EFE6'/><stop offset='.5' stop-color='#FAF7F0'/><stop offset='1' stop-color='#E3DFD2'/></linearGradient></defs><rect width='700' height='700' fill='url(#g)'/></svg>`;

export const IMAGE_BLUR_PLACEHOLDER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(SHIMMER_SVG)}`;
