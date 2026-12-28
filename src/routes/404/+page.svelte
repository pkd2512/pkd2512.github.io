<script>
  import Container from '$lib/components/ui/Container/index.svelte';
  import LinkButton from '$lib/components/ui/LinkButton/index.svelte';
</script>

<svelte:head>
  <title>Page not found | Prasanta Kumar Dutta</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="not-found">
  <Container width="md">
    <h1>Page not found</h1>
    <p>There is nothing at this address. The page may have moved.</p>
    <p class="links">
      <LinkButton label="Go to the homepage" url="/" />
      <LinkButton label="See all projects" url="/projects/" />
    </p>
  </Container>
</div>

<style lang="scss">
  // This page is shorter than a tall screen, so let <main> take up the spare
  // height and keep the footer on the bottom edge. Scoped with :has() because
  // the footer lives in the shared layout and other pages must not change.
  :global(body:has(.not-found)) {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100svh;
  }

  :global(body:has(.not-found) > div > main) {
    flex: 1 0 auto;
  }

  .not-found {
    padding-block: calc(2 * var(--space-3xl)) var(--space-3xl);
  }

  h1 {
    font-size: var(--font-size-3);
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-s) var(--space-l);
    margin-block-start: var(--space-l);
  }
</style>
