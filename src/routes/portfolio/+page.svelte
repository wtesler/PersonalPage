<script>
	import { PROFILE, PROJECTS } from '$lib/data/site.js';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import ProjectDialog from '$lib/components/ProjectDialog.svelte';

	const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))];

	let selectedCategory = $state('All');
	let activeProject = $state(null);

	const filteredProjects = $derived(
		selectedCategory === 'All'
			? PROJECTS
			: PROJECTS.filter((p) => p.category === selectedCategory)
	);
</script>

<svelte:head>
	<title>Portfolio &mdash; {PROFILE.name}</title>
	<meta name="description" content={`Selected web applications, design systems, and open-source work by ${PROFILE.name}.`} />
</svelte:head>

<section class="portfolio-page container">
	<header class="page-header">
		<p class="eyebrow">Portfolio</p>
		<h1 class="page-title">
			Selected work
			<span class="title-serif">&amp; experiments.</span>
		</h1>
		<p class="page-intro">
			Selected open-source repositories and personal engineering projects spanning Rust networking,
			Windows desktop media, Android, and modern JavaScript.
		</p>
	</header>

	<div class="filter-bar" role="group" aria-label="Filter projects by category">
		{#each categories as category}
			<button
				type="button"
				class="filter-pill"
				aria-pressed={selectedCategory === category}
				onclick={() => (selectedCategory = category)}
			>
				{category}
			</button>
		{/each}
	</div>

	<div class="projects-grid">
		{#each filteredProjects as project (project.id)}
			<ProjectCard {project} onInspect={(p) => (activeProject = p)} />
		{/each}
	</div>
</section>

<ProjectDialog project={activeProject} onClose={() => (activeProject = null)} />

<style>
	.portfolio-page {
		padding-block: clamp(3rem, 7vw, 5rem) clamp(4rem, 8vw, 6rem);
		display: grid;
		gap: 2.25rem;
	}

	.page-header {
		display: grid;
		gap: 0.75rem;
		max-inline-size: 44rem;
	}

	.page-title {
		font-size: var(--text-display);
		font-weight: 800;
		letter-spacing: -0.035em;
		line-height: 1.08;
	}

	.title-serif {
		font-family: var(--font-serif);
		font-weight: 400;
		font-style: italic;
		color: var(--text-muted);
	}

	.page-intro {
		font-size: var(--text-base);
		color: var(--text-muted);
		line-height: 1.65;
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.filter-pill {
		padding: 0.5rem 1rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--border);
		background-color: var(--surface);
		color: var(--text-muted);
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		font-weight: 600;
		cursor: pointer;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			border-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out);
	}

	.filter-pill:hover {
		color: var(--text);
		border-color: var(--border-strong);
	}

	.filter-pill[aria-pressed='true'] {
		background-color: var(--accent);
		border-color: var(--accent);
		color: var(--accent-ink);
	}

	.projects-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 21rem), 1fr));
		gap: 1.5rem;
	}
</style>
