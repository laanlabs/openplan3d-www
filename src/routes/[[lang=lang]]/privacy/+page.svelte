<script lang="ts">
	import Seo from '$lib/Seo.svelte';
	import T from '$lib/i18n/T.svelte';
	import { formatDate } from '$lib/i18n/config';

	let { data } = $props();
	const t = $derived(data.m.privacy);

	// ISO date of the last change to the policy; shown in the page's language.
	const LAST_UPDATED = '2026-12-13';

	const email = { href: 'mailto:labs@laan.com', class: 'text-blue-500 hover:text-blue-600 font-medium' };
</script>

<Seo
	path="/privacy"
	title={t.meta.title}
	description={t.meta.description}
	shareDescription={t.meta.shareDescription}
	twitterTitle={t.meta.title}
	twitterDescription={t.meta.shareDescription}
/>
<svelte:head>
	<meta name="robots" content="index, follow" />
</svelte:head>

<section class="bg-gradient-to-b from-slate-900 to-slate-800 text-white py-20">
	<div class="max-w-4xl mx-auto px-6 text-center">
		<h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-6"><T msg={t.hero.title} tags={{ hl: { el: 'span', class: 'text-blue-500' } }} /></h1>
		<p class="text-slate-400 text-lg">{t.hero.sub}</p>
		<p class="text-slate-500 text-sm mt-4">{data.fmt(t.hero.updated, { date: formatDate(LAST_UPDATED, data.lang) })}</p>
		{#if data.lang !== 'en'}
			<p class="text-slate-300 text-sm mt-4 max-w-2xl mx-auto"><T msg={t.authoritative} tags={{ english: { href: '/privacy', hreflang: 'en', class: 'underline hover:text-white', 'data-sveltekit-reload': '' } }} /></p>
		{/if}
	</div>
</section>

<main class="bg-white py-20">
	<div class="max-w-3xl mx-auto px-6 space-y-12">
		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.short.title}</h2>
			<ul class="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
				{#each t.short.items as item}
					<li>{item}</li>
				{/each}
			</ul>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.who.title}</h2>
			<p class="text-slate-600 leading-relaxed">
				<T msg={t.who.body} tags={{ email }} />
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.collect.title}</h2>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.collect.intro}
			</p>
			<h3 class="text-lg font-semibold text-slate-900 mb-2">{t.collect.providedTitle}</h3>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.collect.provided}
			</p>
			<h3 class="text-lg font-semibold text-slate-900 mb-2">{t.collect.usageTitle}</h3>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.collect.usage}
			</p>
			<h3 class="text-lg font-semibold text-slate-900 mb-2">{t.collect.plansTitle}</h3>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.collect.plans}
			</p>
			<h3 class="text-lg font-semibold text-slate-900 mb-2">{t.collect.sharedTitle}</h3>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.collect.sharedIntro}
			</p>
			<ul class="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
				{#each t.collect.sharedItems as item}
					<li><T msg={item} /></li>
				{/each}
			</ul>
			<p class="text-slate-600 leading-relaxed mt-4">
				{t.collect.sharedOutro}
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.use.title}</h2>
			<p class="text-slate-600 leading-relaxed mb-4">{t.use.intro}</p>
			<ul class="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
				{#each t.use.items as item}
					<li>{item}</li>
				{/each}
			</ul>
			<p class="text-slate-600 leading-relaxed mt-4">
				<T msg={t.use.notSold} />
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.cookies.title}</h2>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.cookies.p1}
			</p>
			<p class="text-slate-600 leading-relaxed">
				{t.cookies.p2}
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.thirdParty.title}</h2>
			<p class="text-slate-600 leading-relaxed mb-4">
				{t.thirdParty.intro}
			</p>
			<ul class="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
				{#each t.thirdParty.items as item}
					<li><T msg={item} /></li>
				{/each}
			</ul>
			<p class="text-slate-600 leading-relaxed mt-4">
				{t.thirdParty.outro}
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.retention.title}</h2>
			<p class="text-slate-600 leading-relaxed">
				{t.retention.body}
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.rights.title}</h2>
			<p class="text-slate-600 leading-relaxed">
				<T msg={t.rights.body} tags={{ email }} />
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.children.title}</h2>
			<p class="text-slate-600 leading-relaxed">
				{t.children.body}
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.changes.title}</h2>
			<p class="text-slate-600 leading-relaxed">
				{t.changes.body}
			</p>
		</section>

		<section>
			<h2 class="text-2xl font-bold text-slate-900 mb-4">{t.contact.title}</h2>
			<p class="text-slate-600 leading-relaxed">
				<T msg={t.contact.body} tags={{ email }} />
			</p>
		</section>
	</div>
</main>

<!-- CTA -->
<section class="bg-slate-50 py-20">
	<div class="max-w-3xl mx-auto px-6 text-center">
		<h2 class="text-3xl font-bold text-slate-900 mb-4">{t.cta.title}</h2>
		<p class="text-slate-500 text-lg mb-8">{t.cta.body}</p>
		<a
			href="https://app.openplan3d.com"
			class="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-lg text-lg transition-colors shadow-lg shadow-blue-500/25"
		>
			{data.m.common.tryFreeEditor} →
		</a>
	</div>
</section>
