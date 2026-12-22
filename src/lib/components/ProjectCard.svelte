<script>
	let { project, onInspect } = $props();
</script>

<article class={['project-card', { 'has-media': Boolean(project.image) }]}>
	{#if project.image}
		<img
			class="card-media"
			src={project.image}
			alt={project.imageAlt}
			loading="lazy"
			decoding="async"
		/>
	{/if}

	<header class="card-header">
		<div class="card-meta">
			<span class="card-category">{project.category}</span>
			<span class="card-year">{project.year}</span>
		</div>
		<h3 class="card-title">{project.title}</h3>
	</header>

	<div class="card-content">
		<p class="card-summary">{project.summary}</p>
		<ul class="card-tags" aria-label="Technologies used">
			{#each project.tech as item}
				<li class="tag">{item}</li>
			{/each}
		</ul>
	</div>

	<footer class="card-footer">
		{#if onInspect}
			<button
				type="button"
				class="card-action card-action--primary"
				onclick={() => onInspect(project)}
			>
				Case study
				<span class="sr-only"> for {project.title}</span>
				<span aria-hidden="true">&rarr;</span>
			</button>
		{/if}
		{#if project.repoUrl}
			<a
				class="card-action"
				href={project.repoUrl}
				target="_blank"
				rel="noopener noreferrer"
			>
				Source
				<span class="sr-only"> code for {project.title}</span>
			</a>
		{/if}
		{#if project.liveUrl}
			<a
				class="card-action"
				href={project.liveUrl}
				target="_blank"
				rel="noopener noreferrer"
			>
				Live
				<span class="sr-only"> demo for {project.title}</span>
			</a>
		{/if}
	</footer>
</article>

<style>
	.project-card {
		container-type: inline-size;
		display: grid;
		grid-template-rows: auto 1fr auto;
		gap: 1.15rem;
		padding: 1.5rem;
		border-radius: var(--radius-lg);
		border: 1px solid var(--border);
		background-color: var(--surface);
		box-shadow: var(--shadow-sm);
		transition:
			border-color var(--dur-med) var(--ease-out),
			box-shadow var(--dur-med) var(--ease-out),
			transform var(--dur-med) var(--ease-out);
	}

	.project-card.has-media {
		grid-template-rows: auto auto 1fr auto;
	}

	.project-card:hover {
		border-color: var(--border-strong);
		box-shadow: var(--shadow-md);
		transform: translateY(-2px);
	}

	.card-media {
		inline-size: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-radius: var(--radius-md);
		border: 1px solid var(--border);
		background-color: var(--surface-subtle);
	}

	.card-header {
		display: grid;
		gap: 0.45rem;
	}

	.card-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--text-muted);
	}

	.card-category {
		color: var(--accent);
		font-weight: 500;
	}

	.card-title {
		font-size: var(--text-xl);
		font-weight: 700;
		color: var(--text);
	}

	.card-content {
		display: grid;
		gap: 1rem;
		align-content: start;
	}

	.card-summary {
		color: var(--text-muted);
		font-size: var(--text-sm);
		line-height: 1.65;
	}

	.card-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		list-style: none;
		padding: 0;
	}

	.card-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
		padding-block-start: 1rem;
		border-block-start: 1px solid var(--border);
	}

	.card-action {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0;
		border: 0;
		background: transparent;
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--text-muted);
		text-decoration: none;
		cursor: pointer;
		transition: color var(--dur-fast) var(--ease-out);
	}

	.card-action:hover {
		color: var(--text);
	}

	.card-action--primary {
		color: var(--accent);
		margin-inline-end: auto;
	}

	.card-action--primary:hover {
		color: var(--accent-hover);
	}

	/* Container-query horizontal layout for wide cards with media */
	@container (min-width: 40rem) {
		.project-card:has(> .card-media) {
			grid-template-columns: minmax(15rem, 44%) 1fr;
			grid-template-rows: auto 1fr auto;
			column-gap: 1.75rem;
		}

		.project-card:has(> .card-media) > .card-media {
			grid-column: 1;
			grid-row: 1 / -1;
			block-size: 100%;
			aspect-ratio: auto;
		}

		.project-card:has(> .card-media) > .card-header,
		.project-card:has(> .card-media) > .card-content,
		.project-card:has(> .card-media) > .card-footer {
			grid-column: 2;
		}
	}
</style>
