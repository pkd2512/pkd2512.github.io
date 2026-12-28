<script>
  import LinkButton from '$lib/components/ui/LinkButton/index.svelte';

  // @ts-ignore
  import socialUrls from '/src/contents/data/socialurls.csv';

  const email = socialUrls.find((s) => s.name === 'Email').url;
  const subject = encodeURIComponent('Invitation to speak or run a workshop');
</script>

<p>
  Want me to speak or run a workshop at your event?
  <LinkButton label="Email me" url="mailto:{email}?subject={subject}" />
</p>
