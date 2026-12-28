import sizes from '$lib/data/award-sizes.json';

/**
 * width and height attributes for an award logo, so the browser can hold its
 * space before it loads. Empty for a logo that isn't in the generated list.
 * @param {string} logo e.g. 'awards/snd.webp'
 * @returns {{ width?: number, height?: number }}
 */
export default function awardSize(logo) {
  const size = /** @type {Record<string, number[]>} */ (sizes)[logo];
  return size ? { width: size[0], height: size[1] } : {};
}
