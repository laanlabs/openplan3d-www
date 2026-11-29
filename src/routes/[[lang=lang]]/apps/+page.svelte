<script lang="ts">
	import { localizedFamily } from '$lib/apps';
	import AppsPage from '$lib/laanlabs/AppsPage.svelte';
	import Seo from '$lib/Seo.svelte';

	let { data } = $props();
	const text = $derived(data.m.family.page);
	const family = $derived(localizedFamily(data.m));
</script>

<Seo path="/apps" title={text.metaTitle} description={text.metaDescription} twitterImage={false} />

<main class="apps-wrap">
	<AppsPage
		current="openplan3d"
		apps={family.apps}
		studio={family.studio}
		labels={{ ...text, lede: data.fmt(text.lede, { app: 'OpenPlan3D' }) }}
	/>
</main>

<style>
	.apps-wrap {
		padding: 0 var(--edge);
	}
	@media (max-width: 860px) {
		.apps-wrap {
			padding: 0 22px;
		}
	}
</style>
