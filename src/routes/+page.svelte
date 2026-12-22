<script>
	import { PRINCIPLES, PROFILE, PROJECTS } from '$lib/data/site.js';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import ProjectDialog from '$lib/components/ProjectDialog.svelte';

	const featuredProjects = PROJECTS.filter((p) => p.featured);
	let activeProject = $state(null);
</script>

<svelte:head>
	<title>{PROFILE.name} &mdash; {PROFILE.role}</title>
	<meta name="description" content={PROFILE.summary} />
</svelte:head>

<section class="hero container" aria-labelledby="hero-heading">
	<div class="hero-copy">
		<p class="eyebrow">{PROFILE.role}</p>
		<h1 id="hero-heading" class="hero-title">
			Hi, I&rsquo;m {PROFILE.name}.
			<span class="hero-serif">{PROFILE.headline}</span>
		</h1>
		<p class="hero-summary">{PROFILE.summary}</p>

		<div class="hero-actions">
			<a id="hero-contact-btn" class="btn btn-primary" href={`mailto:${PROFILE.email}`}>
				Get in touch
			</a>
			<a id="hero-portfolio-btn" class="btn btn-secondary" href="/portfolio">
				View selected work &rarr;
			</a>
		</div>

		<div class="hero-meta">
			<a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
			<span aria-hidden="true">&middot;</span>
			<a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
			<span aria-hidden="true">&middot;</span>
			<a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
		</div>
	</div>

	<div class="hero-portrait-wrap">
		<figure class="portrait-frame">
			<img
				class="portrait-img"
				src={PROFILE.headshot}
				alt={`Portrait of ${PROFILE.name}`}
				width="380"
				height="475"
				fetchpriority="high"
			/>
		</figure>
	</div>
</section>

<section class="section container" aria-labelledby="selected-work-heading">
	<div class="section-header">
		<div>
			<p class="eyebrow">Selected Work</p>
			<h2 id="selected-work-heading" class="section-title">Featured projects</h2>
		</div>
		<a class="section-link" href="/portfolio">All projects &rarr;</a>
	</div>

	<div class="featured-grid">
		{#each featuredProjects as project, index}
			<div class={{ 'featured-lead': index === 0 }}>
				<ProjectCard {project} onInspect={(p) => (activeProject = p)} />
			</div>
		{/each}
	</div>
</section>

<section class="section container" aria-labelledby="principles-heading">
	<div class="section-header">
		<div>
			<p class="eyebrow">Approach</p>
			<h2 id="principles-heading" class="section-title">How I build</h2>
		</div>
		<a class="section-link" href="/about">More about me &rarr;</a>
	</div>

	<ol class="principles-grid">
		{#each PRINCIPLES as item}
			<li class="principle-item">
				<span class="principle-num">{item.number}</span>
				<h3 class="principle-title">{item.title}</h3>
				<p class="principle-desc">{item.description}</p>
			</li>
		{/each}
	</ol>
</section>

<section class="section container cta-section" aria-labelledby="cta-heading">
	<div class="cta-card">
		<div class="cta-copy">
			<p class="eyebrow">Get in touch</p>
			<h2 id="cta-heading" class="cta-title">Have a project or role in mind?</h2>
			<p class="cta-desc">
				{PROFILE.availability}. Reach out directly and I&rsquo;ll get back to you soon.
			</p>
		</div>
		<div class="cta-actions">
			<a class="btn btn-primary" href={`mailto:${PROFILE.email}`}>Email {PROFILE.email}</a>
			<a class="btn btn-secondary" href="/about">Read my background</a>
		</div>
	</div>
</section>

<ProjectDialog project={activeProject} onClose={() => (activeProject = null)} />

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
		align-items: center;
		gap: clamp(2.5rem, 6vw, 5rem);
		padding-block: clamp(3rem, 7vw, 5.5rem) clamp(3rem, 6vw, 4.5rem);
	}

	.hero-copy {
		display: grid;
		gap: 1.35rem;
		align-content: start;
	}

	.hero-title {
		font-size: var(--text-display);
		font-weight: 800;
		letter-spacing: -0.035em;
		line-height: 1.06;
		color: var(--text);
	}

	.hero-serif {
		display: block;
		margin-block-start: 0.25rem;
		font-family: var(--font-serif);
		font-weight: 400;
		font-style: italic;
		letter-spacing: -0.01em;
		line-height: 1.12;
		color: var(--text-muted);
	}

	.hero-summary {
		max-inline-size: 36rem;
		font-size: var(--text-lg);
		color: var(--text-muted);
		line-height: 1.65;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.85rem;
		margin-block-start: 0.35rem;
	}

	.hero-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem;
		margin-block-start: 0.5rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--text-muted);
	}

	.hero-meta a {
		text-decoration: none;
		transition: color var(--dur-fast) var(--ease-out);
	}

	.hero-meta a:hover {
		color: var(--accent);
	}

	.hero-portrait-wrap {
		display: flex;
		justify-content: center;
	}

	.portrait-frame {
		position: relative;
		margin: 0;
		inline-size: min(100%, 23rem);
		aspect-ratio: 4 / 5;
		border-radius: var(--radius-lg);
		border: 1px solid var(--border);
		background: linear-gradient(160deg, var(--portrait-bg-start) 0%, var(--portrait-bg-end) 100%);
		box-shadow: var(--shadow-md);
		overflow: hidden;
		display: flex;
		align-items: flex-end;
		justify-content: center;
		padding-inline: 1.25rem;
		padding-block-start: 1.5rem;
	}

	.portrait-img {
		inline-size: 100%;
		block-size: 100%;
		object-fit: contain;
		object-position: bottom center;
		filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.14));
	}

	.section {
		padding-block: clamp(2.5rem, 6vw, 4.5rem);
		border-block-start: 1px solid var(--border);
	}

	.section-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-block-end: clamp(1.75rem, 4vw, 2.5rem);
	}

	.section-title {
		margin-block-start: 0.35rem;
		font-size: var(--text-2xl);
		font-weight: 700;
	}

	.section-link {
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--accent);
		text-decoration: none;
		transition: color var(--dur-fast) var(--ease-out);
	}

	.section-link:hover {
		color: var(--accent-hover);
	}

	.featured-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.5rem;
	}

	.featured-lead {
		grid-column: 1 / -1;
	}

	.principles-grid {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.5rem;
	}

	.principle-item {
		padding: 1.6rem;
		border-radius: var(--radius-lg);
		border: 1px solid var(--border);
		background-color: var(--surface);
		display: grid;
		gap: 0.7rem;
		align-content: start;
	}

	.principle-num {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		color: var(--accent);
	}

	.principle-title {
		font-size: var(--text-lg);
		font-weight: 700;
	}

	.principle-desc {
		font-size: var(--text-sm);
		color: var(--text-muted);
		line-height: 1.65;
	}

	.cta-section {
		padding-block-end: clamp(4rem, 8vw, 6rem);
	}

	.cta-card {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
		padding: clamp(2rem, 5vw, 3.25rem);
		border-radius: var(--radius-lg);
		border: 1px solid var(--border);
		background-color: var(--surface);
		box-shadow: var(--shadow-sm);
	}

	.cta-copy {
		display: grid;
		gap: 0.65rem;
		max-inline-size: 34rem;
	}

	.cta-title {
		font-size: var(--text-2xl);
		font-weight: 700;
	}

	.cta-desc {
		color: var(--text-muted);
		font-size: var(--text-base);
	}

	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	@media (max-width: 56rem) {
		.hero {
			grid-template-columns: 1fr;
			gap: 2.5rem;
		}

		.hero-portrait-wrap {
			order: -1;
			justify-content: flex-start;
		}

		.portrait-frame {
			inline-size: min(100%, 17rem);
		}

		.featured-grid,
		.principles-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
