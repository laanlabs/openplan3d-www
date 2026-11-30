<script lang="ts">
	import { competitors, otherAlternatives, LAST_REVIEWED } from '$lib/competitors';
	import ComparisonTable from '$lib/ComparisonTable.svelte';
	import Seo from '$lib/Seo.svelte';
	import { formatMonth } from '$lib/i18n/config';

	let { data } = $props();
	const m = $derived(data.m);
	const t = $derived(data.m.alternatives);

	const EDITOR = 'https://app.openplan3d.com';

	// Order of the FAQ entries; the texts are in the message files.
	const FAQS = ['magicplan', 'watermarks', 'dxf'] as const;
	const faqs = $derived(FAQS.map((key) => t.faq.items[key]));

	const jsonLd = $derived(
		`<script type="application/ld+json">${JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
		}).replace(/</g, '\\u003c')}<\/script>`
	);
</script>

<Seo
	path="/alternatives"
	title={t.meta.title}
	description={t.meta.description}
	shareTitle={t.meta.shareTitle}
	shareDescription={t.meta.shareDescription}
	twitterTitle={t.meta.twitterTitle}
	twitterDescription={t.meta.twitterDescription}
/>
<svelte:head>
	{@html jsonLd}
</svelte:head>

<div class="page">
	<!-- Hero -->
	<section class="hero">
		<div class="eyebrow-pill">{t.hero.pill}</div>
		<h1>{t.hero.title}</h1>
		<p class="hero-sub">{t.hero.sub}</p>
		<div class="hero-btns">
			<a class="btn btn-white" href={EDITOR}>{m.common.startDesigning}</a>
			<a class="btn btn-ghost" href={data.href('/capture')}>{m.common.getIphoneApp}</a>
		</div>
	</section>

	<!-- Comparison table -->
	<section class="section">
		<div class="section-head">
			<div class="eyebrow">{t.table.eyebrow}</div>
			<h2>{t.table.title}</h2>
		</div>
		<div class="compare-wrap">
			<ComparisonTable />
		</div>
		<p class="compare-note">{data.fmt(t.table.note, { date: formatMonth(LAST_REVIEWED, data.lang) })}</p>

		<div class="more-alts">
			<h3>{t.more.title}</h3>
			<p>{t.more.body}</p>
			<ul class="alt-pills">
				{#each otherAlternatives as name}
					<li>{name}</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- Per-competitor -->
	<section class="section section-alt">
		<div class="section-head">
			<div class="eyebrow">{t.vs.eyebrow}</div>
			<h2>{t.vs.title}</h2>
		</div>
		<div class="vs-grid">
			{#each competitors as c}
				<article class="vs-card">
					<h3>{data.fmt(t.vs.heading, { name: c.name })}</h3>
					<p class="vs-what">{t.vs.items[c.key].what}</p>
					<p class="vs-angle">{t.vs.items[c.key].angle}</p>
				</article>
			{/each}
		</div>
	</section>

	<!-- FAQ -->
	<section class="section faq">
		<div class="faq-intro">
			<div class="eyebrow">{m.common.faq}</div>
			<h2>{t.faq.title}</h2>
		</div>
		<div class="faq-list">
			{#each faqs as f}
				<div class="faq-item">
					<h3>{f.q}</h3>
					<p>{f.a}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- CTA -->
	<section class="cta">
		<h2>{t.cta.title}</h2>
		<p>{t.cta.body}</p>
		<div class="hero-btns">
			<a class="btn btn-white" href={EDITOR}>{m.common.launchEditor}</a>
			<a class="btn btn-ghost" href={data.href('/features')}>{t.cta.features}</a>
		</div>
	</section>
</div>

<style>
	.page {
		background: #fff;
	}
	/* Hero */
	.hero {
		background: var(--navy);
		background-image: linear-gradient(var(--grid-navy) 1px, transparent 1px), linear-gradient(90deg, var(--grid-navy) 1px, transparent 1px);
		background-size: 40px 40px;
		padding: 80px var(--edge);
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
		font-size: 52px;
		font-weight: 700;
		letter-spacing: -1.2px;
		color: #fff;
		line-height: 1.1;
		max-width: 820px;
	}
	.hero-sub {
		margin: 20px 0 0;
		font-size: 19px;
		color: var(--on-navy-body);
		line-height: 1.55;
		max-width: 720px;
	}
	.hero-btns {
		display: flex;
		gap: 14px;
		margin-top: 32px;
		flex-wrap: wrap;
		justify-content: center;
	}
	.btn {
		display: inline-flex;
		align-items: center;
		gap: 8px;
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

	/* Sections */
	.section {
		padding: 80px var(--edge);
	}
	.section-alt {
		background: var(--surface-alt);
	}
	.section-head {
		display: flex;
		flex-direction: column;
		gap: 12px;
		max-width: 760px;
		margin-bottom: 40px;
	}
	.eyebrow {
		font-size: 13px;
		letter-spacing: 2px;
		text-transform: uppercase;
		color: var(--indigo);
		font-weight: 600;
	}
	.section h2 {
		margin: 0;
		font-size: 34px;
		font-weight: 700;
		letter-spacing: -0.7px;
		color: var(--navy);
		line-height: 1.15;
	}
	.compare-wrap {
		margin-top: 8px;
	}
	.compare-note {
		margin: 18px 0 0;
		font-size: 13px;
		color: var(--text-muted);
		line-height: 1.5;
	}

	/* More alternatives (SEO name list) */
	.more-alts {
		margin-top: 40px;
		padding-top: 32px;
		border-top: 0.5px solid var(--border);
	}
	.more-alts h3 {
		margin: 0 0 8px;
		font-size: 18px;
		font-weight: 700;
		color: var(--navy);
	}
	.more-alts p {
		margin: 0 0 16px;
		font-size: 15px;
		line-height: 1.6;
		color: var(--text-body);
		max-width: 720px;
	}
	.alt-pills {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	.alt-pills li {
		padding: 7px 14px;
		border-radius: 20px;
		background: var(--surface-alt);
		border: 0.5px solid var(--border);
		font-size: 14px;
		font-weight: 500;
		color: var(--text-body-dark);
	}

	/* Per-competitor cards */
	.vs-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 20px;
	}
	.vs-card {
		background: #fff;
		border: 0.5px solid var(--border);
		border-radius: 16px;
		padding: 26px;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.vs-card h3 {
		margin: 0;
		font-size: 19px;
		font-weight: 700;
		color: var(--navy);
	}
	.vs-what {
		margin: 0;
		font-size: 14.5px;
		line-height: 1.55;
		color: var(--text-muted);
	}
	.vs-angle {
		margin: 0;
		font-size: 15px;
		line-height: 1.6;
		color: var(--text-body);
	}

	/* FAQ */
	.faq {
		display: flex;
		gap: 64px;
	}
	.faq-intro {
		flex: 0 0 300px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.faq-list {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
	.faq-item {
		padding: 22px 0;
		border-bottom: 0.5px solid #e2e4ee;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.faq-item:last-child {
		border-bottom: none;
	}
	.faq-item h3 {
		margin: 0;
		font-size: 18px;
		font-weight: 700;
		color: var(--navy);
	}
	.faq-item p {
		margin: 0;
		font-size: 15.5px;
		line-height: 1.6;
		color: var(--text-body);
	}

	/* CTA */
	.cta {
		background: var(--navy);
		background-image: linear-gradient(var(--grid-navy) 1px, transparent 1px), linear-gradient(90deg, var(--grid-navy) 1px, transparent 1px);
		background-size: 40px 40px;
		padding: 80px var(--edge);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 20px;
		text-align: center;
	}
	.cta h2 {
		margin: 0;
		font-size: 38px;
		font-weight: 700;
		letter-spacing: -0.9px;
		color: #fff;
		line-height: 1.1;
	}
	.cta p {
		margin: 0;
		font-size: 18px;
		color: var(--on-navy-body);
	}

	@media (max-width: 960px) {
		/* Long button labels (other languages) wrap instead of overflowing a narrow phone. */
		.btn {
			white-space: normal;
			text-align: center;
			line-height: 1.2;
		}
		.hero {
			padding: 56px 22px;
		}
		.hero h1 {
			font-size: 34px;
		}
		.hero-sub {
			font-size: 17px;
		}
		.section {
			padding: 56px 22px;
		}
		.section h2 {
			font-size: 28px;
		}
		.vs-grid {
			grid-template-columns: 1fr;
		}
		.faq {
			flex-direction: column;
			gap: 28px;
		}
		.faq-intro {
			flex-basis: auto;
		}
		.cta {
			padding: 56px 22px;
		}
		.cta h2 {
			font-size: 28px;
		}
	}
</style>
