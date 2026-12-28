<script>
  import { onMount } from 'svelte';
  import HeroCollage from '$lib/components/custom/projects/HeroCollage/index.svelte';
  import ProjectList from '$lib/components/custom/projects/ProjectList/index.svelte';
  import Container from '$lib/components/ui/Container/index.svelte';

  /**
   * Splits `posts` between the hero collage and the grid below it. This
   * needs its own component (rather than living in projects.md directly)
   * because mdsvex wraps every .md page in a legacy `{...$$props}` layout
   * that can't coexist with runes ($state/$derived) in the same file.
   * @type {{ posts: any[] }}
   */
  let { posts } = $props();

  // Below the md breakpoint there's no room for the collage's asymmetric
  // 2fr/1fr columns, so it collapses to a single featured tile -- whatever
  // drops out of the hero simply falls through to the list below instead.
  let heroCount = $state(3);

  onMount(() => {
    const mq = window.matchMedia('(width < 768px)');
    const update = () => {
      heroCount = mq.matches ? 1 : 3;
    };
    mq.addEventListener('change', update);
    update();
    return () => mq.removeEventListener('change', update);
  });

  let heroPosts = $derived(posts.slice(0, heroCount));
  let listPosts = $derived(posts.slice(heroCount));
</script>

<HeroCollage posts={heroPosts} />

<Container grid style="margin-block-start: var(--space-xl);">
  <div class="hed col-span-full">
    <h2>Projects</h2>
  </div>
</Container>

<ProjectList posts={listPosts} masonry />
