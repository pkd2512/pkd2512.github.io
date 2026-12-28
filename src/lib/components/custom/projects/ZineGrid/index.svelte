<script>
  import Container from '$lib/components/ui/Container/index.svelte';
  import { asset } from '$app/paths';
  import zines from '/src/contents/data/zines.csv';

  /**
   * @type {{ title?: string }}
   */
  let { title = 'Zines & prints' } = $props();
</script>

<Container width="lg" style="margin-block-start: var(--space-2xl);">
  <div class="hed">
    <h2>{title}</h2>
  </div>

  <ul class="zines">
    {#each zines as zine}
      <li class="zine" class:sold-out={zine.price === 'Sold out'}>
        <div
          class="img"
          style={"background-image: url('" + asset('/media/' + zine.image) + "');"}
          role="img"
          aria-label={zine.alt}
        ></div>
        <div class="body">
          <p class="title">{zine.title}</p>
          <p class="price">{zine.price}</p>
        </div>
      </li>
    {/each}
  </ul>
</Container>

<style lang="scss">
  .zines {
    list-style: none;
    padding: 0;
    margin: var(--space-l) 0 0;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--grid-gutter);

    @media (--md-n-below) {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  .zine {
    position: relative;
    aspect-ratio: var(--ratio-portrait);
    border-radius: 0.25rem;
    overflow: hidden;
    box-shadow: var(--shadow-1);
  }

  .img {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }

  .body {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: rgba(255, 255, 255, 0.65);
    backdrop-filter: blur(8px);
    padding: var(--space-2xs) var(--space-xs);
  }

  .title {
    margin: 0;
    font-size: var(--font-size-0);
    font-weight: var(--font-weight-medium);
    color: var(--black-soft);
    font-family: var(--font-sans);
    line-height: var(--line-height-tight);
  }

  .price {
    margin: var(--space-3xs) 0 0;
    font-size: var(--font-size--1);
    color: var(--purple);
  }

  .sold-out .price {
    color: var(--gray);
  }
</style>
