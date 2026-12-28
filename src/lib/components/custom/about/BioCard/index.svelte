<script>
  import Container from '$lib/components/ui/Container/index.svelte';
  import ParallaxHero from '$lib/components/ui/ParallaxHero/index.svelte';
  import Icon from '@iconify/svelte';
  import { copy } from 'svelte-copy';
  import media from '$utils/media';

  let { hed = '', dek = '' } = $props();

  let icon = $state('fluent:copy-24-regular');
  let copied = $state(false);

  const copyClick = (/** @type {any} */ e) => {
    copied = true;
    icon = 'fluent:copy-24-filled';
  };

  $effect(() => {
    const interval = setInterval(() => {
      icon = 'fluent:copy-24-regular';
    }, 3000);

    return () => clearInterval(interval);
  });
</script>

<svelte:head>
  <link
    rel="preload"
    href={media('/media/hero-about.webp')}
    as="image"
    fetchpriority="high"
  />
</svelte:head>

<section>
  <header>
    <ParallaxHero img={media('/media/hero-about.webp')} />

    <Container width="md">
      <div class="card">
        <!-- <div class="img">
          <img
            src={media('/media/Prasanta_KrDutta.jpg')}
            alt=""
            loading="lazy"
          />
        </div> -->
        <div class="body">
          <h1>{hed}</h1>
          <p>{@html dek}</p>
          <button
            type="button"
            class="icon"
            aria-label="Copy bio"
            onclick={copyClick}
            use:copy={dek}
          >
            <Icon width="22" height="22" {icon} color="var(--purple-soft)" />
          </button>
        </div>
      </div>
    </Container>
  </header>
</section>

<style lang="scss">
  @use 'src/lib/styles/mixins/screenReaderOnly' as *;
  @use 'src/lib/styles/mixins/fullHeight' as *;

  .card {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    border-radius: 0.25rem;
    max-width: calc(var(--md) + 2 * var(--space-l));
    margin-inline: auto;
    margin-block: var(--space-xl);
    flex-wrap: wrap;
  }

  .icon {
    all: unset;
    cursor: copy;
    position: absolute;
    bottom: var(--space-2xs);
    right: calc(1 * var(--space-2xs));
    transition: all 0.35s ease;

    &:focus-visible {
      outline: revert;
    }
  }

  .img {
    width: 55%;
    height: 55%;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    background-color: var(--purple);
    border-radius: 50%;
    z-index: var(--layer-1);
    box-shadow: var(--shadow-3);

    @media (--lg-only) {
      width: 70%;
      height: 70%;
    }

    img {
      object-fit: cover;
      min-height: 100%;

      mix-blend-mode: lighten;
      filter: saturate(0.75);
    }
  }

  .body {
    width: 100%;
    border-radius: 0.25rem;
    padding: var(--space-l) var(--space-s) var(--space-l) var(--space-m-l);
    background-color: var(--white-soft);
    display: flex;
    align-items: center;
    box-shadow: var(--shadow-2);

    margin-top: -15%;

    @media (--md-n-below) {
      width: 100%;
    }

    h1 {
      @include screenReaderOnly;
    }

    p {
      font-style: italic;
      margin-block: 0;
      text-wrap: balance;
    }
  }
</style>
