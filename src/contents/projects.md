---
title: Portfolio | Prasanta Kumar Dutta

description: Award-winning portfolio of data visualization, information design, and visual journalism projects by Prasanta Kumar Dutta, an Information Experience Designer at Reuters.

image: share.webp

type: collection

published: true
---

<script>
  import ZineGrid from '$lib/components/custom/projects/ZineGrid/index.svelte';
  import ProjectsGrid from '$lib/components/custom/projects/ProjectsGrid/index.svelte';
  import { asset } from '$app/paths';
  import ReferralCard from '$lib/components/ui/ReferralCard/index.svelte';
  import Container from '$lib/components/ui/Container/index.svelte';
  import { page } from '$app/state';

  let contents = page.data.contents
    .filter((d) => d.type === 'project')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
</script>

<svelte:head>
  {#each contents.slice(0, 3) as post}
    <link rel="preload" href={asset('/media/' + post.intro.img)} as="image" fetchpriority="high">
  {/each}
</svelte:head>

<ProjectsGrid posts={contents} />

<ZineGrid />

<Container width="md" style="text-align: center; margin-block-start: var(--space-2xl);">
  <ReferralCard
    url="https://muckrack.com/pkddapacific"
    image={asset('/media/muckrack.webp')}
    title="Muckrack portfolio"
    description="Visual journalism and data graphics projects"
  />
</Container>

<Container width="md" style="text-align: center;">
  <ReferralCard
    url="https://www.behance.net/pkddapacific"
    image={asset('/media/behance.webp')}
    title="Behance portfolio"
    description="More design projects"
  />
</Container>
