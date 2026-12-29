<script lang="ts">
  import { canonical, withBase } from '$lib/paths';
  import { profile } from '$lib/content';

  interface Props {
    title: string;
    description: string;
    path?: string;
  }
  let { title, description, path = '/' }: Props = $props();
  const ogImage = `${profile.siteUrl}/og-image.png`;
  const url = $derived(canonical(path));
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <link rel="icon" href={withBase('/favicon.svg')} type="image/svg+xml" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />
</svelte:head>
