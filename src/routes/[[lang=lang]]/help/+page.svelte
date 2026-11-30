<script lang="ts">
	import Seo from '$lib/Seo.svelte';
	import T from '$lib/i18n/T.svelte';
	import type { TagSpec } from '$lib/i18n/format';

	let { data } = $props();
	const m = $derived(data.m);
	const t = $derived(data.m.help);

	const EDITOR = 'https://app.openplan3d.com';

	/**
	 * The page's structure: sections and the answers in each, in order. The ids are the URL
	 * anchors (/help#move-to-floor) and stay in English in every language, so links to an answer
	 * keep working. The texts are in the message files under `help.sections` and `help.answers`.
	 */
	const SECTIONS = [
		{ id: '3d-view', faqs: ['ceiling'] },
		{ id: 'floors', faqs: ['scan-floors', 'combine-scans', 'move-to-floor', 'floor-heights', 'split-level'] },
		{ id: 'stairs', faqs: ['add-stairs', 'landings', 'stairwell'] }
	] as const;

	// An answer's body is a list of blocks; list items may carry a nested bullet list.
	type HelpItem = string | { readonly text: string; readonly ul: readonly HelpItem[] };
	type HelpBlock = { readonly p: string } | { readonly ul: readonly HelpItem[] } | { readonly ol: readonly HelpItem[] };

	const sections = $derived(
		SECTIONS.map((s) => ({
			id: s.id,
			title: t.sections[s.id],
			faqs: s.faqs.map((id) => {
				const answer: { q: string; a: string; body: readonly HelpBlock[] } = t.answers[id];
				// `a` is the plain-text summary, used for the FAQPage structured data.
				return { id, q: answer.q, a: data.fmt(answer.a), body: answer.body };
			})
		}))
	);

	// <link-ID>…</link-ID> in an answer links to another answer on this page.
	const tags: Record<string, TagSpec> = Object.fromEntries(
		SECTIONS.flatMap((s) => [s.id, ...s.faqs]).map((id) => [`link-${id}`, { href: `#${id}` }])
	);

	const jsonLd = $derived(
		`<script type="application/ld+json">${JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: sections.flatMap((s) =>
				s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
			)
		}).replace(/</g, '\\u003c')}<\/script>`
	);
</script>

<Seo
	path="/help"
	title={t.meta.title}
	description={t.meta.description}
	shareTitle={t.meta.shareTitle}
	shareDescription={t.meta.shareDescription}
	twitterImage={false}
/>
<svelte:head>
	{@html jsonLd}
</svelte:head>

{#snippet items(list: readonly HelpItem[])}
	{#each list as item}
		{#if typeof item === 'string'}
			<li><T msg={item} {tags} /></li>
		{:else}
			<li>
				<T msg={item.text} {tags} />
				<ul>{@render items(item.ul)}</ul>
			</li>
		{/if}
	{/each}
{/snippet}

<div class="page">
	<section class="hero">
		<div class="eyebrow-pill">{t.hero.pill}</div>
		<h1>{t.hero.title}</h1>
		<p class="hero-sub">{t.hero.sub}</p>
	</section>

	<section class="section">
		<nav class="toc" aria-label={t.toc}>
			{#each sections as s}
				<div class="toc-group">
					<a class="toc-h" href={`#${s.id}`}>{s.title}</a>
					<ul>
						{#each s.faqs as f}
							<li><a href={`#${f.id}`}>{f.q}</a></li>
						{/each}
					</ul>
				</div>
			{/each}
		</nav>

		{#each sections as s}
			<div class="help-section" id={s.id}>
				<h2>{s.title}</h2>
				{#each s.faqs as f}
					<article class="faq-item" id={f.id}>
						<h3><a href={`#${f.id}`}>{f.q}</a></h3>
						<div class="answer">
						{#each f.body as block}
							{#if 'p' in block}
								<p><T msg={block.p} {tags} /></p>
							{:else if 'ol' in block}
								<ol>{@render items(block.ol)}</ol>
							{:else}
								<ul>{@render items(block.ul)}</ul>
							{/if}
						{/each}
					</div>
					</article>
				{/each}
			</div>
		{/each}

		<p class="more">
			<T
				msg={t.more}
				tags={{
					github: { href: 'https://github.com/theLodgeBots/open3dFloorplan/issues', target: '_blank', rel: 'noopener' },
					faq: { href: data.href('/#faq') }
				}}
			/>
		</p>
	</section>

	<section class="cta">
		<h2>{t.cta.title}</h2>
		<p>{t.cta.body}</p>
		<div class="hero-btns">
			<a class="btn btn-white" href={EDITOR}>{m.common.openEditor}</a>
			<a class="btn btn-ghost" href={data.href('/capture')}>{m.common.getIphoneApp}</a>
		</div>
	</section>
</div>

<style>
	.page {
		background: #fff;
	}

	.hero {
		background: var(--navy);
		background-image: linear-gradient(var(--grid-navy) 1px, transparent 1px), linear-gradient(90deg, var(--grid-navy) 1px, transparent 1px);
		background-size: 40px 40px;
		padding: 72px var(--edge);
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
	}
	.eyebrow-pill {
		padding: 7px 16px;
		border-radius: 16px;
		background: rgba(255, 255, 255, 0.1);
		color: var(--on-navy-body);
		font-size: 14px;
		font-weight: 500;
		margin-bottom: 22px;
	}
	.hero h1 {
		margin: 0;
		font-size: 48px;
		font-weight: 700;
		letter-spacing: -1.1px;
		color: #fff;
		line-height: 1.1;
		max-width: 820px;
	}
	.hero-sub {
		margin: 20px 0 0;
		font-size: 19px;
		color: var(--on-navy-body);
		line-height: 1.55;
		max-width: 680px;
	}

	.section {
		padding: 64px var(--edge) 80px;
	}

	.toc {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
		margin-bottom: 56px;
		padding: 24px 26px;
		background: var(--surface-alt);
		border: 0.5px solid var(--border);
		border-radius: 16px;
	}
	.toc-h {
		display: block;
		font-size: 13px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		color: var(--indigo);
		font-weight: 600;
		margin-bottom: 10px;
	}
	.toc ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.toc li a {
		font-size: 14.5px;
		line-height: 1.45;
		color: var(--text-body-dark);
	}
	.toc a:hover {
		color: var(--indigo);
	}

	.help-section {
		max-width: 820px;
		margin: 0 auto 48px;
		scroll-margin-top: 80px;
	}
	.help-section h2 {
		margin: 0 0 8px;
		font-size: 30px;
		font-weight: 700;
		letter-spacing: -0.6px;
		color: var(--navy);
		line-height: 1.2;
	}

	.faq-item {
		padding: 26px 0;
		border-bottom: 0.5px solid #e2e4ee;
		scroll-margin-top: 80px;
	}
	.faq-item:last-child {
		border-bottom: none;
	}
	.faq-item h3 {
		margin: 0 0 12px;
		font-size: 20px;
		font-weight: 700;
		line-height: 1.35;
	}
	.faq-item h3 a {
		color: var(--navy);
	}
	.faq-item h3 a:hover {
		color: var(--indigo);
	}
	.answer :global(p),
	.answer :global(li) {
		font-size: 16px;
		line-height: 1.65;
		color: var(--text-body);
	}
	.answer :global(p) {
		margin: 0 0 12px;
	}
	.answer :global(ul),
	.answer :global(ol) {
		margin: 0 0 12px;
		padding-left: 22px;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.answer :global(ul) {
		list-style: disc;
	}
	.answer :global(ol) {
		list-style: decimal;
	}
	.answer :global(li ul) {
		margin: 8px 0 0;
		list-style: circle;
	}
	.answer :global(li::marker) {
		color: var(--indigo);
		font-weight: 600;
	}
	.answer :global(strong) {
		color: var(--text-body-dark);
		font-weight: 600;
	}
	.answer :global(a) {
		color: var(--indigo);
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.more {
		max-width: 820px;
		margin: 0 auto;
		font-size: 15.5px;
		color: var(--text-body);
	}
	.more :global(a) {
		color: var(--indigo);
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.cta {
		background: var(--navy);
		background-image: linear-gradient(var(--grid-navy) 1px, transparent 1px), linear-gradient(90deg, var(--grid-navy) 1px, transparent 1px);
		background-size: 40px 40px;
		padding: 72px var(--edge);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 18px;
		text-align: center;
	}
	.cta h2 {
		margin: 0;
		font-size: 36px;
		font-weight: 700;
		letter-spacing: -0.8px;
		color: #fff;
		line-height: 1.1;
	}
	.cta p {
		margin: 0;
		font-size: 18px;
		color: var(--on-navy-body);
	}
	.hero-btns {
		display: flex;
		gap: 14px;
		margin-top: 8px;
		flex-wrap: wrap;
		justify-content: center;
	}
	.btn {
		display: inline-flex;
		align-items: center;
		font-weight: 600;
		white-space: nowrap;
		height: 52px;
		padding: 0 28px;
		border-radius: 13px;
		font-size: 16px;
		transition: background-color 0.15s ease;
	}
	.btn-white {
		background: #fff;
		color: var(--navy) !important;
	}
	.btn-white:hover {
		background: #eef0f6;
	}
	.btn-ghost {
		background: rgba(255, 255, 255, 0.1);
		border: 1px solid rgba(255, 255, 255, 0.22);
		color: #fff !important;
	}
	.btn-ghost:hover {
		background: rgba(255, 255, 255, 0.18);
	}

	@media (max-width: 960px) {
		/* Long button labels (other languages) wrap instead of overflowing a narrow phone. */
		.btn {
			white-space: normal;
			text-align: center;
			line-height: 1.2;
		}
		.hero {
			padding: 52px 22px;
		}
		.hero h1 {
			font-size: 32px;
		}
		.hero-sub {
			font-size: 17px;
		}
		.section {
			padding: 40px 22px 56px;
		}
		.toc {
			grid-template-columns: 1fr;
			padding: 20px;
			margin-bottom: 40px;
		}
		.help-section h2 {
			font-size: 25px;
		}
		.faq-item h3 {
			font-size: 18px;
		}
		.cta {
			padding: 52px 22px;
		}
		.cta h2 {
			font-size: 28px;
		}
	}
</style>
