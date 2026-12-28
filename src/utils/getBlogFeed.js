const BLOG_FEED_URL =
  'https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fmedium.com%2Ffeed%2Fdiarium-da-pacific';

const FALLBACK_IMAGE =
  'https://cdn-images-1.medium.com/max/357/1*O7E1vMVWGStXv8TLKqR3Gw@2x.png';

/**
 * The three latest blog posts, cut down to what a card shows.
 * @returns {Promise<{title: string, link: string, image: string, description: string}[]>}
 */
export default async () => {
  const res = await fetch(BLOG_FEED_URL);
  const data = await res.json();
  return (data.items || [])
    .slice(0, 3)
    .map((/** @type {Record<string, string>} */ item) => {
      const html = String(item.description);
      return {
        title: item.title,
        link: item.link,
        image: html.match(/<img[^>]+src="([^">]+)"/)?.[1] || FALLBACK_IMAGE,
        description: (html.match(/<h4>(.*?)<\/h4>/s)?.[1] || '').slice(0, 120),
      };
    });
};
