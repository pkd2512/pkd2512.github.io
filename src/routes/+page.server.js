import getBlogFeed from '$utils/getBlogFeed';

// Fetched at build time and saved with the page, so the browser starts from the
// same posts as the HTML. Fetching again in +page.js could return newer posts,
// and Svelte keeps the old title next to the new image when the two differ.
// BlogFeed looks for newer posts once the page is running.
export async function load() {
  try {
    return { blogFeed: await getBlogFeed() };
  } catch {
    return { blogFeed: [] }; // feed unavailable: render without it
  }
}
