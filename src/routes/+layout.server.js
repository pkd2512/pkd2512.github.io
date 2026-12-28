import getContents from '$utils/getContents';

// Lives on the server (so, at prerender time) rather than in +layout.js. The
// glob imports every markdown page just to read its metadata, and in a
// universal load that pulled all of their components (PhotoPile/gsap,
// Testimonials/Splide, the community list's `marked`, and every page's CSS)
// into the bundle every page ships. Here only the serialized metadata reaches
// the browser.
//
// Don't make the glob eager: that merges the pages into shared server chunks,
// SvelteKit can no longer match them to their client CSS, and every page is
// prerendered without its component styles.
export async function load() {
  const modules =
    /** @type {Record<string, () => Promise<{metadata: Record<string, any>}>>} */ (
      import.meta.glob('/src/contents/**/*.md')
    );
  const paths = Object.fromEntries(
    await Promise.all(
      Object.entries(modules).map(async ([path, load]) => [path, await load()])
    )
  );
  const contents = await getContents(paths);

  const contentsByDate = contents.sort(
    (/** @type {{date: string}} */ a, /** @type {{date: string}} */ b) =>
      new Date(a.date) > new Date(b.date) ? 1 : -1
  );

  return { contents: contentsByDate };
}
