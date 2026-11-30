<script lang="ts">
	import { OPENPLAN_APP_STORE } from '$lib/apps';
	import { trackOutbound } from '$lib/analytics';
	import Seo from '$lib/Seo.svelte';
	import T from '$lib/i18n/T.svelte';
	import imgCap01 from '$lib/assets/capture/01-hero.webp';
	import imgCap02 from '$lib/assets/capture/02-3d.webp';
	import imgCap03 from '$lib/assets/capture/03-editor.webp';
	import imgCap04 from '$lib/assets/capture/04-export.webp';
	import imgCap05 from '$lib/assets/capture/05-closer.webp';

	let { data } = $props();
	const m = $derived(data.m);
	const t = $derived(data.m.capture);

	// Order and images; the texts (and the screenshots' alt texts) are in the message files.
	// The screenshots themselves stay in English in every language.
	const SHOTS = [
		{ key: 'welcome', src: imgCap05 },
		{ key: 'home', src: imgCap01 },
		{ key: 'editor', src: imgCap03 },
		{ key: 'view3d', src: imgCap02 },
		{ key: 'export', src: imgCap04 }
	] as const;
	const GROUPS = [
		{ key: 'scan', icon: '📱', screenshot: imgCap01 },
		{ key: 'edit', icon: '📐', screenshot: imgCap03 },
		{ key: 'view3d', icon: '🧊', screenshot: imgCap02 },
		{ key: 'export', icon: '📤', screenshot: imgCap04 },
		{ key: 'privacy', icon: '🔒', screenshot: imgCap05 }
	] as const;
	const STEPS = ['scan', 'refine', 'export'] as const;

	const shots = $derived(SHOTS.map((s) => ({ src: s.src, alt: t.gallery.alts[s.key] })));
	const featureGroups = $derived(GROUPS.map((g) => ({ ...t.groups[g.key], icon: g.icon, screenshot: g.screenshot })));
	const steps = $derived(STEPS.map((key) => t.steps[key]));
</script>

<Seo
	path="/capture"
	title={t.meta.title}
	description={t.meta.description}
	shareTitle={t.meta.shareTitle}
	shareDescription={t.meta.shareDescription}
	twitterTitle={t.meta.shareTitle}
	twitterDescription={t.meta.shareDescription}
	image="/capture/appstore-iphone/01-hero.png"
/>

<!-- Hero -->
<section class="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white">
	<div class="max-w-6xl mx-auto px-6 py-20 md:py-28">
		<div class="grid md:grid-cols-2 gap-12 items-center">
			<div class="text-center md:text-left">
				<p class="text-blue-400 font-semibold tracking-[0.2em] text-xs mb-5">OPENPLAN3D CAPTURE</p>
				<h1 class="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
					<T msg={t.hero.title} tags={{ hl: { el: 'span', class: 'text-blue-500' } }} />
				</h1>
				<p class="text-slate-400 text-lg max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed">
					{t.hero.sub}
				</p>
				<div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center">
					<a href={OPENPLAN_APP_STORE} onclick={() => trackOutbound('capture_hero_app_store', OPENPLAN_APP_STORE)} class="inline-flex items-center gap-2.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3.5 rounded-xl text-lg transition-colors">
						<svg viewBox="0 0 384 512" class="w-5 h-5 fill-current" aria-hidden="true"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
						{m.common.appStore}
					</a>
					<a
						href="https://github.com/theLodgeBots"
						target="_blank"
						rel="noopener"
						class="inline-flex items-center gap-2 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-medium px-6 py-3.5 rounded-xl text-lg transition-colors"
					>
						⭐ {t.hero.github}
					</a>
				</div>
				<p class="text-slate-500 text-sm mt-5">{t.hero.requires}</p>
			</div>

			<!-- Hero screenshot -->
			<div class="flex justify-center md:justify-end">
				<img
					src={imgCap01}
					alt={t.hero.imageAlt}
					class="w-full max-w-[300px] rounded-[2rem] shadow-2xl ring-1 ring-white/10"
					loading="eager"
				/>
			</div>
		</div>
	</div>
</section>

<!-- Screenshot gallery -->
<section class="bg-slate-800 py-16 border-y border-slate-700">
	<div class="max-w-6xl mx-auto px-6">
		<h2 class="text-2xl md:text-3xl font-bold text-white text-center mb-3">{t.gallery.title}</h2>
		<p class="text-slate-400 text-center max-w-2xl mx-auto mb-12">{t.gallery.lead}</p>
		<div class="flex gap-5 overflow-x-auto pb-4 snap-x md:grid md:grid-cols-5 md:gap-4 md:overflow-visible">
			{#each shots as shot}
				<figure class="snap-center shrink-0 w-[220px] md:w-auto">
					<img
						src={shot.src}
						alt={shot.alt}
						class="w-full rounded-2xl shadow-xl ring-1 ring-white/10"
						loading="lazy"
					/>
				</figure>
			{/each}
		</div>
	</div>
</section>

<!-- Feature groups -->
<section class="bg-white py-20">
	<div class="max-w-4xl mx-auto px-6 space-y-20">
		{#each featureGroups as group, i}
			<article class="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
				<div class={i % 2 === 1 ? 'md:order-2' : ''}>
					<div class="text-4xl mb-4">{group.icon}</div>
					<h2 class="text-2xl font-bold text-slate-900 mb-3">{group.title}</h2>
					<p class="text-slate-500 leading-relaxed mb-4">{group.desc}</p>
					<ul class="space-y-2">
						{#each group.bullets as bullet}
							<li class="flex items-start gap-2 text-sm text-slate-600">
								<span class="text-blue-500 mt-0.5">✓</span>
								<span>{bullet}</span>
							</li>
						{/each}
					</ul>
				</div>
				<div class={`flex justify-center ${i % 2 === 1 ? 'md:order-1' : ''}`}>
					<img
						src={group.screenshot}
						alt={group.alt}
						class="w-full max-w-[280px] rounded-3xl shadow-xl ring-1 ring-slate-200"
						loading="lazy"
					/>
				</div>
			</article>
		{/each}
	</div>
</section>

<!-- How it works -->
<section class="bg-slate-50 py-20 border-t border-slate-200">
	<div class="max-w-5xl mx-auto px-6">
		<h2 class="text-3xl font-bold text-slate-900 text-center mb-14">{t.steps.title}</h2>
		<div class="grid sm:grid-cols-3 gap-8">
			{#each steps as step, i}
				<div class="text-center">
					<div class="w-12 h-12 mx-auto mb-5 rounded-full bg-blue-500 text-white font-bold text-lg flex items-center justify-center shadow-lg shadow-blue-500/25">{i + 1}</div>
					<h3 class="text-lg font-semibold text-slate-900 mb-2">{step.title}</h3>
					<p class="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- CTA -->
<section class="bg-slate-900 py-20">
	<div class="max-w-3xl mx-auto px-6 text-center">
		<h2 class="text-3xl md:text-4xl font-bold text-white mb-4">{t.cta.title}</h2>
		<p class="text-slate-400 text-lg mb-8">{t.cta.body}</p>
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a href={OPENPLAN_APP_STORE} onclick={() => trackOutbound('capture_bottom_app_store', OPENPLAN_APP_STORE)} class="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-lg text-lg transition-colors">{m.common.appStore}</a>
			<a
				href="https://app.openplan3d.com"
				class="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-lg text-lg transition-colors shadow-lg shadow-blue-500/25"
			>
				{t.cta.editor} →
			</a>
			<a
				href="https://github.com/theLodgeBots"
				target="_blank"
				rel="noopener"
				class="inline-block border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-medium px-8 py-3.5 rounded-lg text-lg transition-colors"
			>
				{t.cta.github} →
			</a>
		</div>
	</div>
</section>
