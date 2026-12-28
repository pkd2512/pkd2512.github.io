<script module>
  /**
   * Loads the pages' images so each card can take its photo's own shape.
   * @param {{ pages?: string[] }} item
   * @returns {Promise<number[]>} width / height per page, 0 if one fails
   */
  export function prepare(item) {
    return Promise.all(
      (item.pages ?? []).map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img.naturalWidth / img.naturalHeight);
            img.onerror = () => resolve(0);
            img.src = '/media/' + src;
          })
      )
    );
  }
</script>

<script>
  import PhotoPile from '$lib/components/ui/PhotoPile/index.svelte';

  /**
   * @type {{
   *   item: { img_url: string, title?: string, alt?: string, pages?: string[] },
   *   aspect: number,
   *   prepared?: number[]
   * }}
   */
  let { item, aspect, prepared = [] } = $props();

  // The cover first, at the shape of the tile it grew out of, then the pages
  // at their own.
  let pile = $derived([
    {
      src: '/media/' + item.img_url,
      alt: item.alt ?? item.title ?? '',
      aspect,
    },
    ...(item.pages ?? []).map((src, i) => ({
      src: '/media/' + src,
      alt: '',
      aspect: prepared[i] || aspect,
    })),
  ]);
</script>

<PhotoPile items={pile} orientation="landscape" />
