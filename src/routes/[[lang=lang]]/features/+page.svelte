<script lang="ts">
	import imgFloorplan from '$lib/assets/2d-floorplan.webp';
	import img3dView from '$lib/assets/3d-view.webp';
	import Seo from '$lib/Seo.svelte';
	import T from '$lib/i18n/T.svelte';

	let { data } = $props();
	const t = $derived(data.m.features);

	const GITHUB = 'https://github.com/theLodgeBots/open3dFloorplan';

	// Order, icon and screenshot of each feature group; the texts are in the message files.
	const GROUPS = [
		{ key: 'drawing', icon: '✏️', screenshot: imgFloorplan },
		{ key: 'view3d', icon: '🧊', screenshot: img3dView },
		{ key: 'furniture', icon: '🪑' },
		{ key: 'roomplan', icon: '📱' },
		{ key: 'mesh', icon: '🧊' },
		{ key: 'units', icon: '📐' },
		{ key: 'export', icon: '📤' },
		{ key: 'floors', icon: '🏢' },
		{ key: 'textures', icon: '🎨' },
		{ key: 'free', icon: '🔓' }
	] as const;

	const featureGroups = $derived(
		GROUPS.map((g) => {
			const text: { title: string; desc: string; alt?: string; bullets: readonly string[] } = t.groups[g.key];
			return { ...text, icon: g.icon, screenshot: 'screenshot' in g ? g.screenshot : undefined };
		})
	);
</script>

<Seo path="/features" title={t.meta.title} description={t.meta.description} twitterTitle={t.meta.title} twitterDescription={t.meta.description} />

<section class="bg-gradient-to-b from-slate-900 to-slate-800 text-white py-20">
	<div class="max-w-4xl mx-auto px-6 text-center">
		<div class="inline-block bg-green-500/10 text-green-400 text-xs font-medium px-3 py-1 rounded-full mb-6 border border-green-500/20">
			{t.hero.pill}
		</div>
		<h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-6"><T msg={t.hero.title} tags={{ hl: { el: 'span', class: 'text-blue-500' } }} /></h1>
		<p class="text-slate-400 text-lg max-w-2xl mx-auto"><T msg={t.hero.sub} tags={{ github: { href: GITHUB, class: 'text-blue-400 hover:text-blue-300 underline' } }} /></p>
	</div>
</section>

<!-- Screenshots -->
<section class="bg-slate-800 py-16">
	<div class="max-w-6xl mx-auto px-6">
		<div class="grid md:grid-cols-2 gap-8">
			<figure class="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-2xl">
				<img src={imgFloorplan} alt={t.shots.floorplanAlt} class="w-full" />
				<figcaption class="text-slate-400 text-sm text-center py-3">{t.shots.floorplanCaption}</figcaption>
			</figure>
			<figure class="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-2xl">
				<img src={img3dView} alt={t.shots.view3dAlt} class="w-full" />
				<figcaption class="text-slate-400 text-sm text-center py-3">{t.shots.view3dCaption}</figcaption>
			</figure>
		</div>
	</div>
</section>

<section class="bg-white py-20">
	<div class="max-w-4xl mx-auto px-6 space-y-20">
		{#each featureGroups as group, i}
			<article class="grid md:grid-cols-2 gap-12 items-start">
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
				<div class={`bg-slate-50 rounded-xl border border-slate-200 overflow-hidden ${i % 2 === 1 ? 'md:order-1' : ''}`}>
					{#if group.screenshot}
						<img src={group.screenshot} alt={group.alt} class="w-full" />
					{:else}
						<div class="aspect-[4/3] flex items-center justify-center">
							<span class="text-6xl">{group.icon}</span>
						</div>
					{/if}
				</div>
			</article>
		{/each}
	</div>
</section>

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
				{t.cta.editor} →
			</a>
			<a
				href={GITHUB}
				class="inline-block border border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900 font-medium px-8 py-3.5 rounded-lg text-lg transition-colors"
			>
				{t.cta.source} →
			</a>
		</div>
	</div>
</section>
