<!--
	Per-page <head>: title, descriptions, canonical, hreflang alternates and social tags.

	`path` is the page's English path ('/', '/help'). The canonical points at the page in its own
	language; the hreflang set lists the page in every enabled language plus x-default (English).
	`share*` are the Open Graph texts and `twitter*` the Twitter-card texts; each is only emitted
	when given, except og:title / og:description, which fall back to the page's own.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { DEFAULT_LOCALE, ENABLED_LOCALES, LOCALES, ORIGIN, absoluteUrl } from '$lib/i18n/config';

	let {
		path,
		title,
		description,
		shareTitle = title,
		shareDescription = description,
		twitterTitle,
		twitterDescription,
		image = '/screenshots/og-2d-floorplan.jpg',
		twitterImage = true
	}: {
		path: string;
		title: string;
		description: string;
		shareTitle?: string;
		shareDescription?: string;
		twitterTitle?: string;
		twitterDescription?: string;
		image?: string;
		twitterImage?: boolean;
	} = $props();

	const lang = $derived(page.data.lang);
	const url = $derived(absoluteUrl(path, lang));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="keywords" content={page.data.m.site.keywords} />
	<link rel="canonical" href={url} />
	{#each ENABLED_LOCALES as code (code)}
		<link rel="alternate" hreflang={LOCALES[code].htmlLang} href={absoluteUrl(path, code)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={absoluteUrl(path, DEFAULT_LOCALE)} />
	<meta property="og:url" content={url} />
	<meta property="og:locale" content={LOCALES[lang].ogLocale} />
	{#each ENABLED_LOCALES as code (code)}
		{#if code !== lang}
			<meta property="og:locale:alternate" content={LOCALES[code].ogLocale} />
		{/if}
	{/each}
	<meta property="og:title" content={shareTitle} />
	<meta property="og:description" content={shareDescription} />
	<meta property="og:image" content={ORIGIN + image} />
	<meta name="twitter:card" content="summary_large_image" />
	{#if twitterTitle}<meta name="twitter:title" content={twitterTitle} />{/if}
	{#if twitterDescription}<meta name="twitter:description" content={twitterDescription} />{/if}
	{#if twitterImage}<meta name="twitter:image" content={ORIGIN + image} />{/if}
</svelte:head>
