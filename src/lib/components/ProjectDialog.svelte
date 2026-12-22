<script>
	let { project = null, onClose } = $props();
	let dialogEl;

	$effect(() => {
		if (!dialogEl) return;
		if (project && !dialogEl.open) {
			dialogEl.showModal();
		} else if (!project && dialogEl.open) {
			dialogEl.close();
		}
	});

	function handleBackdropClick(event) {
		if (event.target === dialogEl) {
			dialogEl.close();
		}
	}
</script>

<dialog
	bind:this={dialogEl}
	id="project-detail-dialog"
	class="project-dialog"
	aria-labelledby="dialog-project-title"
	onclose={onClose}
	onclick={handleBackdropClick}
>
	{#if project}
		<div class="dialog-body">
			<header class="dialog-header">
				<div>
					<p class="eyebrow">{project.category} &middot; {project.year}</p>
					<h2 id="dialog-project-title" class="dialog-title">{project.title}</h2>
				</div>
				<button
					type="button"
					class="dialog-close"
					aria-label="Close project details"
					onclick={() => dialogEl.close()}
				>
					<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
						<path d="M18 6 6 18M6 6l12 12" />
					</svg>
				</button>
			</header>

			{#if project.image}
				<img class="dialog-image" src={project.image} alt={project.imageAlt} />
			{/if}

			<div class="dialog-meta-row">
				<div>
					<span class="meta-label">Role</span>
					<span class="meta-value">{project.role}</span>
				</div>
				<div>
					<span class="meta-label">Stack</span>
					<span class="meta-value">{project.tech.join(', ')}</span>
				</div>
			</div>

			<p class="dialog-description">{project.details}</p>

			{#if project.highlights?.length}
				<div class="dialog-highlights">
					<h3>Key highlights</h3>
					<ul>
						{#each project.highlights as point}
							<li>{point}</li>
						{/each}
					</ul>
				</div>
			{/if}

			<footer class="dialog-footer">
				{#if project.liveUrl}
					<a class="btn btn-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
						Visit live site
					</a>
				{/if}
				{#if project.repoUrl}
					<a class="btn btn-secondary" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
						View source on GitHub
					</a>
				{/if}
			</footer>
		</div>
	{/if}
</dialog>

<style>
	.project-dialog {
		inline-size: min(44rem, calc(100dvw - 2rem));
		max-block-size: calc(100dvh - 3rem);
		padding: 0;
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		background-color: var(--surface);
		color: var(--text);
		box-shadow: var(--shadow-md);
		overflow: auto;
		opacity: 0;
		translate: 0 8px;
		transition:
			opacity var(--dur-med) var(--ease-out),
			translate var(--dur-med) var(--ease-out),
			display var(--dur-med) var(--ease-out),
			overlay var(--dur-med) var(--ease-out);
		transition-behavior: allow-discrete;
	}

	.project-dialog[open] {
		opacity: 1;
		translate: 0 0;
	}

	@starting-style {
		.project-dialog[open] {
			opacity: 0;
			translate: 0 8px;
		}
	}

	.project-dialog::backdrop {
		background-color: rgba(10, 12, 14, 0.55);
		backdrop-filter: blur(4px);
	}

	.dialog-body {
		padding: clamp(1.35rem, 3vw, 2rem);
		display: grid;
		gap: 1.35rem;
	}

	.dialog-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
	}

	.dialog-title {
		margin-block-start: 0.3rem;
		font-size: var(--text-2xl);
		font-weight: 700;
	}

	.dialog-close {
		flex-shrink: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: 2.25rem;
		block-size: 2.25rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--border);
		background-color: var(--surface-subtle);
		color: var(--text-muted);
		cursor: pointer;
		transition:
			color var(--dur-fast) var(--ease-out),
			border-color var(--dur-fast) var(--ease-out);
	}

	.dialog-close:hover {
		color: var(--text);
		border-color: var(--border-strong);
	}

	.dialog-image {
		inline-size: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-radius: var(--radius-md);
		border: 1px solid var(--border);
	}

	.dialog-meta-row {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
		gap: 1rem;
		padding: 1rem 1.15rem;
		border-radius: var(--radius-md);
		background-color: var(--surface-subtle);
		border: 1px solid var(--border);
	}

	.meta-label {
		display: block;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-muted);
		margin-block-end: 0.2rem;
	}

	.meta-value {
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--text);
	}

	.dialog-description {
		font-size: var(--text-base);
		color: var(--text-muted);
		line-height: 1.7;
	}

	.dialog-highlights {
		display: grid;
		gap: 0.65rem;
	}

	.dialog-highlights h3 {
		font-size: var(--text-sm);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text);
	}

	.dialog-highlights ul {
		padding-inline-start: 1.25rem;
		display: grid;
		gap: 0.45rem;
		color: var(--text-muted);
		font-size: var(--text-sm);
	}

	.dialog-footer {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		padding-block-start: 0.5rem;
		border-block-start: 1px solid var(--border);
	}
</style>
