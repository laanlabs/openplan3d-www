<script lang="ts">
	import { trackOutbound } from '$lib/analytics';
	import { localizedFamily } from '$lib/apps';
	import Seo from '$lib/Seo.svelte';
	import T from '$lib/i18n/T.svelte';

	let { data } = $props();
	const t = $derived(data.m.about);
	const siblings = $derived(localizedFamily(data.m).siblings);
</script>

<Seo path="/about" title={t.meta.title} description={t.meta.description} twitterTitle={t.meta.title} twitterDescription={t.meta.description} />

<section class="bg-gradient-to-b from-slate-900 to-slate-800 text-white py-20">
	<div class="max-w-4xl mx-auto px-6 text-center">
		<h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-6"><T msg={t.hero.title} tags={{ hl: { el: 'span', class: 'text-blue-500' } }} /></h1>
		<p class="text-slate-400 text-lg">{t.hero.sub}</p>
	</div>
</section>

<main class="bg-white py-20">
	<div class="max-w-3xl mx-auto px-6 space-y-12">
		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.vision.title}</h2>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.vision.p1}
			</p>
			<p class="text-slate-600 leading-relaxed">
				{t.vision.p2}
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.free.title}</h2>
			<p class="text-slate-600 leading-relaxed mb-4">
				<T msg={t.free.p1} />
			</p>
			<p class="text-slate-600 leading-relaxed">
				{t.free.p2}
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.openSource.title}</h2>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.openSource.body}
			</p>
			<a
				href="https://github.com/theLodgeBots/open3dFloorplan"
				class="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium transition-colors"
			>
				{data.fmt(t.openSource.link, { repo: 'theLodgeBots/open3dFloorplan' })} →
			</a>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.builtBy.title}</h2>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.builtBy.p1}
			</p>
			<p class="text-slate-600 leading-relaxed">
				{t.builtBy.p2}
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.otherApps.title}</h2>
			<p class="text-slate-600 leading-relaxed mb-6">
				{t.otherApps.body}
			</p>
			<div class="space-y-4">
				{#each siblings as app}
					<a
						href={app.url}
						target="_blank"
						rel="noopener"
						onclick={() => trackOutbound(`about_${app.slug}`, app.url)}
						class="block border border-slate-200 hover:border-blue-400 rounded-lg p-5 transition-colors"
					>
						<div class="flex items-baseline gap-3 mb-1">
							<span class="font-semibold text-slate-900">{app.name}</span>
							<span class="text-xs uppercase tracking-wide text-slate-400">{app.platform}</span>
						</div>
						<p class="text-slate-600 text-sm leading-relaxed">{app.blurb}</p>
					</a>
				{/each}
			</div>
		</section>
	</div>
</main>

<!-- CTA -->
<section class="bg-slate-50 py-20">
	<div class="max-w-3xl mx-auto px-6 text-center">
		<h2 class="text-3xl font-bold text-slate-900 mb-4">{t.cta.title}</h2>
		<p class="text-slate-500 text-lg mb-8">{t.cta.body}</p>
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a
				href="https://app.openplan3d.com"
				class="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-lg text-lg transition-colors shadow-lg shadow-blue-500/25"
			>
				{data.m.common.tryFreeEditor} →
			</a>
			<a
				href="https://github.com/theLodgeBots/open3dFloorplan"
				class="inline-block border border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900 font-medium px-8 py-3.5 rounded-lg text-lg transition-colors"
			>
				{t.cta.source} →
			</a>
		</div>
	</div>
</section>
