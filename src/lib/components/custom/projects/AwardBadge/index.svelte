<script>
  import Icon from '@iconify/svelte';
  import media from '$utils/media';
  import awardSize from '$utils/awardSize';

  /**
   * @type {{ type: string; logo?: string; url?: string; label?: string; link?: boolean; inverted?: boolean; size?: string; }}
   */
  let {
    type,
    logo = '',
    url = '',
    label = '',
    link = false,
    inverted = false,
    size = '3',
  } = $props();

  // Laurels sit a step smaller than the logo so wide logos keep their room.
  const laurelSize = $derived(parseFloat(size) * 0.75);
</script>

<div
  class="badge"
  class:clickable={link}
  class:inverted
  tabindex={link && url ? 0 : -1}
  title={type}
  style="--size:{size}rem"
>
  <Icon
    class="laurel"
    icon="hugeicons:laurel-wreath-left-02"
    height="{laurelSize}rem"
    style="color: {inverted ? 'var(--white-soft)' : 'var(--purple-soft)'}"
  />

  {#if logo}
    <img
      class="logo"
      src={media('/media/' + logo)}
      alt={type}
      {...awardSize(logo)}
    />
  {/if}

  <Icon
    class="laurel"
    icon="hugeicons:laurel-wreath-right-02"
    height="{laurelSize}rem"
    style="color: {inverted ? 'var(--white-soft)' : 'var(--purple-soft)'}"
  />
</div>

<style lang="scss">
  .badge {
    display: inline-flex;
    align-items: center;
    padding: var(--space-3xs) 0;
    background-color: var(--white-soft);
    backdrop-filter: blur(8px);
    text-decoration: none;
    cursor: default;
    transition: box-shadow 0.2s;
    font-size: var(--font-size--1);

    &.inverted {
      background-color: var(--purple-soft);
    }

    pointer-events: none;

    &.clickable {
      pointer-events: all;
    }

    &[href] {
      cursor: pointer;

      &:hover {
        box-shadow: var(--shadow-2);
      }
    }

    :global(.laurel path) {
      // stroke-width: 1px;
    }

    // Never let the laurels be squeezed by a wide logo; the logo gives way.
    :global(.laurel) {
      flex-shrink: 0;
    }
  }

  .logo {
    width: auto;
    height: var(--size);
    min-width: 0;
    object-fit: contain;

    filter: brightness(0) saturate(100%) invert(17%) sepia(38%) saturate(2250%)
      hue-rotate(237deg) brightness(94%) contrast(92%);
  }

  .badge.inverted {
    .logo {
      filter: brightness(0) saturate(100%) invert(100%) sepia(0%)
        saturate(7500%) hue-rotate(247deg) brightness(103%) contrast(103%);
    }
  }
</style>
