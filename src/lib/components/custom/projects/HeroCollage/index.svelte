<script>
  import { resolve } from '$app/paths';
  import ProjectCard from '$lib/components/custom/projects/ProjectCard/index.svelte';

  /**
   * Hand-positioned for exactly 1 or 3 project entries -- not a
   * general-purpose auto-placed grid. Pass fewer, larger posts (down to 1)
   * once the caller decides there's no room for the full collage; whatever
   * isn't shown here is expected to appear in the project list below.
   * @type {{ posts: any[], label?: string, title?: string }}
   */
  let { posts, label = 'Selected work', title = 'Projects' } = $props();
</script>

<div class="hero-collage" class:single={posts.length <= 1}>
  {#each posts as post, i}
    <a class="tile tile-{i + 1}" href={resolve('/projects/[slug]', { slug: post.slug })}>
      <ProjectCard info={post} />
    </a>
  {/each}

  <div class="hero-caption">
    <p class="lbl">{label}</p>
    <h1>{title}</h1>
  </div>
</div>

<style lang="scss">
  @use 'src/lib/styles/mixins/fullHeight' as *;

  .hero-collage {
    position: relative;
    display: grid;
    grid-template-columns: 2fr 1fr;
    grid-template-rows: repeat(2, 1fr);
    gap: var(--space-3xs);
    @include fullheight(0.8);

    &.single {
      grid-template-columns: 1fr;
      grid-template-rows: 1fr;
    }
  }

  .tile {
    display: block;
    overflow: hidden;
    text-decoration: none;

    &.tile-1 {
      grid-row: span 2;
    }
  }

  .hero-collage.single .tile.tile-1 {
    grid-row: auto;
  }

  .tile :global(.card) {
    width: 100%;
    height: 100%;
    aspect-ratio: unset;
  }

  .hero-caption {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: var(--layer-1);
    background: rgba(250, 250, 250, 0.86);
    padding: var(--space-xs) var(--space-l);
    text-align: center;
    pointer-events: none;

    .lbl {
      margin: 0;
      font: var(--font-weight-medium) var(--font-size--1) / 1 var(--font-display);
      text-transform: uppercase;
      letter-spacing: var(--letter-spaced-more);
      color: var(--black-soft);
    }

    h1 {
      margin: var(--space-3xs) 0 0;
      font-size: var(--font-size-4);
      color: var(--black-soft);
    }
  }
</style>
