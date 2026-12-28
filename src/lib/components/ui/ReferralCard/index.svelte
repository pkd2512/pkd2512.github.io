<script>
  import Icon from '@iconify/svelte';
  import truncateText from '$utils/truncateText';
  import NavLink from '$lib/components/ui/Navlink/index.svelte';
  import { lazyBackground } from '$lib/actions/lazyBackground';
  import media from '$utils/media';

  let {
    image,
    title,
    description = '',
    url = '',
    target = '_blank',
    // Off for cards in a horizontal carousel: they are clipped by the scroller,
    // so they'd only start loading as they slide in.
    lazy = true,
  } = $props();
</script>

<NavLink
  data-card-type="referral-card"
  target=""
  {url}
  rel="noreferrer"
  disabled={url === '' ? true : false}
>
  <div class="preview-card">
    {#if lazy}
      <div class="image" use:lazyBackground={media(image)}></div>
    {:else}
      <div class="image" style="background-image:url({media(image)})"></div>
    {/if}
    <div class="label">
      <div class="title">{@html title}</div>
      <p>
        {@html truncateText(description, 10)}
      </p>
      <span class="icon">
        {#if target === '_blank'}
          <Icon width="24" height="24" icon="iconamoon:link-external-duotone" />
        {/if}
      </span>
    </div>
  </div>
</NavLink>

<style lang="scss">
  :global {
    [data-card-type='referral-card'] {
      // NavLink's own `.nav-link` class is display:inline-block (shrink-to-
      // fit), which left .preview-card without a definite width to lay its
      // flex children out against -- so .label's percentage width fell
      // back to sizing off the description text instead, making cards
      // with longer text render wider than ones with shorter text.
      display: block !important;

      &:hover {
        .preview-card {
          box-shadow: var(--shadow-2) !important;
          transform: scale3d(1.01, 1.01, 1.01);

          .image {
            filter: saturate(1);
            background-blend-mode: normal;
          }

          .icon {
            transform: translate(0.15rem, -0.15rem);
          }
        }
      }
    }
  }

  .preview-card {
    display: flex;
    margin-block: var(--space-xs);
    margin-inline: auto;
    max-width: calc(0.8 * var(--md));
    // width: calc(0.8 * var(--md));
    background-color: var(--white);
    border-radius: 0.25rem;
    box-shadow: var(--shadow-1);

    @media (--md-n-below) {
      max-width: var(--sm);
    }

    @media (width < 575px) {
      width: 100%;
      max-width: var(--xs);
    }

    transition: all 0.3s ease;
  }

  .image {
    width: calc(2 * var(--space-3xl));
    aspect-ratio: var(--ratio-golden);

    @media (--md-n-below) {
      width: calc(2 * var(--space-2xl));
      aspect-ratio: var(--ratio-landscape);
    }

    @media (--sm-n-below) {
      width: calc(2.5 * var(--space-2xl));
    }

    background-size: cover;
    background-position: center;
    border-top-left-radius: 0.25rem;
    border-bottom-left-radius: 0.25rem;
    background-color: var(--purple);
    background-blend-mode: screen;
    filter: saturate(0.75);
    // Its own layer: iPhones drew only the part of a filtered image that was in
    // view, and left the rest blank when the card was swiped in.
    will-change: transform;
  }

  .icon {
    position: absolute;
    top: var(--space-2xs);
    right: calc(-1 * var(--space-2xs));
    transition: all 0.35s ease;
  }

  .label {
    width: calc(100% - 2 * var(--space-3xl));
    @media (--md-n-below) {
      width: calc(100% - 2 * var(--space-2xl));
    }
    @media (--sm-n-below) {
      width: calc(100% - 2.5 * var(--space-2xl));
    }

    padding-block: var(--space-m);
    display: flex;
    flex-flow: column;
    justify-content: center;
    margin-inline: var(--space-s);
    text-align: left;
    color: var(--black-soft);
    letter-spacing: 0;
    position: relative;

    .title {
      font-size: var(--font-size--1);
      color: var(--black-soft);
      font-weight: var(--font-weight-bold);
      font-family: var(--font-sans);
      line-height: var(--line-height-medium);
    }

    p {
      margin-block: var(--space-3xs);
      font-style: italic;
      font-family: var(--font-serif);
      font-size: var(--font-size-0);
      line-height: var(--line-height-tight);
    }
  }
</style>
